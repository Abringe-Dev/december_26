/* ==========================================================================
   SCRAPBOOK POLAROID GALLERY & ACCESSIBLE LIGHTBOX
   ========================================================================== */

(function () {
  let memories = [];
  let loadedStatus = [];
  let currentIndex = 0;
  let lastTriggerEl = null;

  function createPlaceholderElement(memory, index) {
    const wrap = document.createElement('div');
    wrap.className = 'polaroid__placeholder';
    wrap.innerHTML = `
      <div class="polaroid__placeholder-icon" aria-hidden="true">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
          <circle cx="12" cy="13" r="4"></circle>
        </svg>
      </div>
      <p class="polaroid__placeholder-title">${memory.dateLabel || `Memory 0${index + 1}`}</p>
      <p class="polaroid__placeholder-path">Replace ${memory.src}</p>
    `;
    return wrap;
  }

  function renderGallery() {
    const grid = document.getElementById('memories-gallery');
    if (!grid) return;

    memories = (window.DATE_CONFIG && window.DATE_CONFIG.memories) || [];
    loadedStatus = memories.map(() => true);
    grid.innerHTML = '';

    memories.forEach((memory, index) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'polaroid reveal-item';
      card.style.setProperty('--tilt', `${memory.tilt || 0}deg`);
      card.style.setProperty('--tape-tilt', `${memory.tapeTilt || -2}deg`);
      card.setAttribute('aria-label', `View photo: ${memory.caption}`);

      const frame = document.createElement('div');
      frame.className = 'polaroid__frame';

      const img = document.createElement('img');
      img.className = 'polaroid__img';
      img.src = memory.src;
      img.alt = memory.alt || memory.caption;
      img.loading = index < 2 ? 'eager' : 'lazy';

      // Graceful placeholder if personal photo hasn't been added yet
      img.addEventListener('error', function () {
        loadedStatus[index] = false;
        frame.innerHTML = '';
        frame.appendChild(createPlaceholderElement(memory, index));
      });

      frame.appendChild(img);

      const meta = document.createElement('div');
      meta.className = 'polaroid__meta';

      const caption = document.createElement('p');
      caption.className = 'polaroid__caption';
      caption.textContent = memory.caption;

      const dateTag = document.createElement('span');
      dateTag.className = 'polaroid__date';
      dateTag.textContent = memory.dateLabel || '';

      meta.appendChild(caption);
      if (memory.dateLabel) meta.appendChild(dateTag);

      card.appendChild(frame);
      card.appendChild(meta);

      card.addEventListener('click', function () {
        openLightbox(index, card);
      });

      grid.appendChild(card);
    });

    setupRevealObserver();
  }

  function setupRevealObserver() {
    const items = document.querySelectorAll('.polaroid.reveal-item');
    if (!('IntersectionObserver' in window)) {
      items.forEach((item) => item.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -24px 0px' }
    );

    items.forEach((item, idx) => {
      item.style.transitionDelay = `${Math.min(idx * 70, 280)}ms`;
      observer.observe(item);
    });
  }

  /* ------------------------------------------------------------------------
     LIGHTBOX MODAL
     ------------------------------------------------------------------------ */
  function updateLightboxContent() {
    const mediaEl = document.getElementById('lightbox-media');
    const captionEl = document.getElementById('lightbox-caption');
    const counterEl = document.getElementById('lightbox-counter');
    if (!mediaEl || !captionEl || !counterEl) return;

    const memory = memories[currentIndex];
    if (!memory) return;

    mediaEl.innerHTML = '';

    if (loadedStatus[currentIndex]) {
      const img = document.createElement('img');
      img.src = memory.src;
      img.alt = memory.alt || memory.caption;
      img.addEventListener('error', function () {
        loadedStatus[currentIndex] = false;
        mediaEl.innerHTML = '';
        mediaEl.appendChild(createPlaceholderElement(memory, currentIndex));
      });
      mediaEl.appendChild(img);
    } else {
      mediaEl.appendChild(createPlaceholderElement(memory, currentIndex));
    }

    captionEl.textContent = memory.caption;
    counterEl.textContent = `${currentIndex + 1} / ${memories.length}`;
  }

  function openLightbox(index, triggerEl) {
    const lightbox = document.getElementById('lightbox');
    const closeBtn = document.getElementById('lightbox-close');
    if (!lightbox) return;

    currentIndex = index;
    lastTriggerEl = triggerEl || null;
    updateLightboxContent();

    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';

    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    if (!lightbox || lightbox.hidden) return;

    lightbox.hidden = true;
    document.body.style.overflow = '';

    if (lastTriggerEl) {
      lastTriggerEl.focus();
      lastTriggerEl = null;
    }
  }

  function stepLightbox(delta) {
    if (!memories.length) return;
    currentIndex = (currentIndex + delta + memories.length) % memories.length;
    updateLightboxContent();
  }

  function initLightboxEvents() {
    const lightbox = document.getElementById('lightbox');
    const closeBtn = document.getElementById('lightbox-close');
    const prevBtn = document.getElementById('lightbox-prev');
    const nextBtn = document.getElementById('lightbox-next');

    if (!lightbox) return;

    lightbox.querySelectorAll('[data-lightbox-close]').forEach((el) => {
      el.addEventListener('click', closeLightbox);
    });

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (prevBtn) prevBtn.addEventListener('click', () => stepLightbox(-1));
    if (nextBtn) nextBtn.addEventListener('click', () => stepLightbox(1));

    document.addEventListener('keydown', function (e) {
      if (lightbox.hidden) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') stepLightbox(-1);
      if (e.key === 'ArrowRight') stepLightbox(1);
    });
  }

  /* ------------------------------------------------------------------------
     CHRISTMAS COLLAGE LETTER & 3 GINGHAM-FRAMED TREE PHOTOS
     ------------------------------------------------------------------------ */
  const TREE_SLOTS = [
    { x: 67, y: 36, tilt: 3.5, swayDelay: 0.0, swayDuration: 4.8 },
    { x: 28, y: 54, tilt: -5.5, swayDelay: 0.9, swayDuration: 5.2 },
    { x: 69, y: 69, tilt: 6.0, swayDelay: 1.6, swayDuration: 4.9 }
  ];

  function renderChristmasGreeting() {
    const greeting = window.DATE_CONFIG && window.DATE_CONFIG.christmasGreeting;
    if (greeting) {
      const badgeEl = document.getElementById('christmas-badge');
      const line1El = document.getElementById('christmas-line1');
      const line2El = document.getElementById('christmas-line2');
      const letterEl = document.getElementById('christmas-letter');
      const continueEl = document.getElementById('btn-christmas-continue');

      if (badgeEl && greeting.badge) badgeEl.textContent = greeting.badge;
      if (line1El && greeting.headingLine1) line1El.textContent = greeting.headingLine1;
      if (line2El && greeting.headingLine2) line2El.textContent = greeting.headingLine2;
      if (continueEl && greeting.buttonText) continueEl.textContent = greeting.buttonText;

      if (letterEl && Array.isArray(greeting.letterParagraphs) && greeting.letterParagraphs.length) {
        letterEl.innerHTML = '';
        greeting.letterParagraphs.forEach((text) => {
          const p = document.createElement('p');
          p.textContent = text;
          letterEl.appendChild(p);
        });
      }
    }

    const ornamentContainer = document.getElementById('tree-ornaments');
    if (ornamentContainer && memories.length) {
      ornamentContainer.innerHTML = '';

      const indices =
        greeting && Array.isArray(greeting.treePhotoIndices) && greeting.treePhotoIndices.length
          ? greeting.treePhotoIndices
          : [0, 1, 2];

      indices.slice(0, TREE_SLOTS.length).forEach((memIdx, slotIdx) => {
        const memory = memories[memIdx];
        if (!memory) return;
        const slot = TREE_SLOTS[slotIdx];

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'tree-ornament--gingham';
        btn.style.setProperty('--orn-x', `${slot.x}%`);
        btn.style.setProperty('--orn-y', `${slot.y}%`);
        btn.style.setProperty('--orn-tilt', `${slot.tilt}deg`);
        btn.style.setProperty('--sway-delay', `${slot.swayDelay}s`);
        btn.style.setProperty('--sway-duration', `${slot.swayDuration}s`);
        btn.setAttribute('aria-label', `View tree photo ${slotIdx + 1}: ${memory.caption}`);
        btn.title = memory.caption;

        const frame = document.createElement('span');
        frame.className = 'tree-ornament__frame';

        const img = document.createElement('img');
        img.className = 'tree-ornament__img';
        img.src = memory.src;
        img.alt = memory.alt || memory.caption;
        img.loading = 'eager';

        img.addEventListener('error', function () {
          frame.innerHTML = '<span class="tree-ornament__fallback" aria-hidden="true">♡</span>';
        });

        frame.appendChild(img);
        btn.appendChild(frame);

        btn.addEventListener('click', function () {
          openLightbox(memIdx, btn);
        });

        ornamentContainer.appendChild(btn);
      });
    }
  }

  function renderChristmasWishes() {
    const wishes = window.DATE_CONFIG && window.DATE_CONFIG.christmasWishes;
    if (!wishes) return;

    const headingEl = document.getElementById('wishes-heading');
    const introEl = document.getElementById('wishes-intro');
    const labelEl = document.getElementById('wishes-list-label');
    const listEl = document.getElementById('wishes-list');
    const closingEl = document.getElementById('wishes-closing');
    const continueEl = document.getElementById('btn-wishes-continue');

    if (headingEl && wishes.heading) headingEl.textContent = wishes.heading;
    if (introEl && wishes.intro) introEl.textContent = wishes.intro;
    if (labelEl && wishes.listLabel) labelEl.textContent = wishes.listLabel;
    if (continueEl && wishes.buttonText) continueEl.textContent = wishes.buttonText;

    if (listEl && Array.isArray(wishes.items) && wishes.items.length) {
      listEl.innerHTML = '';
      wishes.items.forEach((item) => {
        const li = document.createElement('li');
        const strong = document.createElement('strong');
        strong.textContent = item.title;
        li.appendChild(strong);
        li.appendChild(document.createTextNode(` — ${item.text}`));
        listEl.appendChild(li);
      });
    }

    if (closingEl) {
      closingEl.innerHTML = '';
      if (Array.isArray(wishes.closingParagraphs) && wishes.closingParagraphs.length) {
        wishes.closingParagraphs.forEach((text, idx) => {
          const p = document.createElement('p');
          if (idx === wishes.closingParagraphs.length - 1) {
            p.className = 'xmas-wishes__signoff';
          }
          p.textContent = text;
          closingEl.appendChild(p);
        });
      } else if (wishes.closingPrefix || wishes.closingHighlight) {
        const p = document.createElement('p');
        if (wishes.closingPrefix) {
          p.appendChild(document.createTextNode(wishes.closingPrefix));
        }
        if (wishes.closingHighlight) {
          const strong = document.createElement('strong');
          strong.textContent = wishes.closingHighlight;
          p.appendChild(strong);
        }
        closingEl.appendChild(p);
      }
    }
  }

  window.openMemoryLightbox = openLightbox;

  window.initGallery = function () {
    renderGallery();
    renderChristmasGreeting();
    renderChristmasWishes();
    initLightboxEvents();
  };
})();
