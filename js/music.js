/* ==========================================================================
   OPTIONAL BACKGROUND MUSIC PLAYER (No Autoplay — User Initiated Only)
   ========================================================================== */

(function () {
  function initMusicPlayer(showToast) {
    const toggleBtn = document.getElementById('music-toggle');
    const toggleText = document.getElementById('music-toggle-text');
    const audio = document.getElementById('bg-audio');

    if (!toggleBtn || !audio) return;

    const configuredSrc = window.DATE_CONFIG && window.DATE_CONFIG.musicSrc;
    const songTitle = (window.DATE_CONFIG && window.DATE_CONFIG.musicTitle) || 'background music';
    if (configuredSrc) {
      const sourceEl = audio.querySelector('source');
      if (sourceEl) {
        sourceEl.src = configuredSrc;
        sourceEl.type = configuredSrc.toLowerCase().endsWith('.mp4') ? 'audio/mp4' : 'audio/mpeg';
      }
      audio.load();
    }

    audio.volume = 0.45;
    let isPlaying = false;

    function updateUI(playing) {
      isPlaying = playing;
      toggleBtn.classList.toggle('is-playing', playing);
      toggleBtn.setAttribute('aria-pressed', String(playing));
      toggleBtn.setAttribute('aria-label', playing ? `Pause ${songTitle}` : `Play ${songTitle}`);
      toggleBtn.setAttribute('title', playing ? `Playing: ${songTitle}` : `Play: ${songTitle}`);
      if (toggleText) {
        toggleText.textContent = playing ? 'Playing' : 'Music';
      }
    }

    toggleBtn.addEventListener('click', function () {
      if (isPlaying) {
        audio.pause();
        updateUI(false);
        return;
      }

      const playPromise = audio.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(function () {
            updateUI(true);
          })
          .catch(function () {
            updateUI(false);
            if (typeof showToast === 'function') {
              showToast('Drop your song into assets/music/background-music.mp3 to play music ♡');
            }
          });
      } else {
        updateUI(true);
      }
    });

    audio.addEventListener('ended', function () {
      if (!audio.loop) updateUI(false);
    });
  }

  window.initMusicPlayer = initMusicPlayer;
})();
