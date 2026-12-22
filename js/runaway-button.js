/* ==========================================================================
   PLAYFUL RUNAWAY "No :(" BUTTON (Desktop Hover + Mobile Tap Safe)
   Keeps "YES! ♡" fixed and ensures "No :(" never leaves stage/viewport or
   overlaps the YES button.
   ========================================================================== */

(function () {
  function initRunawayButton() {
    const stage = document.getElementById('invitation-stage');
    const yesBtn = document.getElementById('btn-yes');
    const noBtn = document.getElementById('btn-no');
    const whisperEl = document.getElementById('runaway-whisper');

    if (!stage || !yesBtn || !noBtn) return;

    const whispers = (window.DATE_CONFIG && window.DATE_CONFIG.runawayWhispers) || [
      'Nice try, baby ♡'
    ];

    let attemptCount = 0;
    let lastMoveTime = 0;
    let isRunawayActive = false;

    window.getRunawayAttempts = function () {
      return attemptCount;
    };

    function boxesOverlap(a, b, margin) {
      return !(
        a.right + margin < b.left ||
        a.left - margin > b.right ||
        a.bottom + margin < b.top ||
        a.top - margin > b.bottom
      );
    }

    function moveNoButton(event) {
      if (event) {
        if (event.type === 'touchstart' || event.type === 'click') {
          event.preventDefault();
        }
      }

      const now = Date.now();
      if (now - lastMoveTime < 120) return;
      lastMoveTime = now;

      const stageRect = stage.getBoundingClientRect();
      const yesRect = yesBtn.getBoundingClientRect();
      const noRect = noBtn.getBoundingClientRect();

      const padding = 12;
      const btnW = noBtn.offsetWidth || noRect.width || 112;
      const btnH = noBtn.offsetHeight || noRect.height || 48;

      const maxLeft = Math.max(padding, stage.clientWidth - btnW - padding);
      const maxTop = Math.max(padding, stage.clientHeight - btnH - padding);

      // Anchor starting coordinates before switching to absolute positioning
      if (!isRunawayActive) {
        const startLeft = noRect.left - stageRect.left;
        const startTop = noRect.top - stageRect.top;
        noBtn.classList.add('is-runaway');
        noBtn.style.left = `${Math.max(padding, Math.min(maxLeft, startLeft))}px`;
        noBtn.style.top = `${Math.max(padding, Math.min(maxTop, startTop))}px`;
        isRunawayActive = true;
        // Force layout reflow so the first transition animates smoothly
        void noBtn.offsetWidth;
      }

      const currentLeft = parseFloat(noBtn.style.left) || 0;
      const currentTop = parseFloat(noBtn.style.top) || 0;

      // YES button bounds relative to stage
      const yesRel = {
        left: yesRect.left - stageRect.left,
        top: yesRect.top - stageRect.top,
        right: yesRect.right - stageRect.left,
        bottom: yesRect.bottom - stageRect.top
      };

      const safetyMargin = 16;
      let bestCandidate = null;
      let bestScore = -1;

      for (let i = 0; i < 45; i++) {
        const candLeft = padding + Math.random() * Math.max(1, maxLeft - padding);
        const candTop = padding + Math.random() * Math.max(1, maxTop - padding);

        const candBox = {
          left: candLeft,
          top: candTop,
          right: candLeft + btnW,
          bottom: candTop + btnH
        };

        // Never overlap the fixed YES button
        if (boxesOverlap(candBox, yesRel, safetyMargin)) continue;

        // Ensure candidate stays inside visible viewport horizontally
        const viewportLeft = stageRect.left + candLeft;
        const viewportRight = viewportLeft + btnW;
        if (viewportLeft < 8 || viewportRight > window.innerWidth - 8) continue;

        const distFromCurrent = Math.hypot(candLeft - currentLeft, candTop - currentTop);
        if (distFromCurrent > bestScore) {
          bestScore = distFromCurrent;
          bestCandidate = { left: candLeft, top: candTop };
          if (distFromCurrent >= 90) break;
        }
      }

      // Fallback corner if stage is very tight
      if (!bestCandidate) {
        const corners = [
          { left: padding, top: padding },
          { left: maxLeft, top: padding },
          { left: padding, top: maxTop },
          { left: maxLeft, top: maxTop }
        ];
        bestCandidate = corners.reduce((furthest, c) => {
          const d = Math.hypot(c.left - currentLeft, c.top - currentTop);
          return d > furthest.dist ? { ...c, dist: d } : furthest;
        }, { left: padding, top: maxTop, dist: -1 });
      }

      noBtn.style.left = `${Math.round(bestCandidate.left)}px`;
      noBtn.style.top = `${Math.round(bestCandidate.top)}px`;

      attemptCount += 1;
      if (whisperEl) {
        const idx = Math.min(attemptCount - 1, whispers.length - 1);
        whisperEl.textContent = whispers[idx];
      }
    }

    // Desktop hover
    noBtn.addEventListener('pointerenter', function (e) {
      if (e.pointerType !== 'touch') {
        moveNoButton(e);
      }
    });

    // Mobile tap & fallback click
    noBtn.addEventListener('touchstart', moveNoButton, { passive: false });
    noBtn.addEventListener('click', moveNoButton);

    // Keep inside bounds if screen rotates or resizes
    window.addEventListener('resize', function () {
      if (!isRunawayActive) return;
      const padding = 12;
      const maxLeft = Math.max(padding, stage.clientWidth - noBtn.offsetWidth - padding);
      const maxTop = Math.max(padding, stage.clientHeight - noBtn.offsetHeight - padding);
      const currLeft = parseFloat(noBtn.style.left) || padding;
      const currTop = parseFloat(noBtn.style.top) || padding;
      noBtn.style.left = `${Math.max(padding, Math.min(maxLeft, currLeft))}px`;
      noBtn.style.top = `${Math.max(padding, Math.min(maxTop, currTop))}px`;
    });
  }

  window.initRunawayButton = initRunawayButton;
})();
