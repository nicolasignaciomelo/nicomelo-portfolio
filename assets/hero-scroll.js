(function () {
  var hero = document.querySelector('[data-hs="hero"]');
  if (!hero) return;
  var media = hero.querySelector('[data-hs="media"]');
  var captions = hero.querySelectorAll('[data-hs="caption"]');
  var intro = document.querySelector('[data-hs="intro"]');
  var style = document.body.style;
  var mobile = window.matchMedia('(max-width: 767px)');
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  var ticking = false;
  var introY = 0;

  if (media) {
    var scrim = document.createElement('div');
    scrim.className = 'hs-scrim';
    scrim.setAttribute('aria-hidden', 'true');
    media.insertAdjacentElement('afterend', scrim);
  }

  function clamp(n) { return Math.min(1, Math.max(0, n)); }

  function reset() {
    ['--hs-scale', '--hs-media-y', '--hs-scrim', '--hs-cap-o', '--hs-cap-y',
     '--hs-intro-o', '--hs-intro-y'].forEach(function (v) { style.removeProperty(v); });
    captions.forEach(function (c) { c.classList.remove('hs-hidden'); });
    introY = 0;
  }

  function update() {
    ticking = false;
    if (reduced.matches) { reset(); return; }

    var m = mobile.matches;
    var p = clamp(window.scrollY / (hero.offsetHeight || 1));
    var c = clamp(p / (m ? 0.62 : 0.55));

    style.setProperty('--hs-scale', 1 + p * (m ? 0.14 : 0.24));
    style.setProperty('--hs-media-y', (-p * (m ? 5 : 12)) + '%');
    style.setProperty('--hs-scrim', p * (m ? 0.78 : 0.88));
    style.setProperty('--hs-cap-o', 1 - c);
    style.setProperty('--hs-cap-y', (-c * (m ? 18 : 36)) + 'px');
    captions.forEach(function (el) { el.classList.toggle('hs-hidden', 1 - c < 0.02); });

    if (intro) {
      var vh = window.innerHeight;
      var top = intro.getBoundingClientRect().top - introY; // posición sin el desplazamiento
      var i = clamp((vh - top) / (vh * 0.33));
      var from = m ? 0.55 : 0.45;
      introY = (1 - i) * (m ? 44 : 72);
      style.setProperty('--hs-intro-o', from + (1 - from) * i);
      style.setProperty('--hs-intro-y', introY + 'px');
    }
  }

  function request() {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }

  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', request, { passive: true });
  reduced.addEventListener('change', request);
  update();
})();
