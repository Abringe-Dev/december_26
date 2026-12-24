/* ==========================================================================
   MAIN APPLICATION CONTROLLER
   Navigation, State Preservation, Destination Selection & Final Confirmation
   ========================================================================== */

(function () {
  const state = {
    step: 0,
    maxVisitedStep: 0,
    destination: null,
    destinationName: '',
    destinationSuggestion: '',
    outfitChoice: '',
    outfitSuggestion: '',
    excitedConfirmed: false,
    notificationSent: false
  };

  function sendResponseNotification() {
    if (state.notificationSent) return;

    const notifConfig = (window.DATE_CONFIG && window.DATE_CONFIG.responseNotification) || {};
    const formspreeUrl = (notifConfig.formspreeEndpoint || '').trim();
    const web3formsKey = (notifConfig.web3formsAccessKey || '').trim();

    if (!formspreeUrl && !web3formsKey) return;

    state.notificationSent = true;

    const noAttempts =
      typeof window.getRunawayAttempts === 'function' ? window.getRunawayAttempts() : 0;
    const confirmedAt = new Date().toLocaleString();

    const payload = {
      subject: 'She said YES! ♡ — December 26, 2026 Date',
      answer: 'YES! ♡',
      date: 'December 26, 2026',
      destination:
        state.destinationName ||
        (state.destinationSuggestion ? 'Custom suggestion' : 'Not selected'),
      destination_suggestion: state.destinationSuggestion || 'None',
      navy_blue_outfit: state.outfitChoice || 'No answer selected',
      outfit_suggestion: state.outfitSuggestion || 'None',
      no_button_attempts: noAttempts,
      confirmed_at: confirmedAt
    };

    const url = formspreeUrl || 'https://api.web3forms.com/submit';
    const body = formspreeUrl
      ? payload
      : Object.assign({ access_key: web3formsKey, from_name: 'Our Next Date Website' }, payload);

    fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify(body),
      keepalive: true
    }).catch(function () {
      // Fail silently so her romantic confirmation experience is never interrupted
    });
  }

  let toastTimer = null;

  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.hidden = true;
    }, 3600);
  }

  function updateProgressIndicator() {
    const dots = document.querySelectorAll('#progress-dots .progress-dot');
    dots.forEach(function (dot) {
      const dotStep = Number(dot.getAttribute('data-step'));
      dot.classList.toggle('is-active', dotStep === state.step);
      dot.classList.toggle('is-complete', dotStep < state.step);
      if (dotStep === state.step) {
        dot.setAttribute('aria-current', 'step');
      } else {
        dot.removeAttribute('aria-current');
      }
    });
  }

  function goToStep(targetStep) {
    const views = document.querySelectorAll('.page-view');
    state.step = targetStep;
    if (targetStep > state.maxVisitedStep) {
      state.maxVisitedStep = targetStep;
    }

    views.forEach(function (view) {
      const viewStep = Number(view.getAttribute('data-step'));
      const isTarget = viewStep === targetStep;
      view.hidden = !isTarget;
      view.classList.toggle('is-active', isTarget);
    });

    updateProgressIndicator();

    // Update itinerary badge whenever entering step 4
    if (targetStep === 4) {
      const pill = document.getElementById('itinerary-place-pill');
      const displayPlace = state.destinationName || state.destinationSuggestion;
      if (pill && displayPlace) {
        pill.textContent = `Our day at ${displayPlace} ♡`;
      }
    }

    // Smoothly return to top of the new chapter
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function setupImageFallbacks() {
    const imgs = document.querySelectorAll('img[data-fallback-label]');
    imgs.forEach(function (img) {
      img.addEventListener('error', function () {
        const label = img.getAttribute('data-fallback-label') || 'Photo';
        const parent = img.parentElement;
        if (!parent) return;
        const fallback = document.createElement('div');
        fallback.className = 'img-fallback';
        fallback.innerHTML = `<span aria-hidden="true">♡</span><span>${label}</span>`;
        img.replaceWith(fallback);
      });
    });
  }

  function initChristmasWelcome() {
    const continueBtn = document.getElementById('btn-christmas-continue');
    if (continueBtn) {
      continueBtn.addEventListener('click', function () {
        goToStep(1);
      });
    }

    const wishesContinueBtn = document.getElementById('btn-wishes-continue');
    if (wishesContinueBtn) {
      wishesContinueBtn.addEventListener('click', function () {
        goToStep(2);
      });
    }
  }

  function initInvitationFlow() {
    const yesBtn = document.getElementById('btn-yes');
    if (!yesBtn) return;

    yesBtn.addEventListener('click', function () {
      const rect = yesBtn.getBoundingClientRect();
      if (window.Celebration) {
        window.Celebration.burst({
          x: rect.left + rect.width / 2,
          y: rect.top + rect.height / 2,
          count: 58
        });
      }

      yesBtn.disabled = true;
      window.setTimeout(function () {
        yesBtn.disabled = false;
        goToStep(3);
      }, 820);
    });
  }

  function initDestinationSelection() {
    const cards = document.querySelectorAll('.destination-card');
    const continueBtn = document.getElementById('btn-destination-continue');
    const hintEl = document.getElementById('destination-hint');
    const suggestionInput = document.getElementById('destination-suggestion-input');

    if (!cards.length || !continueBtn) return;

    function updateDestinationUI() {
      const hasChoice = Boolean(state.destination || state.destinationSuggestion);
      continueBtn.disabled = !hasChoice;

      if (!hintEl) return;
      if (state.destinationName && state.destinationSuggestion) {
        hintEl.textContent = `Selected: ${state.destinationName} + your note ♡`;
      } else if (state.destinationName) {
        hintEl.textContent = `Selected: ${state.destinationName} ♡ (You can still switch anytime)`;
      } else if (state.destinationSuggestion) {
        hintEl.textContent = `Your suggestion: "${state.destinationSuggestion}" ♡`;
      } else {
        hintEl.textContent = 'Tap a destination above or type your own suggestion below.';
      }
    }

    function selectDestination(card) {
      const destId = card.getAttribute('data-destination');
      const destName = card.getAttribute('data-destination-name');

      state.destination = destId;
      state.destinationName = destName;

      cards.forEach(function (c) {
        const isChosen = c === card;
        c.classList.toggle('is-selected', isChosen);
        c.setAttribute('aria-checked', String(isChosen));
      });

      updateDestinationUI();
    }

    cards.forEach(function (card) {
      card.addEventListener('click', function () {
        selectDestination(card);
      });
    });

    if (suggestionInput) {
      suggestionInput.addEventListener('input', function () {
        state.destinationSuggestion = suggestionInput.value.trim();
        updateDestinationUI();
      });
    }

    continueBtn.addEventListener('click', function () {
      if (suggestionInput) {
        state.destinationSuggestion = suggestionInput.value.trim();
      }
      if (!state.destination && !state.destinationSuggestion) return;
      goToStep(4);
    });
  }

  function initItineraryNavigation() {
    const continueBtn = document.getElementById('btn-itinerary-continue');
    if (!continueBtn) return;

    continueBtn.addEventListener('click', function () {
      goToStep(5);
    });
  }

  function initFinalLetter() {
    const excitedBtn = document.getElementById('btn-excited');
    const actionsWrap = document.getElementById('letter-actions');
    const confirmationEl = document.getElementById('date-confirmation');
    const summaryEl = document.getElementById('confirmation-summary');
    const outfitPills = document.querySelectorAll('.outfit-pill');
    const suggestionInput = document.getElementById('outfit-suggestion-input');

    if (!excitedBtn || !confirmationEl) return;

    outfitPills.forEach(function (pill) {
      pill.addEventListener('click', function () {
        if (state.excitedConfirmed) return;
        state.outfitChoice = pill.getAttribute('data-outfit') || '';
        outfitPills.forEach(function (p) {
          const isChosen = p === pill;
          p.classList.toggle('is-selected', isChosen);
          p.setAttribute('aria-checked', String(isChosen));
        });
      });
    });

    if (suggestionInput) {
      suggestionInput.addEventListener('input', function () {
        state.outfitSuggestion = suggestionInput.value.trim();
      });
    }

    excitedBtn.addEventListener('click', function () {
      if (suggestionInput) {
        state.outfitSuggestion = suggestionInput.value.trim();
        suggestionInput.disabled = true;
      }
      outfitPills.forEach(function (p) {
        p.disabled = true;
      });

      state.excitedConfirmed = true;
      sendResponseNotification();

      if (window.Celebration) {
        const rect = excitedBtn.getBoundingClientRect();
        window.Celebration.burst({
          x: rect.left + rect.width / 2,
          y: rect.top + rect.height / 2,
          count: 64
        });
        window.Celebration.shower();
      }

      if (actionsWrap) actionsWrap.hidden = true;
      const finalPlace = state.destinationName || state.destinationSuggestion;
      if (summaryEl && finalPlace) {
        const matchyLine =
          state.outfitChoice.indexOf('Yes') === 0
            ? ' in our Navy Blue matchy outfits'
            : '';
        summaryEl.textContent = `See you at ${finalPlace}${matchyLine}, baby. I'll be counting down every second until then.`;
      }
      confirmationEl.hidden = false;
    });
  }

  function initBackButtons() {
    const backButtons = document.querySelectorAll('[data-go-step]');
    backButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const target = Number(btn.getAttribute('data-go-step'));
        if (target >= 0 && target <= 5) {
          goToStep(target);
        }
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    setupImageFallbacks();

    if (window.Celebration) window.Celebration.init();
    if (window.initCountdown) window.initCountdown();
    if (window.initGallery) window.initGallery();
    if (window.initRunawayButton) window.initRunawayButton();
    if (window.initMusicPlayer) window.initMusicPlayer(showToast);

    initChristmasWelcome();
    initInvitationFlow();
    initDestinationSelection();
    initItineraryNavigation();
    initFinalLetter();
    initBackButtons();
    updateProgressIndicator();
  });
})();
