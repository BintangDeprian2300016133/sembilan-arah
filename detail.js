(function () {
  'use strict';

  var DATA = window.SEMBILAN_ARAH_DATA;
  if (!DATA) return;

  var MENU_ITEMS = DATA.MENU_ITEMS;
  var I18N = DATA.I18N;
  var FALLBACK_SVG = DATA.FALLBACK_SVG;
  var formatRupiah = DATA.formatRupiah;

  var prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function hasAnime() {
    return typeof window.anime === 'function' && !prefersReducedMotion;
  }

  function getQueryId() {
    try {
      var params = new URLSearchParams(window.location.search);
      return params.get('id') || '';
    } catch (e) {
      return '';
    }
  }

  var state = {
    lang: DATA.getSavedLang(),
    item: DATA.getItemById(getQueryId()),
    videoDurationText: 'HD 16:9',
  };

  var activeVideoEl = null;

  // --- YouTube URL Helper (if owner replaces MP4 with a YouTube link) ---
  function extractYouTubeId(url) {
    if (!url) return null;
    var match = url.match(
      /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/
    );
    return match ? match[1] : null;
  }

  function formatSeconds(sec) {
    if (!isFinite(sec) || sec <= 0) return 'HD 16:9';
    var mins = Math.floor(sec / 60);
    var rem = Math.round(sec % 60);
    return (
      (mins < 10 ? '0' : '') + mins + ':' + (rem < 10 ? '0' : '') + rem
    );
  }

  // --- Render Landscape Video Player ---
  function renderVideoPlayer() {
    var stage = document.getElementById('video-stage');
    var toolbar = document.getElementById('video-toolbar');
    if (!stage) return;

    var item = state.item;
    var videoObj = item.video || {};
    var videoUrl = videoObj.url || '';
    var posterUrl = videoObj.poster || item.img;
    var ytId = extractYouTubeId(videoUrl);

    stage.innerHTML = '';
    activeVideoEl = null;

    if (ytId) {
      var iframe = document.createElement('iframe');
      iframe.src =
        'https://www.youtube.com/embed/' +
        ytId +
        '?autoplay=1&mute=1&rel=0&modestbranding=1&playsinline=1';
      iframe.title = 'Video proses pembuatan ' + item.name;
      iframe.className = 'w-full h-full border-0';
      iframe.allow =
        'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen';
      iframe.allowFullscreen = true;
      stage.appendChild(iframe);
      if (toolbar) toolbar.classList.add('hidden');
      return;
    }

    if (toolbar) toolbar.classList.remove('hidden');

    var video = document.createElement('video');
    video.id = 'brewing-video';
    video.className = 'w-full h-full object-cover';
    video.controls = true;
    video.autoplay = true;
    video.muted = false;
    video.volume = 0.85;
    video.loop = true;
    video.playsInline = true;
    video.preload = 'auto';
    video.poster = posterUrl;
    video.setAttribute('aria-label', 'Video proses pembuatan ' + item.name);

    var source = document.createElement('source');
    source.src = videoUrl;
    source.type = 'video/mp4';
    video.appendChild(source);

    video.addEventListener('loadedmetadata', function () {
      state.videoDurationText = formatSeconds(video.duration) + ' • 16:9';
      var durEl = document.getElementById('spec-duration');
      if (durEl) durEl.textContent = state.videoDurationText;
    });

    video.addEventListener('volumechange', updateMuteButton);

    video.addEventListener('error', function () {
      stage.innerHTML =
        '<div class="w-full h-full flex flex-col items-center justify-center text-center p-gutter-lg gap-gutter-sm bg-[#1E1B16] text-white/90">' +
        '<img src="' +
        item.img +
        '" alt="' +
        item.name +
        '" class="w-28 h-28 rounded-md object-cover opacity-90 mb-1">' +
        '<p class="font-title text-title-md">Video sedang tidak dapat dimuat</p>' +
        '<p class="font-body text-body-md text-white/70 max-w-md">Pastikan file assets/coffee-making.mp4 tersedia.</p>' +
        '</div>';
    });

    stage.appendChild(video);
    activeVideoEl = video;

    // Try unmuted autoplay first; gracefully fall back to muted if browser requires a click
    var playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(function () {
        video.muted = true;
        video.play().catch(function () {});
        updateMuteButton();
      });
    }

    updateMuteButton();
  }

  function updateMuteButton() {
    var icon = document.getElementById('mute-icon');
    var label = document.getElementById('mute-label');
    if (!icon || !label || !activeVideoEl) return;

    var dict = I18N[state.lang];
    if (activeVideoEl.muted) {
      icon.textContent = 'volume_off';
      label.textContent = dict.unmuteHint;
    } else {
      icon.textContent = 'volume_up';
      label.textContent = dict.muteHint;
    }
  }

  // --- Render Coffee Detail Info, Steps & Related Items ---
  function renderDetail() {
    var item = state.item;
    var isEn = state.lang === 'en';
    var dict = I18N[state.lang];

    document.title = item.name + ' — Sembilan Arah Coffee';

    // Back links preserve the current category
    var backHref = './index.html?category=' + encodeURIComponent(item.category);
    var backLink = document.getElementById('back-to-menu-link');
    var allLink = document.getElementById('all-menu-link');
    if (backLink) backLink.href = backHref;
    if (allLink) allLink.href = backHref;

    // Breadcrumb
    var bcCat = document.getElementById('breadcrumb-category');
    var bcName = document.getElementById('breadcrumb-name');
    if (bcCat) bcCat.textContent = item.category;
    if (bcName) bcName.textContent = item.name;

    // Video header method
    var videoBrewTitle = document.getElementById('video-brew-title');
    if (videoBrewTitle) {
      videoBrewTitle.textContent =
        item.name + ' — ' + (isEn ? item.brewMethodEn : item.brewMethod);
    }

    // Coffee Image & Identity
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

    // Brewing Steps (3-column landscape horizontal strip)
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

    // Prev / Next Menu Links
    var currentIdx = MENU_ITEMS.findIndex(function (m) {
      return m.id === item.id;
    });
    var prevItem = MENU_ITEMS[(currentIdx - 1 + MENU_ITEMS.length) % MENU_ITEMS.length];
    var nextItem = MENU_ITEMS[(currentIdx + 1) % MENU_ITEMS.length];

    var prevLink = document.getElementById('prev-menu-link');
    var nextLink = document.getElementById('next-menu-link');
    if (prevLink) {
      prevLink.href = './detail.html?id=' + encodeURIComponent(prevItem.id);
      prevLink.title = prevItem.name;
    }
    if (nextLink) {
      nextLink.href = './detail.html?id=' + encodeURIComponent(nextItem.id);
      nextLink.title = nextItem.name;
    }

    // Related Menu Videos (same category first, then others, total 4)
    renderRelatedMenus(dict);
    updateMuteButton();
  }

  function renderRelatedMenus(dict) {
    var grid = document.getElementById('related-menu-grid');
    if (!grid) return;

    var item = state.item;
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
      card.href = './detail.html?id=' + encodeURIComponent(rel.id);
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
      if (dict[key]) el.textContent = dict[key];
    });

    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      var isCurrent = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('text-primary', isCurrent);
      btn.classList.toggle('font-bold', isCurrent);
      btn.classList.toggle('text-on-surface-variant', !isCurrent);
    });

    renderDetail();
  }

  // --- Controls & Keyboard Navigation ---
  function initEvents() {
    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyLanguage(btn.getAttribute('data-lang'));
      });
    });

    var replayBtn = document.getElementById('btn-replay-video');
    if (replayBtn) {
      replayBtn.addEventListener('click', function () {
        if (!activeVideoEl) return;
        activeVideoEl.currentTime = 0;
        activeVideoEl.play().catch(function () {});
      });
    }

    var muteBtn = document.getElementById('btn-mute-video');
    if (muteBtn) {
      muteBtn.addEventListener('click', function () {
        if (!activeVideoEl) return;
        activeVideoEl.muted = !activeVideoEl.muted;
        updateMuteButton();
      });
    }

    var fsBtn = document.getElementById('btn-fullscreen-video');
    if (fsBtn) {
      fsBtn.addEventListener('click', function () {
        var target = activeVideoEl || document.getElementById('video-stage');
        if (!target) return;
        if (target.requestFullscreen) {
          target.requestFullscreen();
        } else if (target.webkitRequestFullscreen) {
          target.webkitRequestFullscreen();
        } else if (target.webkitEnterFullscreen) {
          target.webkitEnterFullscreen();
        }
      });
    }
  }

  function runEntranceAnimation() {
    if (!hasAnime()) return;
    window.anime({
      targets: '.detail-reveal',
      opacity: [0, 1],
      translateY: [14, 0],
      duration: 420,
      delay: window.anime.stagger(70),
      easing: 'easeOutCubic',
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    renderVideoPlayer();
    applyLanguage(state.lang);
    initEvents();
    runEntranceAnimation();
  });
})();
