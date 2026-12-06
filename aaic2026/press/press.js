// Newsroom helpers: click-to-load YouTube players, print and copy-link tools.
(function () {
  "use strict";
  document.querySelectorAll(".press-video-player[data-yt]").forEach(function (link) {
    link.addEventListener("click", function (event) {
      if (event.metaKey || event.ctrlKey || event.shiftKey) return; // keep "open in new tab"
      event.preventDefault();
      var frame = document.createElement("iframe");
      frame.src = "https://www.youtube-nocookie.com/embed/" + link.dataset.yt + "?autoplay=1&rel=0";
      frame.title = link.dataset.ytTitle || "YouTube video";
      frame.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      frame.allowFullscreen = true;
      frame.referrerPolicy = "strict-origin-when-cross-origin";
      var box = document.createElement("div");
      box.className = link.className;
      box.appendChild(frame);
      link.replaceWith(box);
      frame.focus();
    });
  });
  var printButton = document.querySelector("[data-press-print]");
  if (printButton) printButton.addEventListener("click", function () { window.print(); });
  var copyButton = document.querySelector("[data-press-copy]");
  if (copyButton) copyButton.addEventListener("click", function () {
    var label = copyButton.textContent;
    var done = function () {
      copyButton.textContent = copyButton.dataset.done || label;
      setTimeout(function () { copyButton.textContent = label; }, 2000);
    };
    if (navigator.clipboard) navigator.clipboard.writeText(location.href.split("#")[0]).then(done, function () {});
  });
})();
