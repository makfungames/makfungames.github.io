/* Makfun Games site: 4-language text (TR/EN/IT/JA) and the promo video gallery. */
(function () {
  var LANGS = ["tr", "en", "it", "ja"];

  var T = {
    tr: {
      nav_game: "Oyun", nav_videos: "Videolar", nav_studio: "Stüdyo", nav_support: "Destek",
      eyebrow: "Yakında · iOS ve Android",
      hero_title: "Dünyayı <span>sofrana</span> getir.",
      hero_lead: "Türkiye, İtalya ve Japonya'nın gerçek yemeklerini pişir, müşterilerini mutlu et ve her şehrin ustasıyla mutfak düellosuna gir.",
      cta_videos: "Fragmanları izle", cta_support: "Destek",
      store_soon: "Yakında", store_apple: "App Store", store_google: "Google Play",
      stat_levels: "bölüm", stat_countries: "ülke mutfağı", stat_recipes: "gerçek tarif", stat_langs: "dil, seslendirmeli",
      feat_head: "Neden Dünya Sofrası?", feat_sub: "Kısa oturumlar, sıcak karakterler ve gerçek mutfak kültürü.",
      f1_t: "Gerçek tarifler", f1_p: "İskender, künefe, carbonara, nigiri, matcha... Her yemeği doğru adımlarla hazırla; yanlış malzeme müşteriyi kızdırır.",
      f2_t: "Usta düelloları", f2_p: "Her şehrin ustası seni yarışa çağırır. Sabotajlara dikkat et, jüriyi etkile, imza tarifini kazan.",
      f3_t: "Kendi restoranın", f3_p: "Seyyar arabadan başla, salonlu bir restorana büyüt. Garsonlar, masalar ve sadık müşteriler seni bekliyor.",
      vid_head: "Tanıtım videoları", vid_sub: "Ustalar yanlış yapılan yemeğe nasıl tepki veriyor? Dil seç ve izle.",
      vid_all: "Tümü", vid_tr: "Türkçe", vid_en: "English",
      vid_note: "Yeni videolar ve diğer diller yakında.",
      v_iskender_ketcap: "İskender'e ketçap?", v_pizza: "Margherita'ya ananas?", v_carbonara: "Carbonara'ya krema?",
      v_nigiri: "Suşiye tüp wasabi?", v_iskender_en: "İskender'e ketçap?", v_kunefe: "Künefe'de yanlış peynir?", v_matcha: "Matcha'ya kaynar su?",
      v_lang_tr: "Türkçe", v_lang_en: "İngilizce",
      studio_head: "Makfun Games", studio_sub: "İzmir'den, dünyaya sıcak oyunlar.",
      studio_t: "Stüdyo hakkında", studio_p: "Makfun Games, aile dostu ve kültür dolu mobil oyunlar yapan bağımsız bir stüdyodur. İlk oyunumuz Dünya Sofrası, mutfakları üzerinden ülkeleri keşfettiriyor.",
      contact_t: "İletişim", contact_p: "Basın, iş birliği ve oyuncu desteği için bize yazın.",
      contact_l1: "Oyuncu desteği ve SSS", contact_l2: "Gizlilik politikası", contact_l3: "Kullanım koşulları",
      foot_privacy: "Gizlilik", foot_terms: "Kullanım Koşulları", foot_support: "Destek",
      rights: "Tüm hakları saklıdır."
    },
    en: {
      nav_game: "Game", nav_videos: "Videos", nav_studio: "Studio", nav_support: "Support",
      eyebrow: "Coming soon · iOS & Android",
      hero_title: "Bring the world to <span>your table</span>.",
      hero_lead: "Cook real dishes from Türkiye, Italy and Japan, keep your customers happy and take on every city's master chef in a kitchen duel.",
      cta_videos: "Watch the trailers", cta_support: "Support",
      store_soon: "Coming soon", store_apple: "App Store", store_google: "Google Play",
      stat_levels: "levels", stat_countries: "national cuisines", stat_recipes: "real recipes", stat_langs: "languages, fully voiced",
      feat_head: "Why Dünya Sofrası?", feat_sub: "Short sessions, warm characters and real food culture.",
      f1_t: "Real recipes", f1_p: "İskender, künefe, carbonara, nigiri, matcha... Cook every dish the right way, because the wrong ingredient makes customers furious.",
      f2_t: "Master chef duels", f2_p: "Each city's master challenges you to a race. Survive the sabotage, win over the jury and earn their signature recipe.",
      f3_t: "Your own restaurant", f3_p: "Start with a street cart and grow it into a full dining hall, with waiters, tables and loyal regulars.",
      vid_head: "Trailers", vid_sub: "How do the masters react when a classic dish is done wrong? Pick a language and watch.",
      vid_all: "All", vid_tr: "Türkçe", vid_en: "English",
      vid_note: "More videos and languages coming soon.",
      v_iskender_ketcap: "Ketchup on İskender?", v_pizza: "Pineapple on Margherita?", v_carbonara: "Cream in Carbonara?",
      v_nigiri: "Tube wasabi on sushi?", v_iskender_en: "Ketchup on İskender?", v_kunefe: "The wrong cheese in künefe?", v_matcha: "Boiling water for matcha?",
      v_lang_tr: "Turkish", v_lang_en: "English",
      studio_head: "Makfun Games", studio_sub: "Cosy games from İzmir to the world.",
      studio_t: "About the studio", studio_p: "Makfun Games is an independent studio making family-friendly mobile games full of culture. Our first game, Dünya Sofrası, lets you explore countries through their kitchens.",
      contact_t: "Contact", contact_p: "Write to us for press, partnerships and player support.",
      contact_l1: "Player support & FAQ", contact_l2: "Privacy policy", contact_l3: "Terms of use",
      foot_privacy: "Privacy", foot_terms: "Terms of Use", foot_support: "Support",
      rights: "All rights reserved."
    },
    it: {
      nav_game: "Gioco", nav_videos: "Video", nav_studio: "Studio", nav_support: "Assistenza",
      eyebrow: "In arrivo · iOS e Android",
      hero_title: "Porta il mondo <span>a tavola</span>.",
      hero_lead: "Cucina piatti veri di Turchia, Italia e Giappone, rendi felici i tuoi clienti e sfida lo chef maestro di ogni città in un duello in cucina.",
      cta_videos: "Guarda i trailer", cta_support: "Assistenza",
      store_soon: "In arrivo", store_apple: "App Store", store_google: "Google Play",
      stat_levels: "livelli", stat_countries: "cucine nazionali", stat_recipes: "ricette vere", stat_langs: "lingue, con doppiaggio",
      feat_head: "Perché Dünya Sofrası?", feat_sub: "Partite brevi, personaggi simpatici e vera cultura del cibo.",
      f1_t: "Ricette vere", f1_p: "İskender, künefe, carbonara, nigiri, matcha... Prepara ogni piatto come si deve: l'ingrediente sbagliato fa infuriare i clienti.",
      f2_t: "Duelli tra chef", f2_p: "Il maestro di ogni città ti sfida a una gara. Supera i sabotaggi, conquista la giuria e ottieni la sua ricetta segreta.",
      f3_t: "Il tuo ristorante", f3_p: "Parti da un carretto di strada e fallo crescere fino a una vera sala, con camerieri, tavoli e clienti affezionati.",
      vid_head: "Trailer", vid_sub: "Come reagiscono i maestri quando un piatto classico viene sbagliato? Scegli una lingua e guarda.",
      vid_all: "Tutti", vid_tr: "Türkçe", vid_en: "English",
      vid_note: "Altri video e lingue in arrivo.",
      v_iskender_ketcap: "Ketchup sull'İskender?", v_pizza: "Ananas sulla Margherita?", v_carbonara: "Panna nella carbonara?",
      v_nigiri: "Wasabi in tubetto sul sushi?", v_iskender_en: "Ketchup sull'İskender?", v_kunefe: "Il formaggio sbagliato nel künefe?", v_matcha: "Acqua bollente per il matcha?",
      v_lang_tr: "Turco", v_lang_en: "Inglese",
      studio_head: "Makfun Games", studio_sub: "Giochi accoglienti da İzmir al mondo.",
      studio_t: "Lo studio", studio_p: "Makfun Games è uno studio indipendente che crea giochi mobile per tutta la famiglia, ricchi di cultura. Il nostro primo gioco, Dünya Sofrası, ti fa scoprire i paesi attraverso le loro cucine.",
      contact_t: "Contatti", contact_p: "Scrivici per stampa, collaborazioni e assistenza ai giocatori.",
      contact_l1: "Assistenza e FAQ", contact_l2: "Informativa sulla privacy", contact_l3: "Termini d'uso",
      foot_privacy: "Privacy", foot_terms: "Termini d'uso", foot_support: "Assistenza",
      rights: "Tutti i diritti riservati."
    },
    ja: {
      nav_game: "ゲーム", nav_videos: "動画", nav_studio: "スタジオ", nav_support: "サポート",
      eyebrow: "近日公開 · iOS / Android",
      hero_title: "世界の味を<span>あなたの食卓</span>へ。",
      hero_lead: "トルコ、イタリア、日本の本物の料理を作って、お客さんを笑顔にしよう。各都市の料理の達人とキッチン対決！",
      cta_videos: "トレーラーを見る", cta_support: "サポート",
      store_soon: "近日公開", store_apple: "App Store", store_google: "Google Play",
      stat_levels: "ステージ", stat_countries: "か国の料理", stat_recipes: "本物のレシピ", stat_langs: "言語・フルボイス",
      feat_head: "Dünya Sofrası の魅力", feat_sub: "短時間で遊べて、温かいキャラクターと本物の食文化。",
      f1_t: "本物のレシピ", f1_p: "イスケンデル、キュネフェ、カルボナーラ、握り寿司、抹茶… 正しい手順で作ろう。間違った食材はお客さんを怒らせます。",
      f2_t: "達人との料理対決", f2_p: "各都市の達人があなたに勝負を挑みます。妨害を乗り越え、審査員をうならせて、秘伝のレシピを手に入れよう。",
      f3_t: "自分のレストラン", f3_p: "屋台から始めて、ウェイターとテーブルのある立派なレストランに育てよう。常連さんも待っています。",
      vid_head: "トレーラー", vid_sub: "定番料理が間違って作られたら、達人はどう反応する？ 言語を選んで見てみよう。",
      vid_all: "すべて", vid_tr: "Türkçe", vid_en: "English",
      vid_note: "新しい動画と他の言語版も近日公開。",
      v_iskender_ketcap: "イスケンデルにケチャップ？", v_pizza: "マルゲリータにパイナップル？", v_carbonara: "カルボナーラに生クリーム？",
      v_nigiri: "寿司にチューブわさび？", v_iskender_en: "イスケンデルにケチャップ？", v_kunefe: "キュネフェに違うチーズ？", v_matcha: "抹茶に熱湯？",
      v_lang_tr: "トルコ語", v_lang_en: "英語",
      studio_head: "Makfun Games", studio_sub: "イズミルから世界へ、心温まるゲームを。",
      studio_t: "スタジオについて", studio_p: "Makfun Games は、家族で楽しめて文化を感じられるモバイルゲームを作るインディースタジオです。第1作『Dünya Sofrası』では、料理を通して世界の国々を旅できます。",
      contact_t: "お問い合わせ", contact_p: "取材、提携、プレイヤーサポートはこちらへ。",
      contact_l1: "サポートとよくある質問", contact_l2: "プライバシーポリシー", contact_l3: "利用規約",
      foot_privacy: "プライバシー", foot_terms: "利用規約", foot_support: "サポート",
      rights: "All rights reserved."
    }
  };

  // Promo videos: audio language, title key, file name in /videos/ (mp4 + jpg poster).
  var VIDEOS = [
    { lang: "tr", key: "v_iskender_ketcap", file: "iskender_ketcap" },
    { lang: "en", key: "v_pizza", file: "pizza_margherita_en" },
    { lang: "en", key: "v_carbonara", file: "carbonara_en" },
    { lang: "en", key: "v_nigiri", file: "nigiri_en" },
    { lang: "en", key: "v_iskender_en", file: "iskender_en" },
    { lang: "en", key: "v_kunefe", file: "kunefe_en" },
    { lang: "en", key: "v_matcha", file: "matcha_en" }
  ];

  function pickLang() {
    var q = /[?&]lang=(tr|en|it|ja)/.exec(location.search);
    if (q) return q[1];
    try { var s = localStorage.getItem("mf_lang"); if (LANGS.indexOf(s) >= 0) return s; } catch (e) {}
    var n = (navigator.language || "en").slice(0, 2).toLowerCase();
    return LANGS.indexOf(n) >= 0 ? n : "en";
  }

  var lang = pickLang();
  var videoFilter = null;

  function t(key) { return (T[lang] && T[lang][key]) || T.en[key] || key; }

  function apply() {
    document.documentElement.lang = lang;
    var els = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < els.length; i++) els[i].textContent = t(els[i].getAttribute("data-i18n"));
    var html = document.querySelectorAll("[data-i18n-html]");
    for (var j = 0; j < html.length; j++) html[j].innerHTML = t(html[j].getAttribute("data-i18n-html"));
    var btns = document.querySelectorAll(".lang button");
    for (var k = 0; k < btns.length; k++) btns[k].setAttribute("aria-pressed", btns[k].getAttribute("data-lang") === lang ? "true" : "false");
    // Policy links open the matching tab (the policy page has Turkish and English).
    var pol = document.querySelectorAll("[data-policy]");
    for (var p = 0; p < pol.length; p++) {
      var kind = pol[p].getAttribute("data-policy");
      var tr = lang === "tr";
      pol[p].href = "/dunya-sofrasi/privacy.html#" + (kind === "terms" ? (tr ? "terms-tr" : "terms-en") : (tr ? "tr" : "en"));
    }
    renderVideos();
  }

  function renderVideos() {
    var box = document.getElementById("videos");
    if (!box) return;
    var filter = videoFilter || "all";
    var tabs = document.querySelectorAll("#video-tabs button");
    for (var i = 0; i < tabs.length; i++) tabs[i].setAttribute("aria-selected", tabs[i].getAttribute("data-filter") === filter ? "true" : "false");
    box.innerHTML = "";
    // Videos in the visitor's language come first.
    var own = lang === "tr" ? "tr" : "en";
    VIDEOS.filter(function (v) { return v.lang === own; }).concat(VIDEOS.filter(function (v) { return v.lang !== own; })).forEach(function (v) {
      if (filter !== "all" && v.lang !== filter) return;
      var card = document.createElement("article");
      card.className = "vcard";
      card.innerHTML =
        '<div class="vbox" role="button" tabindex="0" aria-label="' + t(v.key) + '">' +
        '<img loading="lazy" src="/videos/' + v.file + '.jpg" alt="">' +
        '<div class="play"><i></i></div><span class="badge">' + v.lang.toUpperCase() + "</span></div>" +
        '<div class="vmeta"><b>' + t(v.key) + "</b><span>" + t("v_lang_" + v.lang) + " · Dünya Sofrası</span></div>";
      var vbox = card.querySelector(".vbox");
      function play() {
        var video = document.createElement("video");
        video.src = "/videos/" + v.file + ".mp4";
        video.poster = "/videos/" + v.file + ".jpg";
        video.controls = true; video.autoplay = true; video.playsInline = true;
        video.setAttribute("playsinline", "");
        vbox.innerHTML = ""; vbox.appendChild(video);
        vbox.removeAttribute("role"); vbox.style.cursor = "default";
      }
      vbox.addEventListener("click", play, { once: true });
      vbox.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); play(); } }, { once: true });
      box.appendChild(card);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    var btns = document.querySelectorAll(".lang button");
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener("click", function () {
        lang = this.getAttribute("data-lang");
        try { localStorage.setItem("mf_lang", lang); } catch (e) {}
        apply();
      });
    }
    var tabs = document.querySelectorAll("#video-tabs button");
    for (var j = 0; j < tabs.length; j++) {
      tabs[j].addEventListener("click", function () { videoFilter = this.getAttribute("data-filter"); renderVideos(); });
    }
    var y = document.getElementById("year");
    if (y) y.textContent = new Date().getFullYear();
    apply();
  });
})();
