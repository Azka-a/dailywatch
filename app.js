(function () {
  var TIKTOK_URL = 'https://www.tiktok.com/@dailyy.watchh?_r=1&_t=ZS-9C8uVIhNqz6';
  var WA_BASE = 'https://wa.me/6288225827454';

  var PRODUCTS = [
    {
      id: 'chrono-biru-rose-gold',
      name: 'Chrono Biru Rose Gold',
      category: 'chrono',
      seriesLabel: 'Chrono Series',
      image: 'assets/images/chrono-biru-rosegold.jpg',
      alt: 'Jam tangan chrono biru dengan casing rose gold dan tali biru',
      desc: 'Jam chrono biru dengan casing rose gold dan strap kulit biru yang tegas.'
    },
    {
      id: 'chrono-navy-rose-gold',
      name: 'Chrono Navy Rose Gold',
      category: 'chrono',
      seriesLabel: 'Chrono Series',
      image: 'assets/images/chrono-navy-rosegold.jpg',
      alt: 'Jam tangan chrono navy dengan casing rose gold',
      desc: 'Jam chrono navy dengan dial elegan berpadu casing rose gold modern.'
    },
    {
      id: 'square-coklat-hitam',
      name: 'Square Coklat Hitam',
      category: 'square',
      seriesLabel: 'Square Series',
      image: 'assets/images/square-coklat-hitam.jpg',
      alt: 'Jam tangan square hitam dengan tali coklat',
      desc: 'Jam square dial hitam berpadu strap coklat hangat untuk gaya harian.'
    },
    {
      id: 'chrono-hijau-rose-gold',
      name: 'Chrono Hijau Rose Gold',
      category: 'chrono',
      seriesLabel: 'Chrono Series',
      image: 'assets/images/chrono-hijau-rosegold.jpg',
      alt: 'Jam tangan chrono hijau dengan casing rose gold dan tali hijau',
      desc: 'Dial hijau emerald berkelas dengan sentuhan bezel rose gold mewah.'
    },
    {
      id: 'square-krem-hitam',
      name: 'Square Krem Hitam',
      category: 'square',
      seriesLabel: 'Square Series',
      image: 'assets/images/square-krem-hitam.jpg',
      alt: 'Jam tangan square hitam dengan tali krem',
      desc: 'Kontras clean antara casing hitam kotak dan tali silikon warna krem.'
    },
    {
      id: 'square-full-hitam',
      name: 'Square Full Hitam',
      category: 'square',
      seriesLabel: 'Square Series',
      image: 'assets/images/square-full-hitam.jpg',
      alt: 'Jam tangan square full hitam',
      desc: 'Tampilan monokrom serba hitam yang maskulin, ringkas, dan modern.'
    },
    {
      id: 'pasangan-biru-hijau',
      name: 'Pasangan Biru & Hijau',
      category: 'edition',
      seriesLabel: 'Dua Waktu',
      image: 'assets/images/pasangan-biru-hijau.jpg',
      alt: 'Dua jam tangan chrono biru dan hijau berdampingan',
      desc: 'Pilihan paket pasangan chrono biru dan hijau dengan casing rose gold.'
    },
    {
      id: 'koleksi-7-warna',
      name: 'Koleksi 7 Warna',
      category: 'edition',
      seriesLabel: 'Signature Pack',
      image: 'assets/images/koleksi-7-warna.jpg',
      alt: 'Koleksi tujuh jam tangan dengan berbagai warna',
      desc: 'Rangkaian lengkap 7 varian warna Chrono & Square untuk setiap karakter.'
    },
    {
      id: 'square-hitam-edisi-gelap',
      name: 'Square Hitam Edisi Gelap',
      category: 'square',
      seriesLabel: 'Edisi Gelap',
      image: 'assets/images/square-hitam-edisi-gelap.jpg',
      alt: 'Jam tangan square hitam dengan pantulan di permukaan gelap',
      desc: 'Siluet dark edition dengan finishing mengilap dan sub-dial presisi.'
    },
    {
      id: 'square-krem-batu',
      name: 'Square Krem di Batu',
      category: 'square',
      seriesLabel: 'Outdoor Style',
      image: 'assets/images/square-krem-batu.jpg',
      alt: 'Jam tangan square hitam dengan tali krem di atas batu',
      desc: 'Nuansa kasual alami dengan strap krem yang nyaman dipakai seharian.'
    },
    {
      id: 'square-coklat-batu',
      name: 'Square Coklat di Batu',
      category: 'square',
      seriesLabel: 'Outdoor Style',
      image: 'assets/images/square-coklat-batu.jpg',
      alt: 'Jam tangan square hitam dengan tali coklat di atas batu',
      desc: 'Karakter earthy yang solid untuk aktivitas santai maupun semi-formal.'
    }
  ];

  var MIX_ITEMS = [
    { name: 'Chrono Biru Rose Gold', image: 'assets/images/chrono-biru-rosegold.jpg', alt: 'Jam chrono biru dengan casing rose gold', detail: 'Chrono Biru Rose Gold: Jam chrono biru dengan casing rose gold' },
    { name: 'Chrono Rose Gold Dial Abu', image: 'assets/images/chrono-navy-rosegold.jpg', alt: 'Jam chrono rose gold dengan dial abu-abu', detail: 'Chrono Rose Gold Dial Abu: Jam chrono rose gold dengan dial abu-abu' },
    { name: 'Square Coklat', image: 'assets/images/square-coklat-hitam.jpg', alt: 'Jam square hitam dengan tali coklat', detail: 'Square Coklat: Jam square hitam dengan tali coklat' },
    { name: 'Chrono Hijau Rose Gold', image: 'assets/images/chrono-hijau-rosegold.jpg', alt: 'Jam chrono hijau dengan casing rose gold', detail: 'Chrono Hijau Rose Gold: Jam chrono hijau dengan casing rose gold' },
    { name: 'Square Krem', image: 'assets/images/square-krem-hitam.jpg', alt: 'Jam square hitam dengan tali krem', detail: 'Square Krem: Jam square hitam dengan tali krem' },
    { name: 'Square Full Hitam', image: 'assets/images/square-full-hitam.jpg', alt: 'Jam square full hitam', detail: 'Square Full Hitam: Jam square full hitam' },
    { name: 'Pasangan Biru & Hijau', image: 'assets/images/pasangan-biru-hijau.jpg', alt: 'Dua jam chrono biru dan hijau berdampingan', detail: 'Pasangan Biru & Hijau: Dua jam chrono biru dan hijau berdampingan' },
    { name: 'Koleksi 7 Warna', image: 'assets/images/koleksi-7-warna.jpg', alt: 'Koleksi tujuh jam tangan dengan berbagai warna', detail: 'Koleksi 7 Warna: Koleksi tujuh jam tangan dengan berbagai warna' },
    { name: 'Square Hitam Edisi Gelap', image: 'assets/images/square-hitam-edisi-gelap.jpg', alt: 'Jam square hitam dengan cahaya dari atas', detail: 'Square Hitam Edisi Gelap: Jam square hitam dengan cahaya dari atas' },
    { name: 'Square Krem di Batu', image: 'assets/images/square-krem-batu.jpg', alt: 'Jam square hitam dengan tali krem di atas batu', detail: 'Square Krem di Batu: Jam square hitam dengan tali krem di atas batu' },
    { name: 'Square Coklat di Batu', image: 'assets/images/square-coklat-batu.jpg', alt: 'Jam square hitam dengan tali coklat di atas batu', detail: 'Square Coklat di Batu: Jam square hitam dengan tali coklat di atas batu' }
  ];

  // ==================== ANALYTICS TRACKER ====================
  function getVisitorId() {
    try {
      var id = localStorage.getItem('dw_vid');
      if (!id) {
        id = 'v' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
        localStorage.setItem('dw_vid', id);
      }
      return id;
    } catch (e) {
      return 'v' + Math.random().toString(36).slice(2, 10);
    }
  }

  function detectSource() {
    try {
      var params = new URLSearchParams(window.location.search);
      var utm = params.get('utm_source') || params.get('ref');
      if (utm) {
        var cleanUtm = utm.toLowerCase().trim();
        sessionStorage.setItem('dw_src', cleanUtm);
        return cleanUtm;
      }
      var cached = sessionStorage.getItem('dw_src');
      if (cached) return cached;

      var ref = (document.referrer || '').toLowerCase();
      var detected = 'direct';
      if (ref.indexOf('instagram.com') !== -1) detected = 'ig_bio';
      else if (ref.indexOf('tiktok.com') !== -1) detected = 'tiktok';
      else if (ref.indexOf('wa.me') !== -1 || ref.indexOf('whatsapp.com') !== -1) detected = 'whatsapp';
      else if (ref && ref.indexOf(window.location.hostname) === -1) detected = 'referral';

      sessionStorage.setItem('dw_src', detected);
      return detected;
    } catch (e) {
      return 'direct';
    }
  }

  function detectDevice() {
    var w = window.innerWidth || 1200;
    if (w < 680) return 'mobile';
    if (w <= 1120) return 'tablet';
    return 'desktop';
  }

  function slugify(name) {
    return String(name || 'none')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 40) || 'none';
  }

  var VISITOR_ID = getVisitorId();
  var TRAFFIC_SOURCE = detectSource();
  var DEVICE_TYPE = detectDevice();
  var currentMixProduct = MIX_ITEMS[0].name;
  var currentModalProduct = null;

  function trackEvent(type, productName) {
    if (window.location.protocol !== 'http:' && window.location.protocol !== 'https:') {
      return;
    }
    var payload = JSON.stringify({
      type: type,
      source: TRAFFIC_SOURCE,
      device: DEVICE_TYPE,
      visitorId: VISITOR_ID,
      product: productName ? slugify(productName) : 'none'
    });

    try {
      if (typeof window.va === 'function' && type !== 'visit') {
        window.va('event', { name: type, product: productName || 'none' });
      }
    } catch (e) {
      // Ignore optional Vercel Analytics helper errors
    }

    try {
      if (navigator.sendBeacon) {
        var blob = new Blob([payload], { type: 'text/plain;charset=UTF-8' });
        if (navigator.sendBeacon('/api/track', blob)) return;
      }
    } catch (e) {
      // Fallback to fetch
    }

    try {
      fetch('/api/track', {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
        body: payload,
        keepalive: true
      }).catch(function () {});
    } catch (e) {
      // Ignore network errors
    }
  }

  trackEvent('visit');

  document.addEventListener('click', function (e) {
    var link = e.target.closest('a[href]');
    if (!link) return;
    var href = link.getAttribute('href') || '';
    var prod = null;
    if (link.id === 'mix-link' || link.id === 'mix-wa-link') {
      prod = currentMixProduct;
    } else if (link.id === 'modal-tiktok' || link.id === 'modal-wa') {
      prod = currentModalProduct;
    } else {
      var card = link.closest('.product-card');
      if (card) {
        var titleEl = card.querySelector('.product-title');
        if (titleEl) prod = titleEl.textContent;
      }
    }

    if (href.indexOf('tiktok.com') !== -1) {
      trackEvent('click_tiktok', prod);
    } else if (href.indexOf('instagram.com') !== -1) {
      trackEvent('click_instagram', prod);
    } else if (href.indexOf('wa.me') !== -1) {
      trackEvent('click_whatsapp', prod);
    }
  });

  // ==================== STATE ====================
  var activeFilter = 'all';
  var searchQuery = '';
  var isGridView = false;
  var wishlist = loadWishlist();

  function loadWishlist() {
    try {
      var raw = localStorage.getItem('dailywatch_wishlist');
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function saveWishlist() {
    try {
      localStorage.setItem('dailywatch_wishlist', JSON.stringify(wishlist));
    } catch (e) {
      // Ignore storage errors in restricted environments
    }
  }

  function buildWaUrl(productName) {
    return WA_BASE + '?text=' + encodeURIComponent('Halo Daily Watch, saya tertarik dengan jam tangan ' + productName + '. Apakah stoknya tersedia?');
  }

  // ==================== MOBILE DRAWER ====================
  var menuToggle = document.getElementById('menu-toggle');
  var mobileDrawer = document.getElementById('mobile-drawer');

  function closeMobileMenu() {
    mobileDrawer.hidden = true;
    menuToggle.setAttribute('aria-expanded', 'false');
  }

  menuToggle.addEventListener('click', function () {
    var opening = mobileDrawer.hidden;
    mobileDrawer.hidden = !opening;
    menuToggle.setAttribute('aria-expanded', opening ? 'true' : 'false');
  });

  mobileDrawer.addEventListener('click', function (e) {
    if (e.target.matches('a')) {
      closeMobileMenu();
    }
  });

  // ==================== SCROLLSPY ====================
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-link'));
  var trackedSections = navLinks.map(function (link) {
    return document.querySelector(link.getAttribute('href'));
  });

  function updateScrollSpy() {
    var y = window.scrollY + 130;
    var activeIndex = 0;
    trackedSections.forEach(function (sec, idx) {
      if (sec && sec.offsetTop <= y) {
        activeIndex = idx;
      }
    });
    navLinks.forEach(function (link, idx) {
      link.classList.toggle('active', idx === activeIndex);
    });
  }

  window.addEventListener('scroll', updateScrollSpy, { passive: true });
  updateScrollSpy();

  // ==================== HERO SLIDER ====================
  var heroSlides = document.querySelectorAll('.hero-slide');
  var heroDots = document.querySelectorAll('.hero-dot');
  var heroTitleEl = document.getElementById('hero-slide-title');
  var heroTitles = [
    'Koleksi Dua Waktu — Rose Gold',
    'Daily Watch Exclusive — Square Hitam',
    'Detail Dial Presisi — Rose Gold'
  ];
  var currentSlide = 0;
  var slideTimer;

  function showHeroSlide(index) {
    currentSlide = (index + heroSlides.length) % heroSlides.length;
    heroSlides.forEach(function (el, i) {
      el.classList.toggle('active', i === currentSlide);
    });
    heroDots.forEach(function (dot, i) {
      dot.classList.toggle('active', i === currentSlide);
    });
    if (heroTitleEl) {
      heroTitleEl.textContent = heroTitles[currentSlide];
    }
  }

  function restartHeroTimer() {
    clearInterval(slideTimer);
    slideTimer = setInterval(function () {
      showHeroSlide(currentSlide + 1);
    }, 4500);
  }

  document.getElementById('hero-prev').addEventListener('click', function () {
    showHeroSlide(currentSlide - 1);
    restartHeroTimer();
  });

  document.getElementById('hero-next').addEventListener('click', function () {
    showHeroSlide(currentSlide + 1);
    restartHeroTimer();
  });

  heroDots.forEach(function (dot) {
    dot.addEventListener('click', function () {
      showHeroSlide(Number(dot.dataset.slide));
      restartHeroTimer();
    });
  });

  restartHeroTimer();

  // ==================== PRODUCT RENDER & FILTER ====================
  var productTrack = document.getElementById('product-track');
  var productEmpty = document.getElementById('product-empty');
  var wishlistCountEl = document.getElementById('wishlist-count');
  var wishlistToggleBtn = document.getElementById('wishlist-toggle');
  var filterPills = document.querySelectorAll('.filter-pill');
  var searchDesktop = document.getElementById('search-input');
  var searchMobile = document.getElementById('search-input-mobile');
  var viewToggleBtn = document.getElementById('view-toggle');

  function updateWishlistUI() {
    var count = wishlist.length;
    wishlistCountEl.textContent = String(count);
    wishlistCountEl.hidden = count === 0;
    wishlistToggleBtn.classList.toggle('has-items', count > 0);
    wishlistToggleBtn.classList.toggle('is-active', activeFilter === 'wishlist');
  }

  function renderProducts() {
    var q = searchQuery.trim().toLowerCase();
    var filtered = PRODUCTS.filter(function (item) {
      var matchesCat = true;
      if (activeFilter === 'wishlist') {
        matchesCat = wishlist.indexOf(item.id) !== -1;
      } else if (activeFilter !== 'all') {
        matchesCat = item.category === activeFilter;
      }
      var matchesSearch = !q ||
        item.name.toLowerCase().indexOf(q) !== -1 ||
        item.desc.toLowerCase().indexOf(q) !== -1 ||
        item.seriesLabel.toLowerCase().indexOf(q) !== -1;
      return matchesCat && matchesSearch;
    });

    productTrack.innerHTML = '';
    productEmpty.hidden = filtered.length > 0;

    filtered.forEach(function (item) {
      var isFav = wishlist.indexOf(item.id) !== -1;
      var card = document.createElement('article');
      card.className = 'product-card';
      card.innerHTML =
        '<div class="product-media">' +
          '<img src="' + item.image + '" alt="' + item.alt + '" loading="lazy">' +
          '<button type="button" class="wish-btn' + (isFav ? ' active' : '') + '" data-wish="' + item.id + '" aria-label="Simpan ' + item.name + ' ke favorit" aria-pressed="' + (isFav ? 'true' : 'false') + '">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M12 20.5s-7-4.35-9.2-8.4C1.2 9.15 2.7 5.5 6.4 5.5c2.1 0 3.7 1.15 4.6 2.55.9-1.4 2.5-2.55 4.6-2.55 3.7 0 5.2 3.65 3.6 6.6-2.2 4.05-9.2 8.4-9.2 8.4z"/></svg>' +
          '</button>' +
        '</div>' +
        '<div class="product-meta-row">' +
          '<div class="stars" aria-label="Rating 5 dari 5">★★★★★ <span>(5.0)</span></div>' +
          '<span class="series-tag">' + item.seriesLabel + '</span>' +
        '</div>' +
        '<h3 class="product-title">' + item.name + '</h3>' +
        '<p class="product-desc">' + item.desc + '</p>' +
        '<div class="product-footer">' +
          '<a class="tiktok-cta" href="' + TIKTOK_URL + '" target="_blank" rel="noopener">View on TikTok ↗</a>' +
          '<button type="button" class="quick-order-btn" data-quick="' + item.id + '" aria-label="Detail & pesan ' + item.name + '" title="Detail & Pesan">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M6 7h15l-1.5 9h-12z"/><path d="M6 7L5 4H2"/><circle cx="9.5" cy="20" r="1.3" fill="currentColor" stroke="none"/><circle cx="17.5" cy="20" r="1.3" fill="currentColor" stroke="none"/></svg>' +
          '</button>' +
        '</div>';
      productTrack.appendChild(card);
    });

    updateWishlistUI();
  }

  productTrack.addEventListener('click', function (e) {
    var wishBtn = e.target.closest('[data-wish]');
    if (wishBtn) {
      var id = wishBtn.dataset.wish;
      var idx = wishlist.indexOf(id);
      if (idx === -1) {
        wishlist.push(id);
        trackEvent('product_view', id);
      } else {
        wishlist.splice(idx, 1);
      }
      saveWishlist();
      renderProducts();
      return;
    }

    var quickBtn = e.target.closest('[data-quick]');
    if (quickBtn) {
      openOrderModal(quickBtn.dataset.quick);
    }
  });

  filterPills.forEach(function (pill) {
    pill.addEventListener('click', function () {
      activeFilter = pill.dataset.filter;
      filterPills.forEach(function (p) {
        p.classList.toggle('active', p === pill);
      });
      renderProducts();
      trackEvent('interact');
    });
  });

  wishlistToggleBtn.addEventListener('click', function () {
    activeFilter = activeFilter === 'wishlist' ? 'all' : 'wishlist';
    filterPills.forEach(function (p) {
      p.classList.toggle('active', p.dataset.filter === activeFilter);
    });
    renderProducts();
    document.getElementById('product').scrollIntoView({ behavior: 'smooth' });
  });

  function syncSearch(val) {
    searchQuery = val;
    if (searchDesktop.value !== val) searchDesktop.value = val;
    if (searchMobile.value !== val) searchMobile.value = val;
    renderProducts();
  }

  searchDesktop.addEventListener('input', function () {
    syncSearch(searchDesktop.value);
  });

  searchDesktop.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
      document.getElementById('product').scrollIntoView({ behavior: 'smooth' });
    }
  });

  searchMobile.addEventListener('input', function () {
    syncSearch(searchMobile.value);
  });

  document.getElementById('reset-filters').addEventListener('click', function () {
    activeFilter = 'all';
    filterPills.forEach(function (p) {
      p.classList.toggle('active', p.dataset.filter === 'all');
    });
    syncSearch('');
  });

  viewToggleBtn.addEventListener('click', function () {
    isGridView = !isGridView;
    productTrack.classList.toggle('is-grid', isGridView);
    viewToggleBtn.setAttribute('aria-pressed', isGridView ? 'true' : 'false');
    viewToggleBtn.textContent = isGridView ? 'Mode Carousel' : 'Lihat Semua';
  });

  document.getElementById('prod-prev').addEventListener('click', function () {
    productTrack.scrollBy({ left: -320, behavior: 'smooth' });
  });

  document.getElementById('prod-next').addEventListener('click', function () {
    productTrack.scrollBy({ left: 320, behavior: 'smooth' });
  });

  renderProducts();

  // ==================== MIX & MATCH PICKER ====================
  var mixGrid = document.getElementById('mix-grid');
  var mixTextEl = document.getElementById('mix-text');
  var mixPreviewImg = document.getElementById('mix-preview-img');
  var mixWaLink = document.getElementById('mix-wa-link');

  MIX_ITEMS.forEach(function (item, index) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'mix-card';
    btn.dataset.index = String(index);
    btn.setAttribute('aria-pressed', index === 0 ? 'true' : 'false');
    btn.innerHTML =
      '<img src="' + item.image + '" alt="' + item.alt + '" loading="lazy">' +
      '<span class="mix-label">' + item.name + '</span>';
    mixGrid.appendChild(btn);
  });

  var mixButtons = mixGrid.querySelectorAll('.mix-card');

  function selectMixIndex(idx, shouldTrack) {
    var item = MIX_ITEMS[idx] || MIX_ITEMS[0];
    currentMixProduct = item.name;
    mixButtons.forEach(function (btn, i) {
      btn.setAttribute('aria-pressed', i === idx ? 'true' : 'false');
    });
    mixTextEl.textContent = item.detail;
    mixPreviewImg.src = item.image;
    mixPreviewImg.alt = item.alt;
    mixWaLink.href = buildWaUrl(item.name);
    if (shouldTrack) {
      trackEvent('product_view', item.name);
    }
  }

  mixGrid.addEventListener('click', function (e) {
    var card = e.target.closest('.mix-card');
    if (!card) return;
    selectMixIndex(Number(card.dataset.index), true);
  });

  document.querySelectorAll('[data-mix-jump]').forEach(function (bentoBtn) {
    bentoBtn.addEventListener('click', function () {
      var idx = Number(bentoBtn.dataset.mixJump);
      selectMixIndex(idx, true);
      document.querySelector('.mix-picker-wrap').scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  });

  selectMixIndex(0, false);

  // ==================== ABOUT ACCORDION ====================
  var accordion = document.getElementById('about-accordion');
  accordion.addEventListener('click', function (e) {
    var trigger = e.target.closest('.accordion-trigger');
    if (!trigger) return;
    var item = trigger.parentElement;
    var panel = item.querySelector('.accordion-panel');
    var icon = trigger.querySelector('.acc-icon');
    var isOpen = item.classList.contains('open');

    accordion.querySelectorAll('.accordion-item').forEach(function (other) {
      other.classList.remove('open');
      other.querySelector('.accordion-trigger').setAttribute('aria-expanded', 'false');
      other.querySelector('.accordion-panel').hidden = true;
      other.querySelector('.acc-icon').textContent = '+';
    });

    if (!isOpen) {
      item.classList.add('open');
      trigger.setAttribute('aria-expanded', 'true');
      panel.hidden = false;
      icon.textContent = '−';
      trackEvent('interact');
    }
  });

  // ==================== QUICK ORDER MODAL ====================
  var modal = document.getElementById('order-modal');
  var modalClose = document.getElementById('modal-close');
  var modalImg = document.getElementById('modal-img');
  var modalCat = document.getElementById('modal-cat');
  var modalTitle = document.getElementById('modal-title');
  var modalDesc = document.getElementById('modal-desc');
  var modalWa = document.getElementById('modal-wa');

  function openOrderModal(productId) {
    var item = PRODUCTS.find(function (p) { return p.id === productId; });
    if (!item) return;
    currentModalProduct = item.name;
    trackEvent('product_view', item.name);
    modalImg.src = item.image;
    modalImg.alt = item.alt;
    modalCat.textContent = item.seriesLabel;
    modalTitle.textContent = item.name;
    modalDesc.textContent = item.desc;
    modalWa.href = buildWaUrl(item.name);
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    modalClose.focus();
  }

  function closeOrderModal() {
    modal.hidden = true;
    document.body.style.overflow = '';
  }

  modalClose.addEventListener('click', closeOrderModal);
  modal.addEventListener('click', function (e) {
    if (e.target === modal) {
      closeOrderModal();
    }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !modal.hidden) {
      closeOrderModal();
    }
  });

  // ==================== REPORT PASSWORD MODAL ====================
  var laporanTrigger = document.getElementById('laporan-trigger');
  var reportAuthModal = document.getElementById('report-auth-modal');
  var reportAuthClose = document.getElementById('report-auth-close');
  var reportAuthForm = document.getElementById('report-auth-form');
  var reportPwInput = document.getElementById('report-password-input');
  var reportPwToggle = document.getElementById('report-password-toggle');
  var reportPwError = document.getElementById('report-password-error');
  var reportAuthSubmit = document.getElementById('report-auth-submit');

  function openReportAuthModal() {
    if (!reportAuthModal) return;
    reportPwInput.value = '';
    reportPwInput.type = 'password';
    reportPwToggle.textContent = 'Lihat';
    reportPwError.hidden = true;
    reportPwError.textContent = '';
    reportAuthModal.hidden = false;
    document.body.style.overflow = 'hidden';
    setTimeout(function () { reportPwInput.focus(); }, 20);
  }

  function closeReportAuthModal() {
    if (!reportAuthModal) return;
    reportAuthModal.hidden = true;
    document.body.style.overflow = '';
  }

  if (laporanTrigger && reportAuthModal) {
    laporanTrigger.addEventListener('click', function (e) {
      e.preventDefault();
      openReportAuthModal();
    });

    reportAuthClose.addEventListener('click', closeReportAuthModal);
    reportAuthModal.addEventListener('click', function (e) {
      if (e.target === reportAuthModal) {
        closeReportAuthModal();
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !reportAuthModal.hidden) {
        closeReportAuthModal();
      }
    });

    reportPwToggle.addEventListener('click', function () {
      var show = reportPwInput.type === 'password';
      reportPwInput.type = show ? 'text' : 'password';
      reportPwToggle.textContent = show ? 'Tutup' : 'Lihat';
      reportPwInput.focus();
    });

    reportAuthForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var password = reportPwInput.value;
      reportPwError.hidden = true;
      reportAuthSubmit.disabled = true;
      reportAuthSubmit.textContent = 'Memeriksa...';

      fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: password })
      })
        .then(function (r) {
          return r.json().then(function (json) {
            return { ok: r.ok, json: json };
          });
        })
        .then(function (res) {
          if (res.ok && res.json && res.json.ok) {
            try {
              if (res.json.token) {
                sessionStorage.setItem('dw_report_token', res.json.token);
              }
            } catch (err) {
              // Ignore sessionStorage restrictions
            }
            window.location.href = '/laporan';
            return;
          }
          reportPwError.textContent = (res.json && res.json.error) || 'Password salah. Silakan coba lagi.';
          reportPwError.hidden = false;
          reportPwInput.select();
        })
        .catch(function () {
          reportPwError.textContent = 'Gagal memverifikasi password. Coba lagi.';
          reportPwError.hidden = false;
        })
        .finally(function () {
          reportAuthSubmit.disabled = false;
          reportAuthSubmit.textContent = 'Masuk ke Laporan';
        });
    });
  }
})();
