const MENU_ITEMS = [
  {
    id: 1,
    category: 'pideler',
    name: 'Adnan Usta Özel Atom Pide',
    badge: 'İmza Lezzet',
    meta: 'Yakında',
    image: 'assets/images/resim1.png',
    desc: 'Özel dinlendirilmiş el açması hamur üzerine bol kuşbaşı et, erimiş kaşar peyniri, közlenmiş biber ve tereyağı dokunuşu.'
  },
  {
    id: 2,
    category: 'pideler',
    name: 'Kavurmalı Kaşarlı Pide',
    badge: 'Çok Tercih Edilen',
    meta: 'Yakında',
    image: 'assets/images/resim2pide.png',
    desc: 'Kısık ateşte pişmiş lokum gibi dana kavurma ve uzayan taze kaşar peynirinin taş fırın çıtırlığıyla buluşması.'
  },
  {
    id: 3,
    category: 'pideler',
    name: 'Kuşbaşı Kaşarlı Pide',
    badge: 'Klasik',
    meta: 'Yakında',
    image: 'assets/images/atom-pide.jpg',
    desc: 'Zırh kıvamında doğranmış dana kuşbaşı, domates, yeşil biber ve kaşar peyniriyle hazırlanan doyurucu klasik.'
  },
  {
    id: 4,
    category: 'pideler',
    name: 'Kıymalı Pide',
    badge: 'Geleneksel',
    meta: 'Yakında',
    image: 'assets/images/resim3.png',
    desc: 'Özel baharatlarla harmanlanmış taze dana kıyma, soğan ve ince doğranmış sebzelerle odun ateşinde pişirilir.'
  },
  {
    id: 5,
    category: 'pideler',
    name: 'Karışık Pide',
    badge: 'Şefin Seçimi',
    meta: 'Yakında',
    image: 'assets/images/resim4.png',
    desc: 'Kuşbaşı, kıyma, sucuk ve kaşar peynirinin dengeli uyumuyla her damak tadına hitap eden zengin lezzet.'
  },
  {
    id: 6,
    category: 'pideler',
    name: 'Kaşarlı Sucuklu Pide',
    badge: 'Sıcak Servis',
    meta: 'Yakında',
    image: 'assets/images/resim2pide.png',
    desc: 'Seçkin dana sucuk dilimleri ve bol kaşar peyniri ile çıtır kenarlı taş fırın pidesi.'
  },
  {
    id: 7,
    category: 'lahmacun',
    name: 'Çıtır Taş Fırın Lahmacun',
    badge: 'El Açması',
    meta: 'Yakında',
    image: 'assets/images/lahmacun-table.jpg',
    desc: 'İncecik açılmış hamur üzerinde taze çekilmiş dana kıyma, kapya biber, maydanoz ve özel baharat harcı; sumaklı soğan ve limon ile.'
  },
  {
    id: 8,
    category: 'lahmacun',
    name: 'Antep Usulü Lahmacun',
    badge: 'Sarımsaklı & Bol Harç',
    meta: 'Yakında',
    image: 'assets/images/resim3.png',
    desc: 'Geleneksel Antep dokunuşuyla sarımsak, ceviz içi ve aromatik baharatlarla zenginleştirilmiş özel harç.'
  },
  {
    id: 9,
    category: 'lahmacun',
    name: 'Doyurucu Lahmacun Menü',
    badge: 'Avantajlı Menü',
    meta: 'Yakında',
    image: 'assets/images/lahmacun-table.jpg',
    desc: 'Günün sıcak çorbası, 2 adet çıtır taş fırın lahmacun, taze yeşillik tabağı ve yayık ayran bir arada.'
  },
  {
    id: 10,
    category: 'kebap',
    name: 'Adana / Urfa Kebap',
    badge: 'Zırh Kıyması',
    meta: 'Yakında',
    image: 'assets/images/hero-oven.jpg',
    desc: 'El kıyması özel kebap harcının meşe közünde pişirilmesiyle; közlenmiş domates, biber ve tırnak pide eşliğinde.'
  },
  {
    id: 11,
    category: 'kebap',
    name: 'Kuzu Şiş',
    badge: 'Özel Marine',
    meta: 'Yakında',
    image: 'assets/images/hero-oven.jpg',
    desc: 'Süt ve kekikle dinlendirilmiş lokum kıvamında kuzu eti şişleri, sumaklı soğan salatasıyla.'
  },
  {
    id: 12,
    category: 'kebap',
    name: 'Adnan Usta Karışık Izgara',
    badge: 'Paylaşımlık',
    meta: 'Yakında',
    image: 'assets/images/resim4.png',
    desc: 'Adana kebap, kuzu şiş, tavuk şiş ve ızgara köfteden oluşan zengin ocakbaşı tabağı.'
  },
  {
    id: 13,
    category: 'baslangic',
    name: 'Günün Sıcak Çorbası',
    badge: 'Ev Yapımı',
    meta: 'Yakında',
    image: 'assets/images/resim1.png',
    desc: 'Geleneksel kemik suyu ile hazırlanan süzme mercimek veya ezogelin çorbası; fırından yeni çıkmış sıcak ekmekle.'
  },
  {
    id: 14,
    category: 'baslangic',
    name: 'Taze Meze & Salata Tabağı',
    badge: 'İkramlık',
    meta: 'Yakında',
    image: 'assets/images/lahmacun-table.jpg',
    desc: 'Acılı ezme, haydari, sumaklı soğan, mevsim yeşillikleri ve nar ekşili çoban salata çeşitleri.'
  },
  {
    id: 15,
    category: 'tatli',
    name: 'Fırın Sütlaç / Künefe',
    badge: 'Geleneksel Tatlı',
    meta: 'Yakında',
    image: 'assets/images/garden-interior.jpg',
    desc: 'Üzeri taş fırında kızarmış geleneksel sütlaç veya sıcak şerbetli çıtır künefe seçenekleri.'
  },
  {
    id: 16,
    category: 'tatli',
    name: 'Yayık Ayran & Şalgam',
    badge: 'Serinletici',
    meta: 'Yakında',
    image: 'assets/images/lahmacun-table.jpg',
    desc: 'Köpüklü bakır maşrapada yayık ayran, Adana şalgam suyu, meşrubatlar ve yemek sonrası demli çay ikramı.'
  }
];

document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.getElementById('navbar');
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');
  const menuGrid = document.getElementById('menuGrid');
  const menuTabs = document.querySelectorAll('.menu-tab');
  const menuSearchInput = document.getElementById('menuSearchInput');
  const reservationForm = document.getElementById('reservationForm');
  const dateInput = document.getElementById('resDate');
  const toast = document.getElementById('toast');

  let activeCategory = 'all';
  let searchQuery = '';
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.value = today;
    dateInput.min = today;
  }
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      mobileToggle.setAttribute(
        'aria-expanded',
        navLinks.classList.contains('open') ? 'true' : 'false'
      );
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
      });
    });
  }
  function renderMenu() {
    const filtered = MENU_ITEMS.filter((item) => {
      const matchesCat = activeCategory === 'all' || item.category === activeCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q) ||
        item.badge.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });

    if (filtered.length === 0) {
      menuGrid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 48px 20px; background: #fff; border-radius: 12px; border: 1px dashed rgba(29,23,19,0.2);">
          <p style="font-size: 1.05rem; color: #64584d;">Aradığınız kritere uygun lezzet bulunamadı.</p>
        </div>
      `;
      return;
    }

    menuGrid.innerHTML = filtered
      .map(
        (item) => `
      <article class="menu-item">
        <div class="menu-item-thumb" data-lightbox="${item.image}" data-caption="${item.name}">
          <img src="${item.image}" alt="${item.name}" loading="lazy" />
        </div>
        <div class="menu-item-body">
          <div class="menu-item-info">
            <h4>
              ${item.name}
              <span class="menu-badge">${item.badge}</span>
            </h4>
            <p>${item.desc}</p>
          </div>
          <div class="menu-item-right">
            <span class="menu-price-label">Fiyat</span>
            <span class="menu-soon-pill"><i class="fa-regular fa-clock"></i> ${item.meta}</span>
          </div>
        </div>
      </article>
    `
      )
      .join('');
    menuGrid.querySelectorAll('[data-lightbox]').forEach((thumb) => {
      thumb.addEventListener('click', () => {
        const lightbox = document.getElementById('lightbox');
        const lightboxImg = document.getElementById('lightboxImg');
        const lightboxCaption = document.getElementById('lightboxCaption');
        if (!lightbox) return;
        lightboxImg.src = thumb.dataset.lightbox;
        lightboxCaption.textContent = thumb.dataset.caption || '';
        lightbox.classList.add('open');
        lightbox.setAttribute('aria-hidden', 'false');
      });
    });
  }
  menuTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      menuTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      activeCategory = tab.dataset.category;
      renderMenu();
    });
  });
  if (menuSearchInput) {
    menuSearchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderMenu();
    });
  }
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 4500);
  }
  if (reservationForm) {
    reservationForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('resName').value.trim();
      const guests = document.getElementById('resGuests').value;
      const date = document.getElementById('resDate').value;
      const time = document.getElementById('resTime').value;
      const area = document.getElementById('resArea').value;

      showToast(
        `Teşekkürler ${name}! ${date} saat ${time} için ${guests} kişilik (${area}) masa talebiniz alındı. Onay için +90 282 651 52 14 üzerinden teyit edebilirsiniz.`
      );
      reservationForm.reset();
      if (dateInput) {
        dateInput.value = new Date().toISOString().split('T')[0];
      }
    });
  }
  renderMenu();
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');

  document.querySelectorAll('[data-lightbox]').forEach((card) => {
    card.addEventListener('click', () => {
      if (!lightbox) return;
      lightboxImg.src = card.dataset.lightbox;
      lightboxCaption.textContent = card.dataset.caption || '';
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
    });
  });

  if (lightboxClose && lightbox) {
    lightboxClose.addEventListener('click', () => {
      lightbox.classList.remove('open');
      lightbox.setAttribute('aria-hidden', 'true');
    });

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        lightbox.classList.remove('open');
        lightbox.setAttribute('aria-hidden', 'true');
      }
    });
  }
});
