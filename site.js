// Mağaza düğmeleri: adres (index.html'in başında) yazılıysa bağlantı olur, boşsa "Yakında" kalır.
(function () {
  var adres = { play: GOOGLE_PLAY, apple: APP_STORE };
  var yazi = { tr: "Hemen indir", en: "Get it on" };
  document.querySelectorAll("[data-magaza]").forEach(function (d) {
    var url = (adres[d.getAttribute("data-magaza")] || "").trim();
    if (!/^https:\/\//.test(url)) return;
    d.href = url;
    d.rel = "noopener";
    d.removeAttribute("aria-disabled");
    d.querySelectorAll("small").forEach(function (s) { s.textContent = yazi[s.lang]; });
  });

  var basliklar = { tr: "iAmRider: Motosiklet yarış oyunu", en: "iAmRider: Motorcycle racing game" };
  function sec(dil) {
    document.documentElement.lang = dil;
    document.title = basliklar[dil];
    document.querySelectorAll("[data-dil]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-dil") === dil));
    });
  }
  document.querySelectorAll("[data-dil]").forEach(function (b) {
    b.addEventListener("click", function () {
      var dil = b.getAttribute("data-dil");
      sec(dil);
      history.replaceState(null, "", "?lang=" + dil + location.hash);
    });
  });
  sec(document.documentElement.lang);
})();
