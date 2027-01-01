// Mağaza düğmeleri: adres (index.html'in başında) yazılıysa bağlantı olur, boşsa "Yakında" kalır.
(function () {
  var adres = { play: GOOGLE_PLAY, apple: APP_STORE };
  var yazi = { tr: "Hemen indir", en: "Get it on", es: "Disponible en", pt: "Disponível no", fr: "Disponible sur", ja: "今すぐ入手", ko: "지금 받기" };
  document.querySelectorAll("[data-magaza]").forEach(function (d) {
    var url = (adres[d.getAttribute("data-magaza")] || "").trim();
    if (!/^https:\/\//.test(url)) return;
    d.href = url;
    d.rel = "noopener";
    d.removeAttribute("aria-disabled");
    d.querySelectorAll("small").forEach(function (s) { s.textContent = yazi[s.lang]; });
  });

  var basliklar = { tr: "iAmRider: Motosiklet yarış oyunu", en: "iAmRider: Motorcycle racing game", es: "iAmRider: Juego de carreras de motos", pt: "iAmRider: Jogo de corrida de moto", fr: "iAmRider : Jeu de course moto", ja: "iAmRider：バイクレースゲーム", ko: "iAmRider: 모터사이클 레이싱 게임" };
  var secim = document.querySelector("select.dil");
  function sec(dil) {
    document.documentElement.lang = dil;
    document.title = basliklar[dil];
    secim.value = dil;
  }
  secim.addEventListener("change", function () {
    sec(secim.value);
    history.replaceState(null, "", "?lang=" + secim.value + location.hash);
  });
  sec(document.documentElement.lang);
})();
