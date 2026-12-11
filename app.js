(function () {
  'use strict';

  // --- Image Assets (Stitch export + fallback) ---
  var IMG = {
    icedAmericano: './assets/iced-americano.png',
    hotAmericano: 'https://lh3.googleusercontent.com/aida/ALJJyrDO6nXTPTbk-NJQRhX7OWQKM4CFp57gqemPUf4zJCVeaF2iNqbMJyZxr0140dXbmyC6TEVF36F-3u0YtKNjsilEYfw4L3LYrJu69ZPPiZIyKr2tnaMNmXsG35LJxD8kwiXO10cEjy75XPUw6_8hqh2vomBpl8vN5tsgtlIx4kE6Y59tLoH-zn2pEoDQCBpIcwRJTt8ACUSMFmKdVn45zq2dIYPAnM7l_ehFJhReVthcj2gtUqZq5g',
    icedManuka: 'https://lh3.googleusercontent.com/aida/ALJJyrC9ctm-dyl36v0xgrLUPzWDBKNY4gkCAkY-FHYak8qYb58yLUARtPAQhQwfyEYxhglnFXjEexthJL4bFCe7xmnxAGI7NuSJmSJrAPpxsofOYjo36c_qJNa5_Ls4zt3Recot6iYNX8Lz63UKQiOEp0ZVoOKMtmt7kRYIhozbvqmyhrnlMiKlttGzBtyorDT6daI_yyhr18i8x1aEAE9w3x2YYRddYjBQ00QrV5L9uD7tuWkGQxZOAF0t3vO8FFb4',
    hotManuka: 'https://lh3.googleusercontent.com/aida/ALJJyrABoL5sF1reZypNDCvv33JEmLxkprreMLKZTNtv6nY1Ur5VYzYztrwe7DcdoK_ROLu83A_kFgsHJF6UhocGOgd-GjlO6Mov1JQmlhWfv6He8d0mX2t2nZQ7vcSxUmRxuokOlWdOI5yr7HJxBgBndmRJLXvSEzts5dopR7u2Cb4Nj9QvM7qdUdVQBwtxokz5ka8B0WvJjYwIFHhF26mvAoF7oxDzTWO9JeVX5x545Ew17ujWDBeta4tWV6yqSSxf',
    hero: 'https://lh3.googleusercontent.com/aida/ALJJyrAy6IeUzgd1RA3cQklFXPCXBNZKj-KsBk4mvW0RVCPCrP_B6cuws-eP0BVZp__2qnqHPhEN9HcN97LiAA-U9gvw8CFCFCa3-_2QN9ochHRfGAI8-VYpFVw22Wz0R61ePLvqU2N0U6lxi4fGgZlG3tzN0lUdjoSfUYrSMcAxf8Rd4dJWgv-LiUWkTnoOOKdhxQS1CLVl2O98b6wBB6idbJet35eHA0UxN7rvzD57sa71EnSkE8dVj5wJLyg',
  };

  var FALLBACK_SVG =
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">' +
        '<rect width="128" height="128" fill="#F4EDE4"/>' +
        '<path d="M40 42h40l-4 48a10 10 0 0 1-10 9H54a10 10 0 0 1-10-9l-4-48z" fill="#1E4635" opacity="0.18"/>' +
        '<path d="M44 46h32l-3 40a8 8 0 0 1-8 7H55a8 8 0 0 1-8-7l-3-40z" fill="#5C3A21" opacity="0.28"/>' +
        '<circle cx="64" cy="68" r="10" fill="#1E4635" opacity="0.4"/>' +
      '</svg>'
    );

  // --- Catalog Data ---
  var CATEGORIES = [
    'Americano Series',
    'Coffee',
    'Coffee of The Day',
    'Sembilan Arah 1L',
    'Favorite Choice',
    'Sembilan Arah Deli',
    'Sembilan Arah Junior',
    'Sembilan Arah Signature',
    'Ice Blended',
  ];

  var MENU_ITEMS = [
    // Americano Series
    {
      id: 'iced-americano',
      category: 'Americano Series',
      name: 'Iced Americano',
      price: 23000,
      img: IMG.icedAmericano,
      desc: 'Espresso shot yang dicampur dengan segelas air menghadirkan karakter, aroma, dan rasa yang ideal.',
      descEn: 'Signature espresso shot poured over chilled water for a crisp, balanced aroma and clean finish.',
      isHot: false,
    },
    {
      id: 'hot-americano',
      category: 'Americano Series',
      name: 'Hot Americano',
      price: 23000,
      img: IMG.hotAmericano,
      desc: 'Espresso shot yang dicampur dengan segelas air menghadirkan karakter, aroma, dan rasa yang ideal.',
      descEn: 'Hot-brewed espresso shot layered with pure hot water, highlighting roasted caramel notes.',
      isHot: true,
    },
    {
      id: 'iced-manuka-americano',
      category: 'Americano Series',
      name: 'Iced Manuka Americano',
      price: 29000,
      img: IMG.icedManuka,
      desc: 'Americano dengan madu Manuka yang pas untuk jadi energy booster.',
      descEn: 'Chilled Americano infused with floral Manuka honey for a naturally smooth energy boost.',
      isHot: false,
    },
    {
      id: 'hot-manuka-americano',
      category: 'Americano Series',
      name: 'Hot Manuka Americano',
      price: 29000,
      img: IMG.hotManuka,
      desc: 'Americano dengan madu Manuka yang pas untuk jadi energy booster.',
      descEn: 'Warm Americano sweetened delicately with Manuka honey for comforting clarity.',
      isHot: true,
    },

    // Coffee
    {
      id: 'kopi-susu-sembilan',
      category: 'Coffee',
      name: 'Kopi Susu Sembilan Arah',
      price: 26000,
      img: IMG.icedManuka,
      desc: 'Perpaduan house blend espresso, susu segar creamy, dan gula aren organik Nusantara.',
      descEn: 'House blend espresso, velvety fresh milk, and organic Indonesian palm sugar.',
      isHot: false,
    },
    {
      id: 'iced-caffe-latte',
      category: 'Coffee',
      name: 'Iced Caffè Latte',
      price: 28000,
      img: IMG.icedAmericano,
      desc: 'Double shot espresso lembut dengan susu segar dingin tanpa tambahan pemanis.',
      descEn: 'Smooth double espresso balanced with chilled fresh milk and zero added sugar.',
      isHot: false,
    },
    {
      id: 'hot-cappuccino',
      category: 'Coffee',
      name: 'Hot Cappuccino',
      price: 28000,
      img: IMG.hotAmericano,
      desc: 'Espresso kaya rasa berpadu micro-foam susu hangat yang halus dan seimbang.',
      descEn: 'Rich espresso crowned with silky steamed micro-foam.',
      isHot: true,
    },
    {
      id: 'caramel-macchiato',
      category: 'Coffee',
      name: 'Iced Caramel Macchiato',
      price: 33000,
      img: IMG.icedManuka,
      desc: 'Susu vanila dingin dengan espresso dan siraman saus karamel buatan sendiri.',
      descEn: 'Chilled vanilla milk layered with espresso and house-made caramel drizzle.',
      isHot: false,
    },

    // Coffee of The Day
    {
      id: 'v60-gayo-pantang',
      category: 'Coffee of The Day',
      name: 'Manual Brew V60 Aceh Gayo',
      price: 32000,
      img: IMG.hotAmericano,
      desc: 'Seduhan tangan single origin Gayo dengan aroma rempah manis, jeruk, dan body bersih.',
      descEn: 'Hand-poured Aceh Gayo single origin with sweet spice, citrus, and clean body.',
      isHot: true,
    },
    {
      id: 'cold-brew-flores',
      category: 'Coffee of The Day',
      name: 'Cold Brew Flores Manggarai',
      price: 30000,
      img: IMG.icedAmericano,
      desc: 'Ekstraksi dingin 16 jam menghadirkan cita rasa cokelat hitam dan kacang panggang.',
      descEn: '16-hour cold extraction revealing dark chocolate and roasted hazelnut notes.',
      isHot: false,
    },

    // Sembilan Arah 1L
    {
      id: 'liter-kopi-susu',
      category: 'Sembilan Arah 1L',
      name: 'Kopi Susu Sembilan Arah 1L',
      price: 95000,
      img: IMG.icedManuka,
      desc: 'Kemasan botol 1 liter untuk dinikmati bersama keluarga atau rekan kerja (5-6 porsi).',
      descEn: '1-liter bottle crafted for sharing with family or office teams (5-6 servings).',
      isBottle: true,
    },
    {
      id: 'liter-americano',
      category: 'Sembilan Arah 1L',
      name: 'Black Americano 1L',
      price: 78000,
      img: IMG.icedAmericano,
      desc: 'House blend espresso dan air mineral dalam botol 1 liter yang segar hingga 3 hari.',
      descEn: 'House blend black Americano in a 1-liter bottle, fresh for up to 3 days chilled.',
      isBottle: true,
    },

    // Favorite Choice
    {
      id: 'sea-salt-latte',
      category: 'Favorite Choice',
      name: 'Iced Sea Salt Latte',
      price: 34000,
      img: IMG.icedManuka,
      desc: 'Favorit pelanggan: espresso dengan krim keju sea salt gurih dan manis yang pas.',
      descEn: 'Customer favorite: espresso topped with savory-sweet sea salt cream.',
      isHot: false,
    },
    {
      id: 'pandan-aren-latte',
      category: 'Favorite Choice',
      name: 'Pandan Aren Latte',
      price: 31000,
      img: IMG.icedAmericano,
      desc: 'Aroma pandan wangi alami bertemu gula aren dan espresso pilihan.',
      descEn: 'Fragrant natural pandan infusion paired with palm sugar and specialty espresso.',
      isHot: false,
    },

    // Sembilan Arah Deli
    {
      id: 'butter-croissant',
      category: 'Sembilan Arah Deli',
      name: 'French Butter Croissant',
      price: 27000,
      img: IMG.hero,
      desc: 'Croissant berlapis renyah dengan mentega Prancis premium, dipanggang hangat setiap pagi.',
      descEn: 'Flaky laminated croissant crafted with French butter, baked fresh every morning.',
      isFood: true,
    },
    {
      id: 'pain-au-chocolat',
      category: 'Sembilan Arah Deli',
      name: 'Pain au Chocolat',
      price: 30000,
      img: IMG.hero,
      desc: 'Pastry renyah berisi batang cokelat hitam Belgia yang lumer.',
      descEn: 'Crisp butter pastry filled with rich Belgian dark chocolate batons.',
      isFood: true,
    },

    // Sembilan Arah Junior
    {
      id: 'junior-choco-milk',
      category: 'Sembilan Arah Junior',
      name: 'Junior Creamy Chocolate',
      price: 22000,
      img: IMG.hotManuka,
      desc: 'Susu cokelat hangat atau dingin bebas kafein dengan rasa manis lembut untuk si kecil.',
      descEn: 'Caffeine-free creamy chocolate milk with gentle sweetness for little ones.',
      isHot: false,
    },
    {
      id: 'junior-strawberry-milk',
      category: 'Sembilan Arah Junior',
      name: 'Junior Berry Milk',
      price: 24000,
      img: IMG.icedManuka,
      desc: 'Susu segar dengan selai stroberi rumahan yang segar dan alami.',
      descEn: 'Fresh milk swirled with house-made natural strawberry compote.',
      isHot: false,
    },

    // Sembilan Arah Signature
    {
      id: 'signature-compass-tonic',
      category: 'Sembilan Arah Signature',
      name: 'Compass Espresso Tonic',
      price: 35000,
      img: IMG.icedAmericano,
      desc: 'Espresso single origin di atas tonic water dingin dengan irisan jeruk nipis aromatik.',
      descEn: 'Single-origin espresso over sparkling tonic water with aromatic lime zest.',
      isHot: false,
    },
    {
      id: 'signature-klepon-coffee',
      category: 'Sembilan Arah Signature',
      name: 'Klepon Cream Coffee',
      price: 36000,
      img: IMG.icedManuka,
      desc: 'Kreasi khas Sembilan Arah dengan pandan, kelapa panggang, dan gula merah.',
      descEn: 'Sembilan Arah signature combining pandan, toasted coconut, and palm sugar.',
      isHot: false,
    },

    // Ice Blended
    {
      id: 'blended-mocha-chip',
      category: 'Ice Blended',
      name: 'Mocha Chip Frappe',
      price: 36000,
      img: IMG.icedManuka,
      desc: 'Es kopi cokelat yang di-blend halus dengan taburan dark chocolate chips.',
      descEn: 'Smoothly blended mocha espresso topped with crunchy dark chocolate chips.',
      isHot: false,
    },
    {
      id: 'blended-matcha-cream',
      category: 'Ice Blended',
      name: 'Uji Matcha Ice Blended',
      price: 35000,
      img: IMG.icedAmericano,
      desc: 'Matcha Jepang otentik di-blend lembut dengan susu segar tanpa kopi.',
      descEn: 'Authentic Japanese Uji matcha blended with fresh milk, coffee-free.',
      isHot: false,
    },
  ];

  // --- Translations ---
  var I18N = {
    id: {
      navAbout: 'Tentang',
      navMenu: 'Menu',
      navStore: 'Toko',
      navCollab: 'Kolaborasi',
      navNews: 'Berita',
      navContact: 'Kontak',
      downloadApp: 'Download App',
      heroSubtitle: 'Racikan kopi spesialti Nusantara dengan keseimbangan rasa dan kehangatan.',
      servicePrefix: 'TYPE OF SERVICES AVAILABLE:',
      searchPlaceholder: 'Cari menu...',
      sizeLabel: 'Ukuran Gelas',
      sugarLabel: 'Tingkat Gula (Sugar Level)',
      iceLabel: 'Tingkat Es (Ice Level)',
      notesLabel: 'Catatan Tambahan',
      cartTitle: 'Keranjang Pesanan',
      serviceFee: 'Biaya Layanan',
      totalPayment: 'Total Pembayaran',
      confirmOrder: 'Konfirmasi Pesanan',
      askWhatsapp: 'Tanya Admin via WhatsApp',
      addToCart: 'Tambah ke Keranjang',
      itemsAvailable: 'menu tersedia',
    },
    en: {
      navAbout: 'About',
      navMenu: 'Menu',
      navStore: 'Stores',
      navCollab: 'Collaborations',
      navNews: 'News',
      navContact: 'Contact',
      downloadApp: 'Download App',
      heroSubtitle: 'Indonesian specialty coffee crafted with balanced flavor and warmth.',
      servicePrefix: 'TYPE OF SERVICES AVAILABLE:',
      searchPlaceholder: 'Search menu...',
      sizeLabel: 'Cup Size',
      sugarLabel: 'Sugar Level',
      iceLabel: 'Ice Level',
      notesLabel: 'Additional Notes',
      cartTitle: 'Order Cart',
      serviceFee: 'Service Fee',
      totalPayment: 'Total Payment',
      confirmOrder: 'Confirm Order',
      askWhatsapp: 'Ask Admin via WhatsApp',
      addToCart: 'Add to Cart',
      itemsAvailable: 'items available',
    },
  };

  // --- App State ---
  var state = {
    lang: 'id',
    service: 'Pick-up',
    category: 'Americano Series',
    searchQuery: '',
    cart: [
      {
        uid: 'init-1',
        id: 'iced-manuka-americano',
        name: 'Iced Manuka Americano',
        img: IMG.icedManuka,
        unitPrice: 29000,
        qty: 1,
        options: 'Regular, Less Sugar, Normal Ice',
      },
      {
        uid: 'init-2',
        id: 'hot-americano',
        name: 'Hot Americano',
        img: IMG.hotAmericano,
        unitPrice: 23000,
        qty: 1,
        options: 'Regular, No Sugar',
      },
    ],
    activeModalProduct: null,
    modalOptions: {
      size: 'Regular',
      sizeExtra: 0,
      sugar: 'Normal Sugar',
      ice: 'Normal Ice',
      qty: 1,
    },
  };

  // --- Helpers ---
  var prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function isAnyOverlayOpen() {
    return (
      !productModal.classList.contains('hidden') ||
      !cartDrawer.classList.contains('hidden') ||
      !infoModal.classList.contains('hidden')
    );
  }

  function preventBackgroundScroll(e) {
    if (!isAnyOverlayOpen()) return;
    var scrollable = e.target.closest('#product-modal-panel, #cart-items-container');
    if (!scrollable) {
      e.preventDefault();
    }
  }

  window.addEventListener('wheel', preventBackgroundScroll, { passive: false });
  window.addEventListener('touchmove', preventBackgroundScroll, { passive: false });

  function lockBodyScroll() {
    // Scrollbar stays visible/floating so layout never shifts horizontally
  }

  function unlockBodyScroll() {
    // No-op: scrollbar was never removed
  }

  function hasAnime() {
    return typeof window.anime === 'function' && !prefersReducedMotion;
  }

  function formatRupiah(num) {
    return 'Rp ' + Number(num).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }

  function getServiceFee() {
    if (state.cart.length === 0) return 0;
    if (state.service === 'Delivery') return 10000;
    return 0;
  }

  // --- Anime.js Micro-Interactions ---
  function spawnRipple(targetEl, clientX, clientY) {
    if (prefersReducedMotion || !targetEl) return;
    var rect = targetEl.getBoundingClientRect();
    var x = clientX ? clientX - rect.left : rect.width / 2;
    var y = clientY ? clientY - rect.top : rect.height / 2;
    var maxDim = Math.max(rect.width, rect.height) * 2.2;

    var ripple = document.createElement('span');
    var isLight =
      targetEl.classList.contains('bg-primary') ||
      targetEl.classList.contains('bg-whatsapp') ||
      targetEl.classList.contains('click-ripple--light');
    ripple.className = 'click-ripple' + (isLight ? ' click-ripple--light' : '');
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.style.width = maxDim + 'px';
    ripple.style.height = maxDim + 'px';

    targetEl.appendChild(ripple);

    if (hasAnime()) {
      window.anime({
        targets: ripple,
        scale: [0, 1],
        opacity: [0.65, 0],
        duration: 520,
        easing: 'easeOutCubic',
        complete: function () {
          if (ripple.parentNode) ripple.parentNode.removeChild(ripple);
        },
      });
    } else {
      setTimeout(function () {
        if (ripple.parentNode) ripple.parentNode.removeChild(ripple);
      }, 300);
    }
  }

  function animatePop(el, scalePeak) {
    if (!hasAnime() || !el) return;
    window.anime.remove(el);
    window.anime({
      targets: el,
      scale: [0.92, scalePeak || 1.05, 1],
      duration: 340,
      easing: 'easeOutElastic(1, 0.7)',
    });
  }

  function animateCardClick(cardEl, callback) {
    if (!hasAnime() || !cardEl) {
      callback();
      return;
    }
    window.anime({
      targets: cardEl,
      scale: [1, 0.96, 1],
      duration: 220,
      easing: 'easeOutQuad',
      complete: callback,
    });
  }

  function flyToCartAnimation(sourceImgEl) {
    var cartBtn = document.getElementById('cart-open-btn');
    var badgeEl = document.getElementById('cart-badge');
    if (!hasAnime() || !sourceImgEl || !cartBtn) {
      animatePop(badgeEl, 1.35);
      return;
    }

    var srcRect = sourceImgEl.getBoundingClientRect();
    var dstRect = cartBtn.getBoundingClientRect();

    var particle = document.createElement('div');
    particle.className = 'fly-particle w-14 h-14 bg-surface-container';
    particle.style.left = srcRect.left + srcRect.width / 2 - 28 + 'px';
    particle.style.top = srcRect.top + srcRect.height / 2 - 28 + 'px';
    particle.innerHTML =
      '<img src="' + sourceImgEl.src + '" alt="" class="w-full h-full object-cover">';
    document.body.appendChild(particle);

    var deltaX = dstRect.left + dstRect.width / 2 - (srcRect.left + srcRect.width / 2);
    var deltaY = dstRect.top + dstRect.height / 2 - (srcRect.top + srcRect.height / 2);

    window.anime({
      targets: particle,
      translateX: deltaX,
      translateY: deltaY,
      scale: [1, 0.35],
      rotate: [0, 18],
      opacity: [1, 0.25],
      duration: 540,
      easing: 'cubicBezier(0.22, 1, 0.36, 1)',
      complete: function () {
        if (particle.parentNode) particle.parentNode.removeChild(particle);
        window.anime({
          targets: [cartBtn, badgeEl],
          scale: [1, 1.32, 0.92, 1.08, 1],
          duration: 480,
          easing: 'easeOutElastic(1, 0.6)',
        });
      },
    });
  }

  function showToast(message) {
    var container = document.getElementById('toast-container');
    if (!container) return;

    var toast = document.createElement('div');
    toast.className =
      'pointer-events-auto inline-flex items-center gap-gutter-sm rounded-full bg-on-surface text-surface px-gutter-lg py-gutter-sm shadow-lg font-label text-label-md';
    toast.innerHTML =
      '<span class="material-symbols-outlined text-title-md text-primary-container" aria-hidden="true">check_circle</span>' +
      '<span>' +
      message +
      '</span>';
    container.appendChild(toast);

    if (hasAnime()) {
      window.anime({
        targets: toast,
        translateY: [20, 0],
        opacity: [0, 1],
        duration: 280,
        easing: 'easeOutCubic',
      });
    }

    setTimeout(function () {
      if (hasAnime()) {
        window.anime({
          targets: toast,
          translateY: [0, 12],
          opacity: [1, 0],
          duration: 220,
          easing: 'easeInCubic',
          complete: function () {
            if (toast.parentNode) toast.parentNode.removeChild(toast);
          },
        });
      } else if (toast.parentNode) {
        toast.parentNode.removeChild(toast);
      }
    }, 2400);
  }

  // --- Render Categories ---
  function renderCategories() {
    var desktopList = document.getElementById('desktop-category-list');
    var mobileList = document.getElementById('mobile-category-list');
    if (!desktopList || !mobileList) return;

    desktopList.innerHTML = '';
    mobileList.innerHTML = '';

    CATEGORIES.forEach(function (cat) {
      var isActive = cat === state.category;

      // Desktop item
      var li = document.createElement('li');
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.setAttribute('data-category', cat);
      btn.className =
        'category-btn ripple-host w-full text-left py-gutter-sm px-gutter-sm rounded-sm transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ' +
        (isActive
          ? 'font-title text-title-md font-bold text-primary bg-surface-container-low'
          : 'font-body text-body-lg text-on-surface-variant hover:text-primary');
      btn.textContent = cat;
      btn.addEventListener('click', function (e) {
        spawnRipple(btn, e.clientX, e.clientY);
        selectCategory(cat, btn);
      });
      li.appendChild(btn);
      desktopList.appendChild(li);

      // Mobile pill
      var mBtn = document.createElement('button');
      mBtn.type = 'button';
      mBtn.setAttribute('data-category', cat);
      mBtn.className =
        'category-pill ripple-host shrink-0 rounded-full px-gutter-md py-gutter-xs font-label text-label-md border transition-colors duration-state-change ease-state-change ' +
        (isActive
          ? 'bg-primary text-on-primary border-primary'
          : 'bg-surface text-on-surface-variant border-outline hover:border-primary');
      mBtn.textContent = cat;
      mBtn.addEventListener('click', function (e) {
        spawnRipple(mBtn, e.clientX, e.clientY);
        selectCategory(cat, mBtn);
      });
      mobileList.appendChild(mBtn);
    });
  }

  function selectCategory(cat, clickedEl) {
    state.category = cat;
    state.searchQuery = '';
    var searchInput = document.getElementById('menu-search');
    if (searchInput) searchInput.value = '';

    renderCategories();
    animatePop(clickedEl, 1.03);
    renderProducts(true);
  }

  // --- Render Products ---
  function renderProducts(withAnimation) {
    var grid = document.getElementById('product-grid');
    var heading = document.getElementById('section-heading');
    var countEl = document.getElementById('section-count');
    if (!grid) return;

    var query = state.searchQuery.trim().toLowerCase();
    var filtered = MENU_ITEMS.filter(function (item) {
      if (query) {
        return (
          item.name.toLowerCase().indexOf(query) !== -1 ||
          item.desc.toLowerCase().indexOf(query) !== -1 ||
          item.category.toLowerCase().indexOf(query) !== -1
        );
      }
      return item.category === state.category;
    });

    if (heading) {
      heading.textContent = query
        ? (state.lang === 'en' ? 'SEARCH RESULTS' : 'HASIL PENCARIAN')
        : state.category.toUpperCase();
    }
    if (countEl) {
      countEl.textContent =
        filtered.length + ' ' + I18N[state.lang].itemsAvailable;
    }

    grid.innerHTML = '';

    if (filtered.length === 0) {
      grid.innerHTML =
        '<div class="col-span-full py-12 text-center flex flex-col items-center gap-gutter-sm">' +
        '<span class="material-symbols-outlined text-display-lg-mobile text-outline" aria-hidden="true">coffee</span>' +
        '<p class="font-title text-title-md text-on-surface-variant">Menu tidak ditemukan</p>' +
        '</div>';
      return;
    }

    filtered.forEach(function (item) {
      var card = document.createElement('div');
      card.setAttribute('role', 'button');
      card.setAttribute('tabindex', '0');
      card.className =
        'product-card ripple-host group h-full flex items-start gap-gutter-md rounded-md bg-surface p-gutter-sm border border-transparent transition-colors duration-state-change ease-state-change hover:bg-surface-container-low hover:border-outline-variant focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer';

      var descText = state.lang === 'en' ? item.descEn : item.desc;

      card.innerHTML =
        '<div class="w-28 h-28 sm:w-32 sm:h-32 shrink-0 rounded-md bg-surface-container overflow-hidden flex items-center justify-center">' +
        '<img src="' +
        item.img +
        '" alt="' +
        item.name +
        '" loading="lazy" class="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-105">' +
        '</div>' +
        '<div class="flex-1 flex flex-col gap-gutter-xs pt-gutter-xs">' +
        '<header>' +
        '<h3 class="font-title text-title-md text-on-surface group-hover:text-primary transition-colors">' +
        item.name +
        '</h3>' +
        '<p class="font-label text-label-lg text-secondary tabular-nums mt-gutter-xs">' +
        formatRupiah(item.price) +
        '</p>' +
        '</header>' +
        '<p class="font-body text-body-md text-on-surface-variant text-pretty line-clamp-3">' +
        descText +
        '</p>' +
        '</div>';

      var imgEl = card.querySelector('img');
      if (imgEl) {
        imgEl.addEventListener('error', function () {
          imgEl.src = FALLBACK_SVG;
        });
      }

      card.addEventListener('click', function (e) {
        spawnRipple(card, e.clientX, e.clientY);
        animateCardClick(card, function () {
          openProductModal(item);
        });
      });

      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openProductModal(item);
        }
      });

      grid.appendChild(card);
    });

    if (withAnimation && hasAnime()) {
      window.anime({
        targets: '#product-grid .product-card',
        opacity: [0, 1],
        translateY: [18, 0],
        duration: 380,
        delay: window.anime.stagger(55),
        easing: 'easeOutCubic',
      });
    }
  }

  // --- Product Customization Modal ---
  var productModal = document.getElementById('product-modal');
  var productModalBackdrop = document.getElementById('product-modal-backdrop');
  var productModalPanel = document.getElementById('product-modal-panel');

  function openProductModal(item) {
    state.activeModalProduct = item;
    state.modalOptions = {
      size: item.isBottle ? '1 Liter' : 'Regular',
      sizeExtra: 0,
      sugar: 'Normal Sugar',
      ice: item.isHot ? 'Hot' : 'Normal Ice',
      qty: 1,
    };

    var imgEl = document.getElementById('modal-product-img');
    imgEl.src = item.img;
    imgEl.alt = item.name;
    imgEl.onerror = function () {
      imgEl.src = FALLBACK_SVG;
    };

    document.getElementById('modal-product-title').textContent = item.name;
    document.getElementById('modal-product-price').textContent = formatRupiah(item.price);
    document.getElementById('modal-product-desc').textContent =
      state.lang === 'en' ? item.descEn : item.desc;
    document.getElementById('order-notes').value = '';

    // Hide drink-only options for food/bottle
    document.getElementById('fieldset-size').classList.toggle('hidden', !!item.isFood || !!item.isBottle);
    document.getElementById('fieldset-sugar').classList.toggle('hidden', !!item.isFood);
    document.getElementById('fieldset-ice').classList.toggle('hidden', !!item.isFood || !!item.isHot || !!item.isBottle);

    resetOptionPills();
    updateModalTotal();

    productModal.classList.remove('hidden');
    lockBodyScroll();

    if (hasAnime()) {
      window.anime({
        targets: productModalBackdrop,
        opacity: [0, 1],
        duration: 240,
        easing: 'easeOutQuad',
      });
      window.anime({
        targets: productModalPanel,
        opacity: [0, 1],
        scale: [0.92, 1],
        translateY: [24, 0],
        duration: 340,
        easing: 'easeOutBack',
      });
    } else {
      productModalBackdrop.style.opacity = '1';
      productModalPanel.style.opacity = '1';
    }
  }

  function closeProductModal() {
    if (productModal.classList.contains('hidden')) return;
    if (hasAnime()) {
      window.anime({
        targets: productModalBackdrop,
        opacity: [1, 0],
        duration: 180,
        easing: 'easeInQuad',
      });
      window.anime({
        targets: productModalPanel,
        opacity: [1, 0],
        scale: [1, 0.94],
        translateY: [0, 16],
        duration: 180,
        easing: 'easeInQuad',
        complete: function () {
          productModal.classList.add('hidden');
          unlockBodyScroll();
        },
      });
    } else {
      productModal.classList.add('hidden');
      unlockBodyScroll();
    }
  }

  function resetOptionPills() {
    ['size', 'sugar', 'ice'].forEach(function (group) {
      var pills = document.querySelectorAll('.option-pill[data-group="' + group + '"]');
      pills.forEach(function (pill, idx) {
        setPillActive(pill, idx === 0);
      });
    });
  }

  function setPillActive(pill, active) {
    pill.setAttribute('aria-checked', active ? 'true' : 'false');
    if (active) {
      pill.classList.remove('bg-surface', 'text-on-surface', 'border-outline', 'hover:border-primary');
      pill.classList.add('bg-primary', 'text-on-primary', 'border-primary');
    } else {
      pill.classList.remove('bg-primary', 'text-on-primary', 'border-primary');
      pill.classList.add('bg-surface', 'text-on-surface', 'border-outline', 'hover:border-primary');
    }
  }

  function updateModalTotal() {
    var item = state.activeModalProduct;
    if (!item) return;
    var total = (item.price + state.modalOptions.sizeExtra) * state.modalOptions.qty;
    var qtyEl = document.getElementById('modal-qty-value');
    var labelEl = document.getElementById('add-to-cart-label');
    if (qtyEl) qtyEl.textContent = String(state.modalOptions.qty);
    if (labelEl) {
      labelEl.textContent = I18N[state.lang].addToCart + ' \u2022 ' + formatRupiah(total);
    }
  }

  // --- Cart Logic & Drawer ---
  var cartDrawer = document.getElementById('cart-drawer');
  var cartDrawerBackdrop = document.getElementById('cart-drawer-backdrop');
  var cartDrawerPanel = document.getElementById('cart-drawer-panel');

  function updateCartBadge() {
    var totalItems = state.cart.reduce(function (sum, item) {
      return sum + item.qty;
    }, 0);
    var badge = document.getElementById('cart-badge');
    var cartBtn = document.getElementById('cart-open-btn');
    if (badge) {
      badge.textContent = String(totalItems);
      badge.classList.toggle('hidden', totalItems === 0);
    }
    if (cartBtn) {
      cartBtn.setAttribute('aria-label', 'Tas belanja, ' + totalItems + ' item');
    }
  }

  function renderCart() {
    var container = document.getElementById('cart-items-container');
    var subtotalLabel = document.getElementById('subtotal-label');
    var subtotalValue = document.getElementById('subtotal-value');
    var feeValue = document.getElementById('service-fee-value');
    var totalValue = document.getElementById('total-value');
    var confirmBtn = document.getElementById('confirm-order-btn');
    var serviceLabel = document.getElementById('cart-service-label');

    if (serviceLabel) {
      serviceLabel.textContent = 'Layanan: ' + state.service + ' \u2022 Outlet Yogyakarta';
    }

    var totalQty = 0;
    var subtotal = 0;
    state.cart.forEach(function (item) {
      totalQty += item.qty;
      subtotal += item.unitPrice * item.qty;
    });

    var fee = getServiceFee();
    var grandTotal = subtotal + fee;

    if (subtotalLabel) subtotalLabel.textContent = 'Subtotal (' + totalQty + ' item)';
    if (subtotalValue) subtotalValue.textContent = formatRupiah(subtotal);
    if (feeValue) feeValue.textContent = formatRupiah(fee);
    if (totalValue) totalValue.textContent = formatRupiah(grandTotal);
    if (confirmBtn) confirmBtn.disabled = state.cart.length === 0;

    updateCartBadge();

    if (!container) return;
    container.innerHTML = '';

    if (state.cart.length === 0) {
      container.innerHTML =
        '<div class="flex-1 flex flex-col items-center justify-center text-center py-12 gap-gutter-md">' +
        '<div class="w-16 h-16 rounded-full bg-surface-container flex items-center justify-center text-primary">' +
        '<span class="material-symbols-outlined text-headline-lg" aria-hidden="true">shopping_bag</span>' +
        '</div>' +
        '<p class="font-title text-title-md text-on-surface">Keranjang masih kosong</p>' +
        '<p class="font-body text-body-md text-on-surface-variant max-w-xs">Pilih kopi atau pastri favoritmu dari menu untuk mulai memesan.</p>' +
        '</div>';
      return;
    }

    state.cart.forEach(function (item) {
      var article = document.createElement('article');
      article.className = 'cart-row py-gutter-md flex items-start gap-gutter-md';

      article.innerHTML =
        '<div class="w-20 h-20 shrink-0 rounded-md bg-surface-container overflow-hidden flex items-center justify-center">' +
        '<img src="' +
        item.img +
        '" alt="' +
        item.name +
        '" class="w-full h-full object-cover">' +
        '</div>' +
        '<div class="flex-1 min-w-0 flex flex-col gap-gutter-xs">' +
        '<div class="flex items-start justify-between gap-gutter-xs">' +
        '<h3 class="font-title text-title-md text-on-surface truncate">' +
        item.name +
        '</h3>' +
        '<button type="button" aria-label="Hapus ' +
        item.name +
        '" class="remove-item-btn text-on-surface-variant hover:text-error transition-colors p-0.5 rounded-sm">' +
        '<span class="material-symbols-outlined text-title-md" aria-hidden="true">delete</span>' +
        '</button>' +
        '</div>' +
        (item.options
          ? '<div class="flex flex-wrap gap-gutter-xs"><span class="inline-block rounded-full bg-surface-summary border border-outline-variant px-gutter-sm py-0.5 font-label text-label-sm text-on-surface-variant">' +
            item.options +
            '</span></div>'
          : '') +
        '<div class="flex items-center justify-between gap-gutter-sm pt-gutter-xs">' +
        '<span class="item-price font-label text-label-lg text-secondary tabular-nums">' +
        formatRupiah(item.unitPrice * item.qty) +
        '</span>' +
        '<div class="inline-flex items-center rounded-full border border-outline bg-surface px-gutter-xs py-0.5 gap-gutter-xs">' +
        '<button type="button" aria-label="Kurangi jumlah" class="cart-minus ripple-host w-6 h-6 rounded-full inline-flex items-center justify-center text-on-surface hover:bg-surface-container">' +
        '<span class="material-symbols-outlined text-label-lg" aria-hidden="true">remove</span>' +
        '</button>' +
        '<span class="cart-qty w-5 text-center font-label text-label-md text-on-surface tabular-nums">' +
        item.qty +
        '</span>' +
        '<button type="button" aria-label="Tambah jumlah" class="cart-plus ripple-host w-6 h-6 rounded-full inline-flex items-center justify-center text-on-surface hover:bg-surface-container">' +
        '<span class="material-symbols-outlined text-label-lg" aria-hidden="true">add</span>' +
        '</button>' +
        '</div>' +
        '</div>' +
        '</div>';

      var img = article.querySelector('img');
      if (img) {
        img.onerror = function () {
          img.src = FALLBACK_SVG;
        };
      }

      article.querySelector('.cart-minus').addEventListener('click', function (e) {
        spawnRipple(e.currentTarget, e.clientX, e.clientY);
        if (item.qty > 1) {
          item.qty -= 1;
          renderCart();
        } else {
          removeCartItem(item.uid, article);
        }
      });

      article.querySelector('.cart-plus').addEventListener('click', function (e) {
        spawnRipple(e.currentTarget, e.clientX, e.clientY);
        item.qty += 1;
        renderCart();
      });

      article.querySelector('.remove-item-btn').addEventListener('click', function () {
        removeCartItem(item.uid, article);
      });

      container.appendChild(article);
    });
  }

  function removeCartItem(uid, rowEl) {
    if (hasAnime() && rowEl) {
      window.anime({
        targets: rowEl,
        translateX: [0, 36],
        opacity: [1, 0],
        duration: 200,
        easing: 'easeInQuad',
        complete: function () {
          state.cart = state.cart.filter(function (c) {
            return c.uid !== uid;
          });
          renderCart();
        },
      });
    } else {
      state.cart = state.cart.filter(function (c) {
        return c.uid !== uid;
      });
      renderCart();
    }
  }

  function openCartDrawer() {
    renderCart();
    cartDrawer.classList.remove('hidden');
    lockBodyScroll();

    if (hasAnime()) {
      window.anime({
        targets: cartDrawerBackdrop,
        opacity: [0, 1],
        duration: 240,
        easing: 'easeOutQuad',
      });
      window.anime({
        targets: cartDrawerPanel,
        translateX: ['100%', '0%'],
        duration: 320,
        easing: 'cubicBezier(0.2, 0, 0, 1)',
      });
      window.anime({
        targets: '#cart-items-container .cart-row',
        opacity: [0, 1],
        translateX: [24, 0],
        delay: window.anime.stagger(55, { start: 120 }),
        duration: 280,
        easing: 'easeOutCubic',
      });
    } else {
      cartDrawerBackdrop.style.opacity = '1';
      cartDrawerPanel.style.transform = 'translateX(0)';
    }
  }

  function closeCartDrawer() {
    if (cartDrawer.classList.contains('hidden')) return;
    if (hasAnime()) {
      window.anime({
        targets: cartDrawerBackdrop,
        opacity: [1, 0],
        duration: 200,
        easing: 'easeInQuad',
      });
      window.anime({
        targets: cartDrawerPanel,
        translateX: ['0%', '100%'],
        duration: 220,
        easing: 'easeInQuad',
        complete: function () {
          cartDrawer.classList.add('hidden');
          unlockBodyScroll();
        },
      });
    } else {
      cartDrawer.classList.add('hidden');
      unlockBodyScroll();
    }
  }

  // --- Info Modal (Order Confirmed / Download App) ---
  var infoModal = document.getElementById('info-modal');
  var infoBackdrop = document.getElementById('info-modal-backdrop');
  var infoPanel = document.getElementById('info-modal-panel');

  function openInfoModal(opts) {
    document.getElementById('info-modal-title').textContent = opts.title;
    document.getElementById('info-modal-body').textContent = opts.body;
    var codeEl = document.getElementById('info-modal-code');
    if (opts.code) {
      codeEl.textContent = opts.code;
      codeEl.classList.remove('hidden');
    } else {
      codeEl.classList.add('hidden');
    }
    var iconWrap = document.getElementById('info-modal-icon');
    iconWrap.innerHTML =
      '<span class="material-symbols-outlined text-headline-lg" aria-hidden="true">' +
      (opts.icon || 'check_circle') +
      '</span>';

    infoModal.classList.remove('hidden');
    lockBodyScroll();

    if (hasAnime()) {
      window.anime({
        targets: infoBackdrop,
        opacity: [0, 1],
        duration: 220,
        easing: 'easeOutQuad',
      });
      window.anime({
        targets: infoPanel,
        opacity: [0, 1],
        scale: [0.88, 1],
        duration: 320,
        easing: 'easeOutBack',
      });
    } else {
      infoBackdrop.style.opacity = '1';
      infoPanel.style.opacity = '1';
    }
  }

  function closeInfoModal() {
    if (infoModal.classList.contains('hidden')) return;
    if (hasAnime()) {
      window.anime({
        targets: infoBackdrop,
        opacity: [1, 0],
        duration: 160,
        easing: 'easeInQuad',
      });
      window.anime({
        targets: infoPanel,
        opacity: [1, 0],
        scale: [1, 0.92],
        duration: 160,
        easing: 'easeInQuad',
        complete: function () {
          infoModal.classList.add('hidden');
          unlockBodyScroll();
        },
      });
    } else {
      infoModal.classList.add('hidden');
      unlockBodyScroll();
    }
  }

  // --- Language & Service Switchers ---
  function applyLanguage(lang) {
    state.lang = lang;
    var dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });
    var heroSub = document.getElementById('hero-subtitle');
    if (heroSub) heroSub.textContent = dict.heroSubtitle;
    var searchInput = document.getElementById('menu-search');
    if (searchInput) searchInput.placeholder = dict.searchPlaceholder;

    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      var isCurrent = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('text-primary', isCurrent);
      btn.classList.toggle('font-bold', isCurrent);
      btn.classList.toggle('text-on-surface-variant', !isCurrent);
    });

    renderProducts(false);
    updateModalTotal();
  }

  function setActiveService(serviceName) {
    state.service = serviceName;
    document.querySelectorAll('.service-tab').forEach(function (tab) {
      var isSelected = tab.getAttribute('data-service-tab') === serviceName;
      tab.setAttribute('aria-selected', isSelected ? 'true' : 'false');
      tab.setAttribute('tabindex', isSelected ? '0' : '-1');
      if (isSelected) {
        tab.classList.remove('bg-surface', 'text-on-surface', 'hover:bg-surface-container');
        tab.classList.add('bg-primary', 'text-on-primary');
        animatePop(tab, 1.06);
      } else {
        tab.classList.remove('bg-primary', 'text-on-primary');
        tab.classList.add('bg-surface', 'text-on-surface', 'hover:bg-surface-container');
      }
    });
    renderCart();
  }

  // --- Event Listeners ---
  function initEvents() {
    // Service tabs
    document.querySelectorAll('.service-tab').forEach(function (tab) {
      tab.addEventListener('click', function (e) {
        spawnRipple(tab, e.clientX, e.clientY);
        var srv = tab.getAttribute('data-service-tab');
        setActiveService(srv);
        showToast('Layanan: ' + srv);
      });
    });

    // Language switcher
    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var lang = btn.getAttribute('data-lang');
        applyLanguage(lang);
        animatePop(btn, 1.1);
      });
    });

    // Search
    var searchInput = document.getElementById('menu-search');
    if (searchInput) {
      searchInput.addEventListener('input', function (e) {
        state.searchQuery = e.target.value;
        renderProducts(false);
      });
    }

    // Mobile menu
    var mobileMenuBtn = document.getElementById('mobile-menu-btn');
    var mobileNav = document.getElementById('mobile-nav');
    if (mobileMenuBtn && mobileNav) {
      mobileMenuBtn.addEventListener('click', function () {
        var isHidden = mobileNav.classList.toggle('hidden');
        mobileMenuBtn.setAttribute('aria-expanded', String(!isHidden));
        animatePop(mobileMenuBtn, 1.1);
      });
    }

    // Nav links click highlight
    document.querySelectorAll('.nav-link').forEach(function (link) {
      link.addEventListener('click', function (e) {
        e.preventDefault();
        var target = link.getAttribute('data-nav-link');
        if (target !== 'menu') {
          showToast('Menuju bagian ' + link.textContent.trim());
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        if (mobileNav && !mobileNav.classList.contains('hidden')) {
          mobileNav.classList.add('hidden');
        }
      });
    });

    // Modal option pills
    document.querySelectorAll('.option-pill').forEach(function (pill) {
      pill.addEventListener('click', function (e) {
        spawnRipple(pill, e.clientX, e.clientY);
        animatePop(pill, 1.06);
        var group = pill.getAttribute('data-group');
        document.querySelectorAll('.option-pill[data-group="' + group + '"]').forEach(function (item) {
          setPillActive(item, false);
        });
        setPillActive(pill, true);

        var val = pill.getAttribute('data-value');
        if (group === 'size') {
          state.modalOptions.size = val;
          state.modalOptions.sizeExtra = parseInt(pill.getAttribute('data-extra') || '0', 10);
        } else if (group === 'sugar') {
          state.modalOptions.sugar = val;
        } else if (group === 'ice') {
          state.modalOptions.ice = val;
        }
        updateModalTotal();
      });
    });

    // Modal qty steppers
    document.getElementById('modal-qty-minus').addEventListener('click', function (e) {
      spawnRipple(e.currentTarget, e.clientX, e.clientY);
      animatePop(e.currentTarget, 0.9);
      if (state.modalOptions.qty > 1) {
        state.modalOptions.qty -= 1;
        updateModalTotal();
        animatePop(document.getElementById('modal-qty-value'), 1.25);
      }
    });

    document.getElementById('modal-qty-plus').addEventListener('click', function (e) {
      spawnRipple(e.currentTarget, e.clientX, e.clientY);
      animatePop(e.currentTarget, 1.12);
      state.modalOptions.qty += 1;
      updateModalTotal();
      animatePop(document.getElementById('modal-qty-value'), 1.25);
    });

    // Add to Cart
    document.getElementById('add-to-cart-btn').addEventListener('click', function (e) {
      spawnRipple(e.currentTarget, e.clientX, e.clientY);
      var item = state.activeModalProduct;
      if (!item) return;

      var unitPrice = item.price + state.modalOptions.sizeExtra;
      var notes = document.getElementById('order-notes').value.trim();
      var optParts = [];
      if (!item.isFood && !item.isBottle) optParts.push(state.modalOptions.size);
      if (!item.isFood) optParts.push(state.modalOptions.sugar);
      if (!item.isFood && !item.isHot && !item.isBottle) optParts.push(state.modalOptions.ice);
      if (notes) optParts.push('Catatan: ' + notes);

      state.cart.push({
        uid: item.id + '-' + Date.now(),
        id: item.id,
        name: item.name,
        img: item.img,
        unitPrice: unitPrice,
        qty: state.modalOptions.qty,
        options: optParts.join(', '),
      });

      var modalImg = document.getElementById('modal-product-img');
      flyToCartAnimation(modalImg);
      updateCartBadge();
      closeProductModal();
      showToast(item.name + ' ditambahkan ke keranjang!');
    });

    // Close product modal
    document.getElementById('close-modal-btn').addEventListener('click', closeProductModal);
    productModalBackdrop.addEventListener('click', closeProductModal);

    // Cart open / close
    document.getElementById('cart-open-btn').addEventListener('click', function (e) {
      spawnRipple(e.currentTarget, e.clientX, e.clientY);
      animatePop(e.currentTarget, 1.1);
      openCartDrawer();
    });
    document.getElementById('close-cart-btn').addEventListener('click', closeCartDrawer);
    cartDrawerBackdrop.addEventListener('click', closeCartDrawer);

    // Change service from inside cart
    document.getElementById('change-service-btn').addEventListener('click', function () {
      var services = ['Pick-up', 'Delivery', 'Coffee Catering'];
      var next = services[(services.indexOf(state.service) + 1) % services.length];
      setActiveService(next);
      showToast('Layanan diubah ke ' + next);
    });

    // Confirm order + Confetti!
    document.getElementById('confirm-order-btn').addEventListener('click', function (e) {
      spawnRipple(e.currentTarget, e.clientX, e.clientY);
      if (state.cart.length === 0) return;

      var orderCode = '#SA-' + Math.floor(1000 + Math.random() * 9000);
      closeCartDrawer();

      setTimeout(function () {
        if (typeof window.confetti === 'function' && !prefersReducedMotion) {
          window.confetti({
            particleCount: 70,
            spread: 65,
            origin: { y: 0.6 },
            colors: ['#1E4635', '#5C3A21', '#C0ECD5', '#F4EDE4'],
          });
        }
        openInfoModal({
          icon: 'check_circle',
          title: 'Pesanan Dikonfirmasi!',
          body: 'Terima kasih telah memesan di Sembilan Arah Coffee (' + state.service + '). Pesananmu sedang disiapkan barista kami.',
          code: 'KODE PESANAN: ' + orderCode,
        });
        state.cart = [];
        updateCartBadge();
      }, 240);
    });

    // WhatsApp buttons
    function openWhatsAppChat() {
      showToast('Membuka WhatsApp Admin Sembilan Arah...');
    }
    document.getElementById('whatsapp-order-btn').addEventListener('click', openWhatsAppChat);
    document.getElementById('whatsapp-fab').addEventListener('click', function (e) {
      spawnRipple(e.currentTarget, e.clientX, e.clientY);
      animatePop(e.currentTarget, 1.14);
      openWhatsAppChat();
    });

    // Download App buttons
    function showDownloadModal() {
      openInfoModal({
        icon: 'smartphone',
        title: 'Sembilan Arah App',
        body: 'Nikmati promo khusus member, kumpulkan poin kopi, dan pesan lebih cepat lewat aplikasi Sembilan Arah Coffee di iOS & Android.',
      });
    }
    document.getElementById('download-app-btn').addEventListener('click', function (e) {
      spawnRipple(e.currentTarget, e.clientX, e.clientY);
      showDownloadModal();
    });
    document.getElementById('mobile-download-app-btn').addEventListener('click', showDownloadModal);

    // Info modal close
    document.getElementById('close-info-modal-btn').addEventListener('click', closeInfoModal);
    document.getElementById('info-modal-ok-btn').addEventListener('click', function (e) {
      spawnRipple(e.currentTarget, e.clientX, e.clientY);
      closeInfoModal();
    });
    infoBackdrop.addEventListener('click', closeInfoModal);

    // Escape key closes active overlay
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeProductModal();
        closeCartDrawer();
        closeInfoModal();
      }
    });
  }

  // --- Initial Boot Animation ---
  function runEntranceAnimation() {
    if (!hasAnime()) return;
    window.anime({
      targets: '.hero-banner',
      opacity: [0, 1],
      translateY: [16, 0],
      duration: 500,
      easing: 'easeOutCubic',
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    renderCategories();
    renderProducts(true);
    updateCartBadge();
    initEvents();
    runEntranceAnimation();
  });
})();
