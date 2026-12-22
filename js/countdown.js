/* ==========================================================================
   LIVE COUNTDOWN TO DECEMBER 26, 2026
   ========================================================================== */

(function () {
  function pad(num) {
    return String(num).padStart(2, '0');
  }

  function initCountdown() {
    const daysEl = document.getElementById('cd-days');
    const hoursEl = document.getElementById('cd-hours');
    const minutesEl = document.getElementById('cd-minutes');
    const secondsEl = document.getElementById('cd-seconds');
    const digitsWrap = document.getElementById('countdown-digits');

    if (!daysEl || !hoursEl || !minutesEl || !secondsEl || !digitsWrap) return;

    const targetString = (window.DATE_CONFIG && window.DATE_CONFIG.targetDate) || '2026-12-26T00:00:00';
    const targetTime = new Date(targetString).getTime();

    function update() {
      const now = Date.now();
      const diff = targetTime - now;

      if (Number.isNaN(targetTime)) return;

      if (diff <= 0) {
        digitsWrap.innerHTML = '<strong>It\'s date day! ♡</strong>';
        return;
      }

      const totalSeconds = Math.floor(diff / 1000);
      const days = Math.floor(totalSeconds / 86400);
      const hours = Math.floor((totalSeconds % 86400) / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;

      daysEl.textContent = String(days);
      hoursEl.textContent = pad(hours);
      minutesEl.textContent = pad(minutes);
      secondsEl.textContent = pad(seconds);
    }

    update();
    window.setInterval(update, 1000);
  }

  window.initCountdown = initCountdown;
})();
