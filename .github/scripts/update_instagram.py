#!/usr/bin/env python3
"""Sincroniza las últimas publicaciones de Instagram con el carrusel de la Home.

No guarda tokens en el repositorio. El token activo se escribe en un archivo
temporal del runner (permisos 600) y el estado solo contiene la fecha de la
última renovación.
"""
from __future__ import annotations

import argparse
import hashlib
import io
import json
import os
import sys
import tempfile
from datetime import datetime, timedelta, timezone
from pathlib import Path

import requests
from PIL import Image, ImageOps, UnidentifiedImageError

API_BASE = (os.environ.get("IG_API_BASE") or "https://graph.instagram.com").rstrip("/")
API_VERSION = os.environ.get("IG_API_VERSION") or "v27.0"
STATE_FILE = Path(".github/instagram-token-state.json")
IMAGE_DIR = Path("assets/instagram")
FEED_FILE = IMAGE_DIR / "instagram-feed.json"
IMAGE_SIZE = (1080, 1080)
REFRESH_AFTER_DAYS = 30
MEDIA_FIELDS = (
    "id,media_type,media_url,thumbnail_url,permalink,timestamp,"
    "children{media_url,thumbnail_url,media_type}"
)
USER_AGENT = "nicomelo-portfolio-instagram-sync/1.0"


def eprint(*args: object) -> None:
    print(*args, file=sys.stderr)


def utcnow() -> datetime:
    return datetime.now(timezone.utc)


def iso_now(value: datetime) -> str:
    return value.replace(microsecond=0).isoformat().replace("+00:00", "Z")


def parse_datetime(value: object) -> datetime | None:
    if not isinstance(value, str) or not value.strip():
        return None
    text = value.strip()
    if text.endswith("Z"):
        text = text[:-1] + "+00:00"
    try:
        parsed = datetime.fromisoformat(text)
    except ValueError:
        return None
    if parsed.tzinfo is None:
        parsed = parsed.replace(tzinfo=timezone.utc)
    return parsed.astimezone(timezone.utc)


def load_state() -> dict | None:
    if not STATE_FILE.exists():
        return None
    try:
        data = json.loads(STATE_FILE.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError):
        return None
    return data if isinstance(data, dict) else None


def write_state(refreshed_at: datetime) -> None:
    write_json_atomic(STATE_FILE, {"last_refreshed": iso_now(refreshed_at)})


def write_json_atomic(path: Path, payload: object) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    temporary = path.with_name(path.name + ".tmp")
    temporary.write_text(
        json.dumps(payload, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )
    temporary.replace(path)


def write_token_file(path: Path, token: str) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(token.strip(), encoding="utf-8")
    try:
        path.chmod(0o600)
    except OSError:
        pass


def read_token_file(path: Path) -> str:
    if not path.exists():
        raise RuntimeError("No se encontró el archivo temporal del token.")
    token = path.read_text(encoding="utf-8").strip()
    if not token:
        raise RuntimeError("El archivo temporal del token está vacío.")
    return token


def response_error(response: requests.Response) -> str:
    try:
        payload = response.json()
        if isinstance(payload, dict):
            error = payload.get("error")
            if isinstance(error, dict):
                message = error.get("message")
                if message:
                    return str(message)
            message = payload.get("error_description")
            if message:
                return str(message)
    except ValueError:
        pass
    return response.text[:300].strip()


def api_get(path: str, token: str, params: dict | None = None) -> dict:
    url = path if path.startswith("http") else f"{API_BASE}/{API_VERSION}/{path.lstrip('/')}"
    query = dict(params or {})
    query["access_token"] = token
    try:
        response = requests.get(url, params=query, timeout=60)
    except requests.RequestException as exc:
        raise RuntimeError(f"Error de red con Instagram ({exc.__class__.__name__}).") from None
    if not response.ok:
        raise RuntimeError(
            f"Instagram API respondió {response.status_code}: {response_error(response) or 'sin detalle'}"
        )
    payload = response.json()
    if not isinstance(payload, dict):
        raise RuntimeError("Respuesta inesperada de Instagram.")
    return payload


def refresh_long_lived_token(token: str) -> str:
    try:
        response = requests.get(
            f"{API_BASE}/refresh_access_token",
            params={"grant_type": "ig_refresh_token", "access_token": token},
            timeout=60,
        )
    except requests.RequestException as exc:
        raise RuntimeError(f"Error de red al renovar el token ({exc.__class__.__name__}).") from None
    if not response.ok:
        raise RuntimeError(
            "No se pudo renovar el token: "
            f"HTTP {response.status_code} {response_error(response) or ''}".strip()
        )
    payload = response.json()
    new_token = payload.get("access_token") if isinstance(payload, dict) else None
    if not isinstance(new_token, str) or not new_token:
        raise RuntimeError("La respuesta de renovación no incluyó access_token.")
    return new_token


def get_me(token: str) -> dict:
    return api_get("me", token, {"fields": "user_id,username"})


def choose_image_url(media: dict) -> str | None:
    media_type = media.get("media_type")
    if media_type == "CAROUSEL_ALBUM":
        children = ((media.get("children") or {}).get("data") or [])
        for child in children:
            if child.get("media_type") != "VIDEO" and child.get("media_url"):
                return str(child["media_url"])
        for child in children:
            if child.get("thumbnail_url"):
                return str(child["thumbnail_url"])
    if media_type == "VIDEO":
        value = media.get("thumbnail_url")
        return str(value) if value else None
    value = media.get("media_url") or media.get("thumbnail_url")
    return str(value) if value else None


def download_image(url: str, destination: Path) -> None:
    try:
        response = requests.get(
            url,
            headers={"User-Agent": USER_AGENT},
            timeout=90,
        )
    except requests.RequestException as exc:
        raise RuntimeError(f"Error de red al descargar una imagen ({exc.__class__.__name__}).") from None
    if not response.ok:
        raise RuntimeError(f"La descarga de una imagen respondió HTTP {response.status_code}.")
    try:
        with Image.open(io.BytesIO(response.content)) as source:
            source = ImageOps.exif_transpose(source)
            if source.mode in ("RGBA", "LA", "P"):
                rgba = source.convert("RGBA")
                background = Image.new("RGB", rgba.size, (5, 5, 5))
                background.paste(rgba, mask=rgba.getchannel("A"))
                source = background
            else:
                source = source.convert("RGB")
            image = ImageOps.fit(
                source,
                IMAGE_SIZE,
                method=Image.Resampling.LANCZOS,
                centering=(0.5, 0.5),
            )
            image.save(
                destination,
                "JPEG",
                quality=88,
                optimize=True,
                progressive=True,
            )
    except (UnidentifiedImageError, OSError, ValueError) as exc:
        raise RuntimeError(f"No se pudo procesar una imagen: {exc.__class__.__name__}.") from None


def sync_images_and_feed(token: str) -> None:
    me = get_me(token)
    ig_id = os.environ.get("IG_USER_ID") or me.get("user_id") or me.get("id")
    if not ig_id:
        raise RuntimeError("No se pudo obtener el IG_USER_ID. Define la variable IG_USER_ID.")
    payload = api_get(
        f"{ig_id}/media",
        token,
        {"fields": MEDIA_FIELDS, "limit": 6},
    )
    media = payload.get("data")
    if not isinstance(media, list) or not media:
        raise RuntimeError("Instagram no devolvió publicaciones.")
    media = sorted(media, key=lambda item: item.get("timestamp") or "", reverse=True)[:6]
    if len(media) < 6:
        eprint(f"Aviso: Instagram devolvió solo {len(media)} publicaciones.")

    items: list[dict[str, object]] = []
    IMAGE_DIR.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(prefix=".instagram-", dir=str(IMAGE_DIR)) as temporary:
        temporary_dir = Path(temporary)
        for index, post in enumerate(media, start=1):
            post_id = post.get("id")
            permalink = post.get("permalink")
            if not post_id or not permalink:
                raise RuntimeError("Una publicación no tiene id o permalink.")
            image_url = choose_image_url(post)
            if not image_url:
                raise RuntimeError(f"La publicación {post_id} no tiene una imagen utilizable.")
            eprint(f"Descargando publicación {index}/{len(media)}...")
            download_image(image_url, temporary_dir / f"instagram-{index:02d}.jpg")
            items.append(
                {
                    "id": str(post_id),
                    "permalink": str(permalink),
                    "image": f"assets/instagram/instagram-{index:02d}.jpg",
                    "timestamp": post.get("timestamp") or "",
                }
            )
        for staged in sorted(temporary_dir.glob("instagram-*.jpg")):
            staged.replace(IMAGE_DIR / staged.name)

    version = hashlib.sha256(
        json.dumps(items, sort_keys=True, ensure_ascii=False).encode("utf-8")
    ).hexdigest()[:16]
    feed = {
        "source": "instagram",
        "version": version,
        "updatedAt": items[0].get("timestamp") if items else None,
        "items": items,
    }
    write_json_atomic(FEED_FILE, feed)
    eprint(f"Feed actualizado con {len(items)} publicaciones.")


def command_refresh(args: argparse.Namespace) -> None:
    token = os.environ.get("IG_ACCESS_TOKEN", "").strip()
    if not token:
        raise RuntimeError("Falta el secret IG_ACCESS_TOKEN.")
    now = utcnow()
    state = load_state()
    refreshed = False
    due = args.force

    if args.force:
        eprint("Renovación forzada del token.")
    elif state is None:
        write_state(now)
        eprint("Primer uso: se inicializa la fecha de renovación sin renovar el token.")
    else:
        last = parse_datetime(state.get("last_refreshed"))
        if last is None:
            write_state(now)
            eprint("Estado de renovación inválido: se inicializa de nuevo sin renovar.")
        elif now - last >= timedelta(days=REFRESH_AFTER_DAYS):
            due = True

    if due:
        eprint("Renovando el token largo de Instagram...")
        token = refresh_long_lived_token(token)
        get_me(token)
        write_state(now)
        refreshed = True
        eprint("Token renovado y validado.")

    write_token_file(Path(args.token_file), token)
    if args.github_output:
        with open(args.github_output, "a", encoding="utf-8") as handle:
            handle.write(f"refreshed={'true' if refreshed else 'false'}\n")


def command_sync(args: argparse.Namespace) -> None:
    token = read_token_file(Path(args.token_file))
    sync_images_and_feed(token)


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(description=__doc__)
    subparsers = parser.add_subparsers(dest="command", required=True)

    refresh = subparsers.add_parser("refresh", help="Revisa y renueva el token si toca")
    refresh.add_argument("--token-file", required=True)
    refresh.add_argument("--force", action="store_true")
    refresh.add_argument("--github-output")
    refresh.set_defaults(handler=command_refresh)

    sync = subparsers.add_parser("sync", help="Descarga imágenes y escribe el feed")
    sync.add_argument("--token-file", required=True)
    sync.set_defaults(handler=command_sync)
    return parser


def main() -> int:
    parser = build_parser()
    args = parser.parse_args()
    try:
        args.handler(args)
    except Exception as exc:  # noqa: BLE001 - el workflow necesita un error legible
        eprint(f"ERROR: {exc}")
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
