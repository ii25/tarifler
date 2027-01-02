// Sayfa yüklendiğinde scroll pozisyonunu en üste getirir
if (history.scrollRestoration) {
  history.scrollRestoration = "manual";
}
// Sayfa tamamen yüklendikten sonra en üste getir (stiller yüklenmeden düzen hesaplatmamak için)
window.addEventListener("load", () => window.scrollTo(0, 0));

// =====================================================
// Arama Kutusu (index.html ve tarif sayfalarında ortak)
// Yeni tarif eklerken SADECE bu listeye satır ekle.
// url: pages klasörüne göre dosya adı yazılır.
// =====================================================
const ARAMA_LISTESI = [
  { title: "Template", url: "template.html" },
  { title: "Ekmek", url: "ekmek.html" },
  { title: "Lavaş", url: "lavas.html" },
  { title: "Simit", url: "simit.html" },
  { title: "Ramazan Pidesi", url: "ramazan-pidesi.html" },
  { title: "Limonlu Kek", url: "limonlu-kek.html" },
  { title: "Kurabiye", url: "kurabiye.html" },
  { title: "Beyaz Peynir", url: "beyaz-peynir.html" },
  { title: "Kaşar Peyniri", url: "kasar-peyniri.html" },
  { title: "Acuka", url: "acuka.html" },
  { title: "Pirinç Pilavı", url: "pirinc-pilavi.html" },
  { title: "Bulgur Pilavı", url: "bulgur-pilavi.html" },
  { title: "Çiğ Köfte", url: "cig-kofte.html" },
  { title: "Yoğurt", url: "yogurt.html" },
  { title: "Muhallebi", url: "muhallebi.html" },
  { title: "Lokum", url: "lokum.html" },
  { title: "Kumpir", url: "kumpir.html" },
  { title: "Kahvaltı", url: "kahvalti.html" },
  { title: "Dondurma", url: "dondurma.html" },
  { title: "Izgara Tavuk", url: "izgara-tavuk.html" },
  { title: "Turşu", url: "tursu.html" },
  { title: "Zeytinyağlı Yaprak Sarma", url: "zeytinyagli-yaprak-sarma.html" },
  { title: "Kokoreç", url: "kokorec.html" },
  { title: "Taze Fasulye", url: "taze-fasulye.html" },
  { title: "Su Muhallebisi", url: "su-muhallebisi.html" },
  { title: "Zeytin", url: "zeytin.html" },
  { title: "Sucuk", url: "sucuk.html" },
  { title: "Lahmacun", url: "lahmacun.html" },
  { title: "Kıymalı Pide", url: "kiymali-pide.html" },
  { title: "Izgara Köfte", url: "izgara-kofte.html" },
  { title: "Adana Kebap", url: "adana-kebap.html" },
  { title: "Aşure", url: "asure.html" },
  { title: "Elektrolit", url: "elektrolit.html" },
  { title: "Pudra Şekeri", url: "pudra-sekeri.html" },
  { title: "Arnavut Ciğeri", url: "arnavut-cigeri.html" },
  { title: "Patlıcan Mezesi", url: "patlican-mezesi.html" },
  { title: "Ketçap", url: "ketcap.html" },
  { title: "Mayonez", url: "mayonez.html" },
  { title: "Patates Püresi", url: "patates-puresi.html" },
  { title: "Cezerye", url: "cezerye.html" },
  { title: "Brownie", url: "brownie.html" },
  { title: "Domates Salçası", url: "domates-salcasi.html" },
  { title: "Çikolata", url: "cikolata.html" },
  { title: "Ispanak", url: "ispanak.html" },
  { title: "Salamura Yeşil Zeytin", url: "salamura-yesil-zeytin.html" },
  { title: "Enerji Barı", url: "enerji-bari.html" },
  { title: "Patlamış Mısır", url: "patlamis-misir.html" },
  { title: "Bar Kaplama Karameli", url: "bar-kaplma-karameli.html" },
  { title: "Fıstık Ezmesi", url: "fistik-ezmesi.html" },
];

// Arama için metni sadeleştirir: büyük/küçük harf ve Türkçe harf farkı gözetilmez.
// Örn. "ıspanak", "Ispanak", "İSPANAK" ve "ispanak" aynı sonucu bulur; "cig kofte" yazınca "Çiğ Köfte" bulunur.
// (JavaScript'in toLowerCase'i "I" harfini "ı" değil "i" yaptığı için, ı/İ/I önce "i"ye çevrilir; ç, ğ, ö, ş, ü işaretleri kaldırılır.)
function aramaSadelestir(metin) {
  return metin
    .replace(/[İIı]/g, "i")
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "");
}

function search(kutu) {
  // search(this) ile çağrılırsa o arama kutusu kullanılır (ana sayfada iki arama kutusu olabilir: banner'daki ve mobil header'daki).
  // Parametresiz çağrıda (tarif sayfaları) sayfadaki arama kutusu bulunur: tarif sayfasında "searchInput", ana sayfada "index-searchInput".
  const aramaKutusu = kutu || document.getElementById("searchInput") || document.getElementById("index-searchInput");
  if (!aramaKutusu) return;

  // Arama kutusuna sadece harf (Türkçe harfler dahil) ve boşluk yazılabilir; rakam, sembol ve benzerleri silinir.
  // Yapıştırılan metin de aynı şekilde temizlenir. İzin verilen karakterleri değiştirmek için aşağıdaki desene bakın:
  // \p{L} = her dilden harf, \p{M} = harfin üstüne gelen işaretler (şapka, nokta vb.), \s = boşluk
  const yazilan = aramaKutusu.value;
  const temiz = yazilan.replace(/[^\p{L}\p{M}\s]/gu, "");
  if (temiz !== yazilan) {
    // İmleç, silinen karakterlerden dolayı sona atlamasın: imlecin solunda kalan geçerli karakter sayısına geri konur
    const imlec = aramaKutusu.selectionStart;
    const yeniImlec = yazilan.slice(0, imlec).replace(/[^\p{L}\p{M}\s]/gu, "").length;
    aramaKutusu.value = temiz;
    aramaKutusu.setSelectionRange(yeniImlec, yeniImlec);
  }

  // Sonuç listesi, arama kutusunun hemen yanındaki kardeş öğedir (her arama kutusunun kendi listesi var)
  const resultsContainer = aramaKutusu.nextElementSibling;
  if (!resultsContainer) return;

  // Ana sayfa (banner içeren sayfa) pages klasörünün dışında olduğu için linklere "pages/" eklenir
  const klasor = document.querySelector(".banner") ? "pages/" : "";
  const searchTerm = aramaSadelestir(aramaKutusu.value);

  // Sonuçlar alanını temizle
  resultsContainer.innerHTML = "";

  // Arama terimine göre filtrele
  const results = ARAMA_LISTESI.filter((item) => aramaSadelestir(item.title).includes(searchTerm));

  // Sonuçları göster
  if (results.length > 0 && searchTerm !== "") {
    resultsContainer.style.display = "block";
    results.forEach((item) => {
      const resultItem = document.createElement("p");
      const link = document.createElement("a");
      link.href = klasor + item.url;
      link.textContent = item.title;
      resultItem.appendChild(link);
      resultsContainer.appendChild(resultItem);
    });
  } else {
    resultsContainer.style.display = "none";
  }
}

(function () {
  // Sayfadaki her arama kutusu için (tarif sayfasında 1, ana sayfada 2 tane olabilir) kendi sonuç listesi yönetilir
  const kutular = [document.getElementById("searchInput"), document.getElementById("index-searchInput")].filter(Boolean);
  kutular.forEach(function (aramaKutusu) {
    const sonuclar = aramaKutusu.nextElementSibling;
    if (!sonuclar) return;

    // Arama kutusundan çıkıldığında sonuçları gizle
    aramaKutusu.addEventListener("blur", function () {
      setTimeout(() => {
        sonuclar.style.display = "none";
      }, 200);
    });

    // Arama kutusuna yeniden odaklanıldığında, sonuç varsa göster
    aramaKutusu.addEventListener("focus", function () {
      if (sonuclar.innerHTML.trim() !== "") {
        sonuclar.style.display = "block";
      }
    });
  });
})();

// =====================================================
// Açılır/kapanır malzeme açıklamaları (akordeon)
// =====================================================
// Açılan açıklama malzeme listesinin (kaydırma alanının) alt kenarından taşacaksa, liste açılma animasyonuyla birlikte yukarı kayar.
// Malzeme adı satırı görünür alanın üstüne çıkmaz: açıklama çok uzunsa en fazla başlık en üste gelene kadar kaydırılır.
// Yalnızca masaüstünde çalışır (768px'in üstü): orada liste kendi içinde kayar. Mobilde sayfa kaydığı için dokunulmaz.
//
// HASSASİYET AYARLARI (px):
// ACIKLAMA_ESIK: açıklamanın alt kenarı listenin alt kenarını en fazla bu kadar aşıyorsa liste KAYMAZ. Büyütürseniz kayma daha az (yalnızca belirgin taşmada),
//   küçültürseniz daha erken tetiklenir; 0 = en küçük taşmada bile kayar. Açılan alanın altında zaten 20px boş şerit olduğundan 20 değeri,
//   yazının tamamı görünüyorsa kaymayı engeller.
// ACIKLAMA_ALT_PAY: kayma gerektiğinde, açıklamanın altında listenin alt kenarına kadar bırakılan boşluk.
const ACIKLAMA_ESIK = 20;
const ACIKLAMA_ALT_PAY = 20;
const ACIKLAMA_TAKIP_SURESI = 450; // ms; açılma animasyonu (0.4s, style.css) bitene kadar takip eder
function aciklamaGorunsun(baslik, aciklama) {
  if (!window.matchMedia("(min-width: 769px)").matches) return;
  const kap = baslik.closest(".table-container"); // kaydırma alanı
  if (!kap) return;
  // Kaymak gerekip gerekmediğine açıklamanın AÇILMIŞ (son) yüksekliğine bakarak baştan karar verilir; böylece kayma açılmayla birlikte yumuşak ilerler.
  const sonAlt = aciklama.getBoundingClientRect().top + aciklama.scrollHeight;
  if (sonAlt - kap.getBoundingClientRect().bottom <= ACIKLAMA_ESIK) return; // yeterince görünür: kaydırma yok
  const baslangic = performance.now();
  function kare(simdi) {
    if (!baslik.classList.contains("active")) return; // arada kapatıldıysa dur
    const alan = kap.getBoundingClientRect();
    const fark = aciklama.getBoundingClientRect().bottom - (alan.bottom - ACIKLAMA_ALT_PAY); // taşan miktar
    if (fark > 0) {
      const izin = baslik.getBoundingClientRect().top - alan.top; // başlığın üst kenara ulaşana kadar kaydırılabilecek miktar
      const kay = Math.min(fark, Math.max(izin, 0));
      if (kay > 0) kap.scrollTop += kay;
    }
    if (simdi - baslangic < ACIKLAMA_TAKIP_SURESI) requestAnimationFrame(kare);
  }
  requestAnimationFrame(kare);
}

document.querySelectorAll(".cell-header").forEach((baslik) => {
  baslik.addEventListener("click", (e) => {
    const aciklama = baslik.nextElementSibling;
    if (!aciklama) return; // Açıklaması olmayan satırlarda hata vermesin

    // Hidrasyon yüzdesi kutusuna ve seçenekli malzeme satırının "değiştir" düğmesine tıklamak akordiyonu etkilemez
    if (e.target.closest(".custom-input, .degistir")) return;

    baslik.classList.toggle("active");
    if (baslik.classList.contains("active")) {
      aciklama.style.maxHeight = aciklama.scrollHeight + "px";
      aciklamaGorunsun(baslik, aciklama); // açılan alan görünür bölgenin dışında kalacaksa liste kendini yukarı kaydırır
    } else {
      aciklama.style.maxHeight = 0;
    }
  });
});

// =====================================================
// Kaydırma ipucu: kartın altında devam eden içerik varsa alt kenar hafifçe solar
// (kaydırma çubuğu gizli olduğu için okuyucu içeriğin devam ettiğini fark etsin)
// =====================================================
document.querySelectorAll(".table-container").forEach((kutu) => {
  const guncelle = () => {
    const kalan = kutu.scrollHeight - kutu.scrollTop - kutu.clientHeight;
    kutu.classList.toggle("devam-var", kalan > 4);
  };
  kutu.addEventListener("scroll", guncelle, { passive: true });
  window.addEventListener("resize", guncelle);
  window.addEventListener("load", guncelle);
  if (window.ResizeObserver) {
    const izleyici = new ResizeObserver(guncelle); // içerik uzayıp kısalınca (akordiyon açılınca) yeniden hesapla
    izleyici.observe(kutu);
    Array.from(kutu.children).forEach((cocuk) => izleyici.observe(cocuk));
  }
  guncelle();
});

// =====================================================
// Görsel gölgesi
// =====================================================
// Tüm ayarlar burada
const AYAR = {
  yukseklik: 0.18,  // gölge boyu (görsel genişliğine oranlı)
  genislik: 0.75,   // gölge eni: 1 = görselle aynı, küçültünce daralır
  kaydirY: 8,       // dikey kaydırma (%): + aşağı, - yukarı
  kaydirX: 0,       // yatay kaydırma (%): + sağa, - sola
  aci: 0,         // yatma açısı (derece): işaret yönü değiştirir
  blur: 4,          // bulanıklık (px)
  opaklik: 0.4,     // koyuluk
  dikeyTers: false,   // true: gölge ters çevrilir (zemin gölgesi), false: düz kalır
};

function golgeKur(img) {
  const kap = document.createElement('div');
  kap.className = 'golge-kap';
  kap.setAttribute('aria-hidden', 'true');

  const golge = img.cloneNode();
  golge.alt = '';
  kap.append(golge);
  img.before(kap);

  // sabit ayarlar
  kap.style.setProperty('--sx', AYAR.genislik);
  kap.style.setProperty('--ty', AYAR.kaydirY + '%');
  kap.style.setProperty('--tx', AYAR.kaydirX + '%');
  kap.style.setProperty('--aci', AYAR.aci + 'deg');
  kap.style.setProperty('--blur', AYAR.blur + 'px');
  kap.style.setProperty('--opak', AYAR.opaklik);
  kap.style.setProperty('--yon', AYAR.dikeyTers ? -1 : 1);
  

  // görselin en-boy oranına göre değişen ayar
  const hesapla = () => {
    const oran = img.naturalWidth / img.naturalHeight;
    kap.style.setProperty('--sy', Math.min(AYAR.yukseklik * oran, 1));
  };

  img.complete && img.naturalWidth ? hesapla() : img.addEventListener('load', hesapla);
}

document.querySelectorAll('.recipe-image img').forEach(golgeKur);

// =====================================================
// Sidebar menü (sağdan açılır; index.html ve tüm tarif sayfalarında ortak)
// Menü maddelerini değiştirmek için SADECE aşağıdaki listeyi düzenleyin.
// url: sitenin ANA klasörüne göre yazılır (örn. "index.html", "pages/ekmek.html"); tarif sayfalarında başına "../" otomatik eklenir.
//      "#" yazılırsa madde şimdilik hiçbir yere gitmez. https:// ile başlayan adresler olduğu gibi kullanılır.
// Alt menülü madde için url yerine alt listesi yazılır, örneğin:
//   { title: "Kategoriler", alt: [{ title: "Ekmekler", url: "pages/ekmek.html" }, { title: "Tatlılar", url: "pages/brownie.html" }] }
// Menü düğmesi header'ın sağ alanına eklenir, menü paneli ve karartma sayfanın sonuna eklenir (HTML dosyalarında ek kod gerekmez).
// Aynı liste ana sayfadaki footer'ın bağlantılarını da oluşturur (alt menülü maddelerde footer'a alt maddeler düz liste olarak eklenir).
// Bir maddenin yalnızca birinde görünmesi için: sidebar: false (menüde gösterme) veya footer: false (footer'da gösterme), örn.
//   { title: "İletişim", url: "#", footer: false }
// =====================================================
const MENU_LISTESI = [
  { title: "Ana Sayfa", url: "index.html" },
  { title: "Site Hakkında", url: "pages/yapim-asamasinda.html" },
  { title: "İletişim", url: "pages/yapim-asamasinda.html" },
];

// Liste adresini sayfanın konumuna göre düzeltir: ana sayfa ana klasörde, tarif sayfaları pages klasöründe olduğu için onlara "../" eklenir
function menuAdres(url) {
  const kok = document.querySelector(".banner") ? "" : "../";
  return !url || url.startsWith("#") || /^https?:/.test(url) ? url || "#" : kok + url;
}

// Ana sayfadaki footer bağlantıları (index.html: .footer-menu) aynı listeden oluşturulur
function footerMenuKur() {
  const kutu = document.querySelector(".footer-menu");
  if (!kutu) return;
  const linkler = [];
  MENU_LISTESI.forEach((m) => {
    if (m.footer === false) return;
    if (m.alt) linkler.push(...m.alt);
    else linkler.push(m);
  });
  kutu.innerHTML = linkler.map((m) => `<a href="${menuAdres(m.url)}">${m.title}</a>`).join("");
}

function menuKur() {
  const adres = menuAdres;
  const baglanti = (m) => `<a class="yan-menu-link" href="${adres(m.url)}">${m.title}</a>`;

  const maddeler = MENU_LISTESI.filter((m) => m.sidebar !== false).map((m) =>
    m.alt
      ? `<li class="yan-menu-grup">
          <button type="button" class="yan-menu-link yan-menu-ust" aria-expanded="false">${m.title}<span class="yan-ok" aria-hidden="true"></span></button>
          <div class="yan-alt"><ul>${m.alt.map((a) => `<li>${baglanti(a)}</li>`).join("")}</ul></div>
        </li>`
      : `<li>${baglanti(m)}</li>`
  ).join("");

  const perde = document.createElement("div");
  perde.className = "yan-menu-perde";

  const menu = document.createElement("aside");
  menu.className = "yan-menu";
  menu.id = "yanMenu";
  menu.setAttribute("aria-label", "Ana menü");
  menu.innerHTML = `<button type="button" class="yan-menu-kapat" aria-label="Menüyü kapat">&times;</button><nav><ul>${maddeler}</ul></nav>`;

  const dugme = document.createElement("button");
  dugme.type = "button";
  dugme.className = "menu-dugme";
  dugme.setAttribute("aria-label", "Menüyü aç");
  dugme.setAttribute("aria-controls", "yanMenu");
  dugme.setAttribute("aria-expanded", "false");
  dugme.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg>';

  const hedef = document.querySelector(".header-right");
  if (hedef) {
    hedef.append(dugme); // arama kutusunun sağına
  } else {
    dugme.classList.add("sabit");
    document.body.append(dugme);
  }
  document.body.append(perde, menu);

  function ac() {
    // Menü açıkken arkadaki sayfa kaymasın (ana sayfada kaydırma html'de, diğer sayfalarda zaten kapalıdır)
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    menu.classList.add("acik");
    perde.classList.add("acik");
    dugme.setAttribute("aria-expanded", "true");
    menu.querySelector(".yan-menu-kapat").focus({ preventScroll: true });
  }
  function kapat() {
    if (!menu.classList.contains("acik")) return;
    menu.classList.remove("acik");
    perde.classList.remove("acik");
    dugme.setAttribute("aria-expanded", "false");
    document.documentElement.style.overflow = "";
    document.body.style.overflow = "";
    dugme.focus({ preventScroll: true });
  }

  dugme.addEventListener("click", () => (menu.classList.contains("acik") ? kapat() : ac()));
  perde.addEventListener("click", kapat);
  menu.querySelector(".yan-menu-kapat").addEventListener("click", kapat);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") kapat();
  });

  // Maddeye tıklanınca: bağlantıysa menü kapanır; alt menü başlığıysa alt menü açılıp kapanır (aynı anda yalnızca biri açık kalır)
  menu.addEventListener("click", (e) => {
    const ust = e.target.closest(".yan-menu-ust");
    if (ust) {
      const grup = ust.parentElement;
      const acilacak = !grup.classList.contains("acik");
      menu.querySelectorAll(".yan-menu-grup.acik").forEach((g) => {
        g.classList.remove("acik");
        g.querySelector(".yan-menu-ust").setAttribute("aria-expanded", "false");
      });
      if (acilacak) {
        grup.classList.add("acik");
        ust.setAttribute("aria-expanded", "true");
      }
      return;
    }
    if (e.target.closest("a")) kapat();
  });
}
menuKur();
footerMenuKur();

// =====================================================
// Banner ölçeği: görselin gerçek oranı CSS'e verilir (--banner-oran, style.css "BANNER ÖLÇEĞİ")
// Böylece pencere büyüyüp küçülünce başlık ve arama kutusu, arka plan görseliyle aynı oranda ölçeklenir.
// 768px sınırında görsel değiştiği (masaüstü / mobil) için oran o anda kullanılan görsele göre yeniden okunur.
// =====================================================
function bannerOraniniAyarla() {
  const gorsel = document.querySelector(".banner-image");
  if (!gorsel) return;
  const eslesme = getComputedStyle(gorsel).backgroundImage.match(/url\(["']?([^"')]+)["']?\)/);
  if (!eslesme) return;
  const resim = new Image();
  resim.onload = () => {
    if (resim.naturalHeight) {
      document.documentElement.style.setProperty("--banner-oran", (resim.naturalWidth / resim.naturalHeight).toFixed(4));
    }
  };
  resim.src = eslesme[1];
}
bannerOraniniAyarla();
window.matchMedia("(max-width: 768px)").addEventListener("change", bannerOraniniAyarla);