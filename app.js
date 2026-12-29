(function () {
  'use strict';

  var DATA = window.SEMBILAN_ARAH_DATA;
  if (!DATA) return;

  var ALL_CATEGORY_KEY = DATA.ALL_CATEGORY_KEY || '__ALL__';
  var CATEGORIES = DATA.CATEGORIES;
  var MENU_ITEMS = DATA.MENU_ITEMS;
  var I18N = DATA.I18N;
  var FALLBACK_SVG = DATA.FALLBACK_SVG;
  var formatRupiah = DATA.formatRupiah;

  var prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function hasAnime() {
    return typeof window.anime === 'function' && !prefersReducedMotion;
  }

  function formatSeconds(sec) {
    if (!isFinite(sec) || sec <= 0) return '00:18';
    var mins = Math.floor(sec / 60);
    var rem = Math.round(sec % 60);
    return (mins < 10 ? '0' : '') + mins + ':' + (rem < 10 ? '0' : '') + rem;
  }

  function getInitialCategory() {
    try {
      var params = new URLSearchParams(window.location.search);
      var cat = params.get('category');
      if (cat && CATEGORIES.indexOf(cat) !== -1) return cat;
    } catch (e) {
      // ignore
    }
    return ALL_CATEGORY_KEY;
  }

  function getCoffeeIdFromHash() {
    var h = window.location.hash || '';
    if (h.indexOf('#coffee/') === 0) {
      return decodeURIComponent(h.slice('#coffee/'.length));
    }
    try {
      var params = new URLSearchParams(window.location.search);
      var qid = params.get('id');
      if (qid) return qid;
    } catch (e) {
      // ignore
    }
    return '';
  }

  // --- App State ---
  var state = {
    lang: DATA.getSavedLang(),
    category: getInitialCategory(),
    searchQuery: '',
    activeItem: null,
    videoDurationText: '00:18 • 16:9',
  };

  var menuView = document.getElementById('menu-view');
  var detailView = document.getElementById('detail-view');
  var headerBrandLink = document.getElementById('header-brand-link');
  var headerDetailNav = document.getElementById('header-detail-nav');
  var videoEl = document.getElementById('brewing-video');
  var heroAmbientVideo = document.getElementById('hero-ambient-video');

  // --- Micro-Interactions ---
  function spawnRipple(targetEl, clientX, clientY) {
    if (prefersReducedMotion || !targetEl) return;
    var rect = targetEl.getBoundingClientRect();
    var x = clientX ? clientX - rect.left : rect.width / 2;
    var y = clientY ? clientY - rect.top : rect.height / 2;
    var maxDim = Math.max(rect.width, rect.height) * 2.2;

    var ripple = document.createElement('span');
    var isLight = targetEl.classList.contains('bg-primary');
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
        duration: 460,
        easing: 'easeOutCubic',
        complete: function () {
          if (ripple.parentNode) ripple.parentNode.removeChild(ripple);
        },
      });
    } else {
      setTimeout(function () {
        if (ripple.parentNode) ripple.parentNode.removeChild(ripple);
      }, 260);
    }
  }

  function animatePop(el, scalePeak) {
    if (!hasAnime() || !el) return;
    window.anime.remove(el);
    window.anime({
      targets: el,
      scale: [0.94, scalePeak || 1.04, 1],
      duration: 320,
      easing: 'easeOutElastic(1, 0.7)',
    });
  }

  // --- Animated OUR MENU Hero Banner ---
  function runHeroBannerAnimation() {
    var titleEl = document.getElementById('hero-title');
    if (!titleEl) return;

    var rawText = I18N[state.lang].heroTitle || 'OUR MENU';

    if (prefersReducedMotion) {
      titleEl.textContent = rawText;
      return;
    }

    // Wrap each character in an animated span for smooth editorial stagger
    titleEl.innerHTML = rawText
      .split('')
      .map(function (ch) {
        if (ch === ' ') return '<span class="hero-char inline-block">&nbsp;</span>';
        return '<span class="hero-char inline-block">' + ch + '</span>';
      })
      .join('');

    if (hasAnime()) {
      window.anime.remove('.hero-banner, .hero-char, .hero-stagger, .hero-accent-line, .hero-float-card');

      window.anime
        .timeline({ easing: 'easeOutExpo' })
        .add({
          targets: '.hero-banner',
          opacity: [0, 1],
          scale: [0.985, 1],
          duration: 520,
        })
        .add(
          {
            targets: '.hero-accent-line',
            scaleX: [0, 1],
            transformOrigin: ['0% 50%', '0% 50%'],
            duration: 520,
          },
          '-=340'
        )
        .add(
          {
            targets: '.hero-char',
            opacity: [0, 1],
            translateY: [26, 0],
            scale: [0.88, 1],
            duration: 640,
            delay: window.anime.stagger(44),
          },
          '-=420'
        )
        .add(
          {
            targets: '.hero-stagger',
            opacity: [0, 1],
            translateY: [14, 0],
            duration: 540,
            delay: window.anime.stagger(85),
          },
          '-=460'
        )
        .add(
          {
            targets: '.hero-float-card',
            opacity: [0, 1],
            translateX: [24, 0],
            duration: 620,
          },
          '-=440'
        );
    }
  }

  function initHeroInteractiveEffects() {
    var banner = document.getElementById('hero-banner');
    if (banner && !prefersReducedMotion) {
      banner.addEventListener('pointermove', function (e) {
        var rect = banner.getBoundingClientRect();
        var x = ((e.clientX - rect.left) / rect.width) * 100;
        var y = ((e.clientY - rect.top) / rect.height) * 100;
        banner.style.setProperty('--mx', x.toFixed(1) + '%');
        banner.style.setProperty('--my', y.toFixed(1) + '%');
      });
    }

    var featuredBtn = document.getElementById('hero-featured-btn');
    if (featuredBtn) {
      featuredBtn.addEventListener('click', function () {
        var featuredItem = DATA.getItemById('iced-americano');
        openCoffeeDetail(featuredItem, true, true);
      });
    }
  }

  // --- Render Categories ---
  function renderCategories() {
    var desktopList = document.getElementById('desktop-category-list');
    var mobileList = document.getElementById('mobile-category-list');
    if (!desktopList || !mobileList) return;

    desktopList.innerHTML = '';
    mobileList.innerHTML = '';

    var allLabel = I18N[state.lang].allMenu || 'Semua Menu';
    var categoryEntries = [{ key: ALL_CATEGORY_KEY, label: allLabel }].concat(
      CATEGORIES.map(function (cat) {
        return { key: cat, label: cat };
      })
    );

    categoryEntries.forEach(function (entry) {
      var isActive = entry.key === state.category && !state.searchQuery.trim();

      var li = document.createElement('li');
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.setAttribute('data-category', entry.key);
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      btn.className =
        'category-btn ripple-host w-full text-left py-gutter-sm px-gutter-sm rounded-sm transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ' +
        (isActive
          ? 'font-title text-title-md font-bold text-primary bg-surface-container-low'
          : 'font-body text-body-lg text-on-surface-variant hover:text-primary');
      btn.textContent = entry.label;
      btn.addEventListener('click', function (e) {
        spawnRipple(btn, e.clientX, e.clientY);
        selectCategory(entry.key, btn);
      });
      li.appendChild(btn);
      desktopList.appendChild(li);

      var mBtn = document.createElement('button');
      mBtn.type = 'button';
      mBtn.setAttribute('data-category', entry.key);
      mBtn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      mBtn.className =
        'category-pill ripple-host shrink-0 rounded-full px-gutter-md py-gutter-xs font-label text-label-md border transition-colors duration-state-change ease-state-change ' +
        (isActive
          ? 'bg-primary text-on-primary border-primary'
          : 'bg-surface text-on-surface-variant border-outline hover:border-primary');
      mBtn.textContent = entry.label;
      mBtn.addEventListener('click', function (e) {
        spawnRipple(mBtn, e.clientX, e.clientY);
        selectCategory(entry.key, mBtn);
      });
      mobileList.appendChild(mBtn);
    });
  }

  function selectCategory(catKey, clickedEl) {
    state.category = catKey;
    state.searchQuery = '';
    var searchInput = document.getElementById('menu-search');
    if (searchInput) searchInput.value = '';

    renderCategories();
    animatePop(clickedEl, 1.03);
    renderProducts(true);
  }

  function createProductCard(item, dict) {
    var card = document.createElement('a');
    card.href = '#coffee/' + encodeURIComponent(item.id);
    card.className =
      'product-card ripple-host group h-full flex items-stretch gap-gutter-md rounded-md bg-surface p-gutter-sm border border-outline-variant/60 transition-all duration-state-change ease-state-change hover:bg-surface-container-low hover:border-primary/40 hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary';

    var descText = state.lang === 'en' ? item.descEn : item.desc;
    var servingText = state.lang === 'en' ? item.servingTempEn : item.servingTemp;

    card.innerHTML =
      '<div class="relative w-28 h-28 sm:w-32 sm:h-32 shrink-0 rounded-md bg-surface-container overflow-hidden flex items-center justify-center">' +
      '<img src="' +
      item.img +
      '" alt="' +
      item.name +
      '" loading="lazy" class="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-105">' +
      '<span class="video-thumb-badge absolute bottom-2 right-2 inline-flex items-center justify-center w-8 h-8 rounded-full bg-on-surface/75 text-on-primary backdrop-blur-xs shadow-sm transition-transform duration-200 group-hover:scale-110 group-hover:bg-primary" aria-hidden="true">' +
      '<span class="material-symbols-outlined text-title-md" style="font-variation-settings: \'FILL\' 1;">play_arrow</span>' +
      '</span>' +
      '</div>' +
      '<div class="flex-1 min-w-0 flex flex-col justify-between gap-gutter-xs py-0.5">' +
      '<div>' +
      '<h3 class="font-title text-title-md text-on-surface group-hover:text-primary transition-colors">' +
      item.name +
      '</h3>' +
      '<div class="flex items-center gap-2 mt-0.5">' +
      '<p class="font-label text-label-lg text-secondary tabular-nums">' +
      formatRupiah(item.price) +
      '</p>' +
      '<span class="text-outline" aria-hidden="true">•</span>' +
      '<span class="font-label text-label-sm text-on-surface-variant">' +
      servingText +
      '</span>' +
      '</div>' +
      '<p class="font-body text-body-md text-on-surface-variant text-pretty line-clamp-2 mt-1.5">' +
      descText +
      '</p>' +
      '</div>' +
      '<div class="pt-1 flex items-center gap-1 font-label text-label-md text-primary">' +
      '<span class="material-symbols-outlined text-title-md" aria-hidden="true">smart_display</span>' +
      '<span>' +
      dict.watchProcess +
      '</span>' +
      '<span class="material-symbols-outlined text-title-md transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">arrow_forward</span>' +
      '</div>' +
      '</div>';

    var imgEl = card.querySelector('img');
    if (imgEl) {
      imgEl.addEventListener('error', function () {
        imgEl.src = FALLBACK_SVG;
      });
    }

    card.addEventListener('click', function (e) {
      e.preventDefault();
      spawnRipple(card, e.clientX, e.clientY);
      openCoffeeDetail(item, true, true);
    });

    return card;
  }

  // --- Render Menu Cards (Supports "Semua Menu" grouped scroll + per-category filter) ---
  function renderProducts(withAnimation) {
    var grid = document.getElementById('product-grid');
    var heading = document.getElementById('section-heading');
    var countEl = document.getElementById('section-count');
    if (!grid) return;

    var dict = I18N[state.lang];
    var query = state.searchQuery.trim().toLowerCase();
    var isAllMode = !query && state.category === ALL_CATEGORY_KEY;

    var filtered = MENU_ITEMS.filter(function (item) {
      if (query) {
        return (
          item.name.toLowerCase().indexOf(query) !== -1 ||
          item.desc.toLowerCase().indexOf(query) !== -1 ||
          item.descEn.toLowerCase().indexOf(query) !== -1 ||
          item.category.toLowerCase().indexOf(query) !== -1
        );
      }
      if (isAllMode) return true;
      return item.category === state.category;
    });

    if (heading) {
      if (query) {
        heading.textContent = state.lang === 'en' ? 'SEARCH RESULTS' : 'HASIL PENCARIAN';
      } else if (isAllMode) {
        heading.textContent = (dict.allMenu || 'SEMUA MENU').toUpperCase();
      } else {
        heading.textContent = state.category.toUpperCase();
      }
    }
    if (countEl) {
      countEl.textContent = filtered.length + ' ' + dict.itemsAvailable;
    }

    grid.innerHTML = '';

    if (filtered.length === 0) {
      grid.innerHTML =
        '<div class="col-span-full py-12 text-center flex flex-col items-center gap-gutter-sm">' +
        '<span class="material-symbols-outlined text-display-lg-mobile text-outline" aria-hidden="true">coffee</span>' +
        '<p class="font-title text-title-md text-on-surface-variant">' +
        dict.emptySearch +
        '</p>' +
        '<p class="font-body text-body-md text-on-surface-variant/80">' +
        dict.emptySearchSub +
        '</p>' +
        '</div>';
      return;
    }

    if (isAllMode) {
      CATEGORIES.forEach(function (cat, groupIdx) {
        var catItems = filtered.filter(function (it) {
          return it.category === cat;
        });
        if (catItems.length === 0) return;

        var groupHeader = document.createElement('div');
        groupHeader.className =
          'col-span-full flex items-baseline justify-between gap-gutter-md border-b border-outline-variant/80 pb-2 ' +
          (groupIdx === 0 ? 'pt-0' : 'pt-gutter-lg');
        groupHeader.innerHTML =
          '<h3 class="font-headline text-title-lg text-primary uppercase tracking-wide">' +
          cat +
          '</h3>' +
          '<span class="font-label text-label-md text-on-surface-variant">' +
          catItems.length +
          ' ' +
          dict.itemsAvailable +
          '</span>';
        grid.appendChild(groupHeader);

        catItems.forEach(function (item) {
          grid.appendChild(createProductCard(item, dict));
        });
      });
    } else {
      filtered.forEach(function (item) {
        grid.appendChild(createProductCard(item, dict));
      });
    }

    if (withAnimation && hasAnime()) {
      window.anime({
        targets: '#product-grid .product-card',
        opacity: [0, 1],
        translateY: [14, 0],
        duration: 320,
        delay: window.anime.stagger(30, { start: 0 }),
        easing: 'easeOutCubic',
      });
    }
  }

  // --- View Switching: Open Landscape Coffee Detail & Play Video WITH SOUND ---
  function openCoffeeDetail(item, fromUserGesture, updateHash) {
    state.activeItem = item;

    if (updateHash) {
      var targetHash = '#coffee/' + encodeURIComponent(item.id);
      if (window.location.hash !== targetHash) {
        window.location.hash = targetHash;
      }
    }

    // Pause ambient hero video while viewing detail video
    if (heroAmbientVideo) heroAmbientVideo.pause();

    // Switch Views (keep centered Sembilan Arah Coffee logo always visible)
    if (menuView) menuView.classList.add('hidden');
    if (detailView) detailView.classList.remove('hidden');
    if (headerDetailNav) headerDetailNav.classList.remove('hidden');

    renderDetailContent();
    window.scrollTo({ top: 0, behavior: 'instant' });

    // Load & play tailored landscape video for this specific menu item WITH SOUND
    if (videoEl) {
      var videoObj = item.video || {};
      var targetUrl = videoObj.url || './assets/videos/americano.mp4';
      var targetPoster = videoObj.poster || item.img || '';

      videoEl.pause();
      if (targetPoster) videoEl.poster = targetPoster;
      if (videoEl.getAttribute('src') !== targetUrl) {
        videoEl.setAttribute('src', targetUrl);
        videoEl.load();
      } else {
        videoEl.currentTime = 0;
      }

      videoEl.volume = 0.85;
      videoEl.muted = !fromUserGesture;

      var playPromise = videoEl.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(function () {
          // If browser blocks unmuted autoplay on direct URL load, play muted gracefully
          videoEl.muted = true;
          videoEl.play().catch(function () {});
          updateAudioUI();
        });
      }
      updateAudioUI();
    }

    if (hasAnime()) {
      window.anime({
        targets: '#detail-view .detail-reveal',
        opacity: [0, 1],
        translateY: [14, 0],
        duration: 380,
        delay: window.anime.stagger(65),
        easing: 'easeOutCubic',
      });
    }
  }

  function showMenuView(updateHash) {
    state.activeItem = null;

    if (videoEl) {
      videoEl.pause();
      videoEl.currentTime = 0;
    }

    if (updateHash && window.location.hash) {
      if (window.history && window.history.pushState) {
        window.history.pushState(null, '', window.location.pathname + window.location.search);
      } else {
        window.location.hash = '';
      }
    }

    if (detailView) detailView.classList.add('hidden');
    if (menuView) menuView.classList.remove('hidden');
    if (headerDetailNav) headerDetailNav.classList.add('hidden');
    if (heroAmbientVideo && !prefersReducedMotion) {
      heroAmbientVideo.play().catch(function () {});
    }

    document.title = 'Menu — 9 Arah Coffee';
    renderCategories();
    renderProducts(true);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function updateAudioUI() {
    if (!videoEl) return;
    var isMuted = videoEl.muted || videoEl.volume === 0;
    var dict = I18N[state.lang];
    var icon = document.getElementById('mute-icon');
    var label = document.getElementById('mute-label');
    var statusText = document.getElementById('audio-status-text');
    var statusPill = document.getElementById('audio-status-pill');

    if (icon) icon.textContent = isMuted ? 'volume_off' : 'volume_up';
    if (label) label.textContent = isMuted ? dict.unmuteHint : dict.muteHint;
    if (statusText) {
      statusText.textContent = isMuted
        ? state.lang === 'en'
          ? 'Muted'
          : 'Bisukan'
        : state.lang === 'en'
          ? 'Audio On'
          : 'Suara Aktif';
    }
    if (statusPill) {
      statusPill.classList.toggle('is-muted', isMuted);
    }
  }

  function renderDetailContent() {
    var item = state.activeItem;
    if (!item) return;

    var isEn = state.lang === 'en';
    var dict = I18N[state.lang];

    document.title = item.name + ' — 9 Arah Coffee';

    var bcCat = document.getElementById('breadcrumb-category');
    var bcName = document.getElementById('breadcrumb-name');
    if (bcCat) bcCat.textContent = item.category;
    if (bcName) bcName.textContent = item.name;

    var videoBrewTitle = document.getElementById('video-brew-title');
    if (videoBrewTitle) {
      videoBrewTitle.textContent =
        item.name + ' — ' + (isEn ? item.brewMethodEn : item.brewMethod);
    }

    var imgEl = document.getElementById('detail-img');
    if (imgEl) {
      imgEl.src = item.img;
      imgEl.alt = item.name;
      imgEl.onerror = function () {
        imgEl.src = FALLBACK_SVG;
      };
    }

    var catBadge = document.getElementById('detail-category-badge');
    var tempBadge = document.getElementById('detail-temp-badge');
    var titleEl = document.getElementById('detail-title');
    var priceEl = document.getElementById('detail-price');
    var shortDescEl = document.getElementById('detail-short-desc');
    var longDescEl = document.getElementById('detail-long-desc');

    if (catBadge) catBadge.textContent = item.category;
    if (tempBadge) tempBadge.textContent = isEn ? item.servingTempEn : item.servingTemp;
    if (titleEl) titleEl.textContent = item.name;
    if (priceEl) priceEl.textContent = formatRupiah(item.price);
    if (shortDescEl) shortDescEl.textContent = isEn ? item.descEn : item.desc;
    if (longDescEl) longDescEl.textContent = isEn ? item.longDescEn : item.longDesc;

    // Tasting notes
    var notesWrap = document.getElementById('detail-tasting-notes');
    if (notesWrap) {
      var notes = isEn ? item.tastingNotesEn : item.tastingNotes;
      notesWrap.innerHTML = '';
      notes.forEach(function (note) {
        var chip = document.createElement('span');
        chip.className =
          'inline-flex items-center gap-1 rounded-full bg-surface-container border border-outline-variant px-3 py-1 font-label text-label-md text-on-surface';
        chip.innerHTML =
          '<span class="w-1.5 h-1.5 rounded-full bg-primary" aria-hidden="true"></span>' +
          '<span>' +
          note +
          '</span>';
        notesWrap.appendChild(chip);
      });
    }

    // Specs
    var specMethod = document.getElementById('spec-method');
    var specServing = document.getElementById('spec-serving');
    var specOrigin = document.getElementById('spec-origin');
    var specDuration = document.getElementById('spec-duration');
    if (specMethod) specMethod.textContent = isEn ? item.brewMethodEn : item.brewMethod;
    if (specServing) specServing.textContent = isEn ? item.servingTempEn : item.servingTemp;
    if (specOrigin) specOrigin.textContent = isEn ? item.originEn : item.origin;
    if (specDuration) specDuration.textContent = state.videoDurationText;

    // Brewing Steps
    var stepsList = document.getElementById('brewing-steps-list');
    if (stepsList) {
      var steps = isEn ? item.stepsEn : item.steps;
      stepsList.innerHTML = '';
      steps.forEach(function (step, idx) {
        var li = document.createElement('li');
        li.className =
          'rounded-md bg-surface border border-outline-variant/80 p-gutter-md flex flex-col gap-1.5';
        li.innerHTML =
          '<div class="flex items-center gap-2">' +
          '<span class="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary text-on-primary font-mono text-label-sm">' +
          '0' +
          (idx + 1) +
          '</span>' +
          '<h3 class="font-title text-body-md font-bold text-on-surface">' +
          step.title +
          '</h3>' +
          '</div>' +
          '<p class="font-body text-body-md text-on-surface-variant text-pretty">' +
          step.detail +
          '</p>';
        stepsList.appendChild(li);
      });
    }

    // Related Menu Videos
    renderRelatedMenus(dict);
    updateAudioUI();
  }

  function renderRelatedMenus(dict) {
    var grid = document.getElementById('related-menu-grid');
    if (!grid || !state.activeItem) return;

    var item = state.activeItem;
    var sameCat = MENU_ITEMS.filter(function (m) {
      return m.category === item.category && m.id !== item.id;
    });
    var others = MENU_ITEMS.filter(function (m) {
      return m.category !== item.category && m.id !== item.id;
    });
    var related = sameCat.concat(others).slice(0, 4);

    grid.innerHTML = '';

    related.forEach(function (rel) {
      var card = document.createElement('a');
      card.href = '#coffee/' + encodeURIComponent(rel.id);
      card.className =
        'group flex items-center gap-gutter-md rounded-md border border-outline-variant bg-surface p-3 hover:bg-surface-container-low hover:border-primary/40 transition-all duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary';

      card.innerHTML =
        '<div class="relative w-20 h-20 shrink-0 rounded-md bg-surface-container overflow-hidden">' +
        '<img src="' +
        rel.img +
        '" alt="' +
        rel.name +
        '" loading="lazy" class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105">' +
        '<span class="absolute bottom-1 right-1 inline-flex items-center justify-center w-6 h-6 rounded-full bg-on-surface/75 text-on-primary group-hover:bg-primary transition-colors" aria-hidden="true">' +
        '<span class="material-symbols-outlined text-label-md" style="font-variation-settings: \'FILL\' 1;">play_arrow</span>' +
        '</span>' +
        '</div>' +
        '<div class="min-w-0 flex-1 flex flex-col gap-0.5">' +
        '<span class="font-label text-label-sm text-on-surface-variant truncate">' +
        rel.category +
        '</span>' +
        '<h3 class="font-title text-body-md font-bold text-on-surface group-hover:text-primary transition-colors truncate">' +
        rel.name +
        '</h3>' +
        '<span class="font-label text-label-md text-secondary tabular-nums">' +
        formatRupiah(rel.price) +
        '</span>' +
        '<span class="inline-flex items-center gap-1 font-label text-label-sm text-primary mt-0.5">' +
        dict.watchProcess +
        '</span>' +
        '</div>';

      var img = card.querySelector('img');
      if (img) {
        img.addEventListener('error', function () {
          img.src = FALLBACK_SVG;
        });
      }

      card.addEventListener('click', function (e) {
        e.preventDefault();
        openCoffeeDetail(rel, true, true);
      });

      grid.appendChild(card);
    });
  }

  // --- Language Switcher ---
  function applyLanguage(lang) {
    state.lang = lang;
    DATA.saveLang(lang);
    document.documentElement.lang = lang;

    var dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (key === 'heroTitle') return; // Handled by animated hero renderer
      if (dict[key]) el.textContent = dict[key];
    });

    var searchInput = document.getElementById('menu-search');
    if (searchInput) searchInput.placeholder = dict.searchPlaceholder;

    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      var isCurrent = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('text-primary', isCurrent);
      btn.classList.toggle('font-bold', isCurrent);
      btn.classList.toggle('text-on-surface-variant', !isCurrent);
    });

    if (state.activeItem) {
      renderDetailContent();
    } else {
      renderCategories();
      renderProducts(false);
    }
  }

  // --- Event Listeners ---
  function initEvents() {
    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var lang = btn.getAttribute('data-lang');
        applyLanguage(lang);
        animatePop(btn, 1.08);
      });
    });

    var searchInput = document.getElementById('menu-search');
    if (searchInput) {
      searchInput.addEventListener('input', function (e) {
        state.searchQuery = e.target.value;
        renderCategories();
        renderProducts(false);
      });
    }

    var backBtn = document.getElementById('back-to-menu-btn');
    var allMenuBtn = document.getElementById('all-menu-btn');
    if (headerBrandLink) {
      headerBrandLink.addEventListener('click', function (e) {
        if (state.activeItem) {
          e.preventDefault();
          showMenuView(true);
        }
      });
    }
    if (backBtn) {
      backBtn.addEventListener('click', function (e) {
        spawnRipple(backBtn, e.clientX, e.clientY);
        showMenuView(true);
      });
    }
    if (allMenuBtn) {
      allMenuBtn.addEventListener('click', function () {
        showMenuView(true);
      });
    }

    // Prev / Next Coffee Buttons
    var prevBtn = document.getElementById('prev-menu-btn');
    var nextBtn = document.getElementById('next-menu-btn');
    if (prevBtn) {
      prevBtn.addEventListener('click', function (e) {
        spawnRipple(prevBtn, e.clientX, e.clientY);
        if (!state.activeItem) return;
        var idx = MENU_ITEMS.findIndex(function (m) {
          return m.id === state.activeItem.id;
        });
        var prevItem = MENU_ITEMS[(idx - 1 + MENU_ITEMS.length) % MENU_ITEMS.length];
        openCoffeeDetail(prevItem, true, true);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', function (e) {
        spawnRipple(nextBtn, e.clientX, e.clientY);
        if (!state.activeItem) return;
        var idx = MENU_ITEMS.findIndex(function (m) {
          return m.id === state.activeItem.id;
        });
        var nextItem = MENU_ITEMS[(idx + 1) % MENU_ITEMS.length];
        openCoffeeDetail(nextItem, true, true);
      });
    }

    // Video Controls
    if (videoEl) {
      videoEl.addEventListener('loadedmetadata', function () {
        state.videoDurationText = formatSeconds(videoEl.duration) + ' • 16:9';
        var durEl = document.getElementById('spec-duration');
        if (durEl) durEl.textContent = state.videoDurationText;
      });
      videoEl.addEventListener('volumechange', updateAudioUI);
    }

    var replayBtn = document.getElementById('btn-replay-video');
    if (replayBtn) {
      replayBtn.addEventListener('click', function () {
        if (!videoEl) return;
        videoEl.currentTime = 0;
        videoEl.muted = false;
        videoEl.play().catch(function () {});
        updateAudioUI();
      });
    }

    var muteBtn = document.getElementById('btn-mute-video');
    if (muteBtn) {
      muteBtn.addEventListener('click', function () {
        if (!videoEl) return;
        videoEl.muted = !videoEl.muted;
        if (!videoEl.muted && videoEl.volume === 0) videoEl.volume = 0.85;
        updateAudioUI();
      });
    }

    var fsBtn = document.getElementById('btn-fullscreen-video');
    if (fsBtn) {
      fsBtn.addEventListener('click', function () {
        if (!videoEl) return;
        if (videoEl.requestFullscreen) {
          videoEl.requestFullscreen();
        } else if (videoEl.webkitRequestFullscreen) {
          videoEl.webkitRequestFullscreen();
        } else if (videoEl.webkitEnterFullscreen) {
          videoEl.webkitEnterFullscreen();
        }
      });
    }

    // Support browser Back / Forward buttons cleanly
    window.addEventListener('hashchange', function () {
      var hashId = getCoffeeIdFromHash();
      if (hashId) {
        var found = DATA.getItemById(hashId);
        if (!state.activeItem || state.activeItem.id !== found.id) {
          openCoffeeDetail(found, false, false);
        }
      } else if (state.activeItem) {
        showMenuView(false);
      }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    renderCategories();
    applyLanguage(state.lang);
    initEvents();
    initHeroInteractiveEffects();

    var initialId = getCoffeeIdFromHash();
    if (initialId) {
      openCoffeeDetail(DATA.getItemById(initialId), false, false);
    } else {
      renderProducts(true);
      runHeroBannerAnimation();
    }
  });
})();
