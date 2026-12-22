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

  window.initGallery = function () {
    renderGallery();
    initLightboxEvents();
  };
})();
