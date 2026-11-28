// Use the physical landscape viewport when available. A quarter-turn keeps the
// whole game, including native dialogs, playable on browsers that refuse locks.
(() => {
  const root = document.documentElement;
  const device = matchMedia('(pointer: coarse), (max-width: 740px), (max-height: 500px) and (max-width: 1100px)');
  const details = document.querySelector('.details');
  const themeControl = document.querySelector('.theme-choice');
  const tools = document.getElementById('gameTools');
  const fullButtons = document.querySelectorAll('[data-game-fullscreen], #full');
  const exitButton = document.getElementById('leaveFull');
  const canFullscreen = document.fullscreenEnabled || document.webkitFullscreenEnabled;
  const fullscreen = () => document.fullscreenElement || document.webkitFullscreenElement;
  let originalPlace;
  let originalThemePlace;
  let attempted = false;
  let locked = false;
  let lockAttempt = 0;
  let lockPending = false;
  let pageActive = true;
  let entering = false;
  let wasFullscreen = Boolean(fullscreen());

  function applyLayout() {
    root.classList.toggle('game-landscape', device.matches);
    if (!details) return;
    if (device.matches && !originalPlace) {
      originalPlace = document.createComment('Exhibition tools');
      details.before(originalPlace);
      const contents = document.getElementById('toolsContents');
      contents.append(details);
      if (themeControl) {
        originalThemePlace = document.createComment('Colour mode');
        themeControl.before(originalThemePlace);
        contents.prepend(themeControl);
      }
    } else if (!device.matches && originalPlace) {
      if (tools.open) tools.close();
      originalPlace.replaceWith(details);
      originalThemePlace?.replaceWith(themeControl);
      originalThemePlace = undefined;
      originalPlace = undefined;
    }
  }

  function releaseOrientation() {
    if (!locked && !lockPending) return;
    ++lockAttempt;
    lockPending = false;
    locked = false;
    try { screen.orientation.unlock(); } catch {}
  }

  async function lockLandscape() {
    if (!pageActive || !device.matches || locked || !screen.orientation?.lock) return;
    const attempt = ++lockAttempt;
    lockPending = true;
    try {
      await screen.orientation.lock('landscape');
      if (attempt === lockAttempt) locked = true;
    } catch {
      // Some mobile browsers allow page rotation only, even in fullscreen.
    } finally {
      if (attempt === lockAttempt) lockPending = false;
    }
  }

  async function enterGame() {
    if (entering) return;
    entering = true;
    try {
      if (!fullscreen() && canFullscreen) {
        if (root.requestFullscreen) await root.requestFullscreen();
        else await root.webkitRequestFullscreen();
      }
    } catch {
      // Keep the rotated game usable if the browser denies fullscreen.
    }
    await lockLandscape();
    entering = false;
  }

  async function toggleFullscreen() {
    attempted = true;
    if (tools?.open) tools.close();
    if (!fullscreen()) return enterGame();
    try {
      if (document.exitFullscreen) await document.exitFullscreen();
      else await document.webkitExitFullscreen();
    } catch {}
    releaseOrientation();
  }

  function syncButtons() {
    const active = Boolean(fullscreen());
    if (wasFullscreen && !active) releaseOrientation();
    wasFullscreen = active;
    for (const button of fullButtons) {
      button.hidden = !canFullscreen;
      button.textContent = active ? '離開全螢幕' : '全螢幕';
    }
  }

  if (tools) {
    document.getElementById('openGameTools').onclick = () => tools.showModal();
    document.getElementById('closeGameTools').onclick = () => tools.close();
  }
  for (const button of fullButtons) button.addEventListener('click', toggleFullscreen);
  exitButton?.addEventListener('click', toggleFullscreen);
  document.addEventListener('fullscreenchange', syncButtons);
  document.addEventListener('webkitfullscreenchange', syncButtons);
  window.addEventListener('pagehide', () => {
    pageActive = false;
    releaseOrientation();
  });
  window.addEventListener('pageshow', event => {
    pageActive = true;
    syncButtons();
    if (event.persisted) {
      attempted = false;
      if (device.matches) lockLandscape();
    }
  });
  device.addEventListener('change', applyLayout);
  applyLayout();
  syncButtons();

  // Installed web apps and some browsers can lock immediately. A denied
  // pre-activation attempt is retried once the player taps the game.
  if (device.matches) lockLandscape();
  // The first trusted game tap supplies the activation required by mobile
  // fullscreen APIs. Keep the tap's original game action and any audio unlock.
  document.addEventListener('click', event => {
    if (attempted || !device.matches || !event.isTrusted ||
        event.target.closest('a, select, dialog, [data-game-fullscreen], #full, #leaveFull')) return;
    attempted = true;
    enterGame();
  }, {capture:true});
})();
