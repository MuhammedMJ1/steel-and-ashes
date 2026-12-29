// Item 872: the language keys, the trailer pressed to load, the picture viewer; shared by both pages
(function () {
  var root = document.documentElement;
  function setLang(l) {
    root.lang = l; root.dir = l === "ar" ? "rtl" : "ltr";
    document.querySelectorAll(".langs button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.lang === l)); });
    try { localStorage.setItem("sa-lang", l); } catch (e) {}
  }
  var q = new URLSearchParams(location.search).get("lang"), saved = null;
  try { saved = localStorage.getItem("sa-lang"); } catch (e) {}
  setLang(q === "en" || q === "ar" ? q : (saved === "en" ? "en" : "ar"));
  document.querySelectorAll(".langs button").forEach(function (b) { b.addEventListener("click", function () { setLang(b.dataset.lang); }); });

  // the trailer: YouTube's player (its no-cookie address) is loaded only after a press
  var play = document.getElementById("play");
  if (play) play.addEventListener("click", function () {
    var f = document.createElement("iframe");
    f.src = "https://www.youtube-nocookie.com/embed/3sK_miZ7ZeM?autoplay=1&rel=0&hl=" + root.lang;
    f.title = "فولاذ ورماد STEEL & ASHES 1.2.0 | إعلان التحديث الجديد | Update Trailer";
    f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    f.allowFullscreen = true;
    var s = document.getElementById("screen"); s.innerHTML = ""; s.appendChild(f);
  });

  var dlg = document.getElementById("viewer");
  if (dlg && dlg.showModal) {
    var big = dlg.querySelector("img"), cap = dlg.querySelector("p");
    document.querySelectorAll(".gallery a").forEach(function (a) {
      a.addEventListener("click", function (ev) {
        ev.preventDefault();
        big.src = a.getAttribute("href");
        var c = a.querySelector("figcaption"), i = a.querySelector("img");
        cap.textContent = c ? c.textContent : (i ? i.alt : "");
        dlg.showModal();
      });
    });
    dlg.querySelector("button").addEventListener("click", function () { dlg.close(); });
    dlg.addEventListener("click", function (ev) { if (ev.target === dlg) dlg.close(); });
  }
})();
