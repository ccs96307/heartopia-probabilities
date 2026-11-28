// Game audio references (Chinese UI):
// https://www.youtube.com/watch?v=OJEdwlGMVrk&t=19s
// https://www.youtube.com/watch?v=dQeQAtECFSA&t=40s
// https://www.youtube.com/watch?v=z65sBNyvUbs&t=119s
// https://www.taptap.cn/moment/870455994889535737
// Each lit frame triggers one tick. The award window plays the same cue for
// ordinary and grand prizes, and its collection notice has a separate cue.
(() => {
  const preferenceKey = 'heartopia.sim.sound';
  // Native media IDs: prompt 923171675, confirm 100669175, tick 836472497,
  // hit 157943202, reward 634149684, collection 371738527, close 866651349.
  const cues = {
    prompt: 'prompt', confirm: 'confirm', tick: 'tick', hit: 'hit',
    reveal: 'reward', jackpot: 'reward', collection: 'collection', claim: 'close'
  };
  const buffers = new Map();
  const playing = new Set();
  const button = document.getElementById('soundToggle');
  let context;
  let resuming;
  let generation = 0;
  let lastStep = 0;
  let enabled = true;
  try { enabled = localStorage.getItem(preferenceKey) !== 'off'; } catch {}

  function updateButton() {
    button.setAttribute('aria-pressed', String(enabled));
    button.textContent = enabled ? '音效開啟' : '音效關閉';
  }

  function buffer(name) {
    if (!buffers.has(name)) {
      const pending = fetch('sim-assets/audio/' + name + '.mp3')
        .then(response => {
          if (!response.ok) throw new Error('Audio unavailable');
          return response.arrayBuffer();
        })
        .then(bytes => context.decodeAudioData(bytes))
        .catch(() => { buffers.delete(name); return null; });
      buffers.set(name, pending);
    }
    return buffers.get(name);
  }

  function unlock() {
    if (!enabled || document.hidden) return;
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;
    try {
      if (!context) {
        context = new Audio();
        for (const name of new Set(Object.values(cues))) buffer(name);
      }
      if (context.state !== 'running' && !resuming) {
        resuming = context.resume().catch(() => {}).finally(() => { resuming = null; });
      }
    } catch {}
  }

  function stop() {
    ++generation;
    for (const source of playing) {
      try { source.stop(); } catch {}
    }
    playing.clear();
  }

  async function play(phase) {
    const name = cues[phase];
    if (!enabled || document.hidden || !context || !name) return;
    const ticket = generation;
    // On a cold mobile connection, only the currently illuminated cell may tick.
    if (phase === 'tick' || phase === 'hit') ++lastStep;
    const step = lastStep;
    const requested = performance.now();
    const [decoded] = await Promise.all([buffer(name), resuming]);
    if (!decoded || generation !== ticket || !enabled || document.hidden || context.state !== 'running') return;
    if (phase === 'tick' && (step !== lastStep || performance.now() - requested > 125)) return;
    const source = context.createBufferSource();
    source.buffer = decoded;
    source.connect(context.destination);
    playing.add(source);
    source.onended = () => { playing.delete(source); source.disconnect(); };
    source.start();
  }

  function setEnabled(value) {
    enabled = value;
    if (!enabled) stop();
    updateButton();
  }

  button.addEventListener('click', () => {
    setEnabled(!enabled);
    try { localStorage.setItem(preferenceKey, enabled ? 'on' : 'off'); } catch {}
    if (enabled) unlock();
  });
  window.addEventListener('storage', event => {
    if (event.key === preferenceKey || event.key === null) setEnabled(event.newValue !== 'off');
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
  updateButton();
  window.HeartopiaAudio = Object.freeze({ unlock, play, stop });
})();
