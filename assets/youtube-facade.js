(function () {
  "use strict";

  var hosts = document.querySelectorAll("[data-youtube-embed]");
  for (var i = 0; i < hosts.length; i++) {
    (function (host) {
      var button = host.querySelector(".video-facade");
      if (!button) return;
      button.addEventListener("click", function () {
        var id = host.getAttribute("data-youtube-id");
        if (!id) return;
        var iframe = document.createElement("iframe");
        iframe.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(id) + "?autoplay=1&rel=0&playsinline=1";
        iframe.title = host.getAttribute("data-youtube-title") || "YouTube";
        iframe.setAttribute("allow", "autoplay; encrypted-media; picture-in-picture");
        iframe.setAttribute("allowfullscreen", "");
        iframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
        iframe.className = "video-embed__iframe";
        host.replaceChildren(iframe);
        iframe.focus();
      });
    })(hosts[i]);
  }
})();
