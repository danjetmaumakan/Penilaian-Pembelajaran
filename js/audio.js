/**
 * Mesin Audio Sintetis menggunakan Web Audio API
 * Menghasilkan efek suara retro-cyberpunk dan musik latar chiptune tanpa file eksternal.
 */

const AudioEngine = (() => {
  let ctx = null;
  let muted = localStorage.getItem("iq_muted") === "true";
  let musicTimer = null;
  let musicPlaying = false;
  let stepIndex = 0;

  // Melodi chiptune ceria bergaya 8-bit (frekuensi dalam Hz, 0 = jeda)
  const MELODY = [
    523.25, 0, 659.25, 783.99, 659.25, 0, 523.25, 587.33,
    659.25, 0, 783.99, 1046.5, 880.0, 783.99, 659.25, 0,
    587.33, 659.25, 698.46, 0, 783.99, 698.46, 659.25, 587.33,
    523.25, 659.25, 783.99, 659.25, 523.25, 0, 392.0, 0
  ];

  const BASS = [
    130.81, 130.81, 196.0, 130.81, 164.81, 164.81, 196.0, 164.81,
    174.61, 174.61, 220.0, 174.61, 196.0, 196.0, 246.94, 196.0
  ];

  /** Inisialisasi AudioContext secara aman saat ada interaksi pengguna */
  function ensureContext() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        ctx = new AudioCtx();
      }
    }
    if (ctx && ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  /** Helper memainkan satu nada oscillator */
  function playTone({ freq, type = "square", duration = 0.12, volume = 0.12, delay = 0, slideTo = null }) {
    if (muted || !freq) return;
    const audio = ensureContext();
    if (!audio) return;

    const now = audio.currentTime + delay;
    const osc = audio.createOscillator();
    const gain = audio.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), now + duration);
    }

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(audio.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playClick() {
    playTone({ freq: 720, type: "triangle", duration: 0.05, volume: 0.1, slideTo: 920 });
  }

  function playCorrect() {
    playTone({ freq: 523.25, type: "square", duration: 0.09, volume: 0.1 });
    playTone({ freq: 659.25, type: "square", duration: 0.09, volume: 0.1, delay: 0.07 });
    playTone({ freq: 1046.5, type: "triangle", duration: 0.18, volume: 0.14, delay: 0.14 });
  }

  function playWrong() {
    playTone({ freq: 240, type: "sawtooth", duration: 0.14, volume: 0.12, slideTo: 160 });
    playTone({ freq: 150, type: "sawtooth", duration: 0.22, volume: 0.12, delay: 0.12, slideTo: 85 });
  }

  function playCombo(comboLevel) {
    const base = 440 + Math.min(comboLevel, 5) * 80;
    playTone({ freq: base, type: "triangle", duration: 0.08, volume: 0.11 });
    playTone({ freq: base * 1.25, type: "triangle", duration: 0.08, volume: 0.11, delay: 0.06 });
    playTone({ freq: base * 1.5, type: "square", duration: 0.14, volume: 0.1, delay: 0.12 });
  }

  function playPowerUp() {
    const notes = [440, 554.37, 659.25, 880, 1108.73];
    notes.forEach((n, idx) => {
      playTone({ freq: n, type: "sine", duration: 0.09, volume: 0.12, delay: idx * 0.045 });
    });
  }

  function playBossWarning() {
    [196, 185, 196, 146.83].forEach((n, idx) => {
      playTone({ freq: n, type: "sawtooth", duration: 0.18, volume: 0.11, delay: idx * 0.16 });
    });
  }

  function playLevelComplete() {
    const fanfare = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
    const times = [0, 0.1, 0.2, 0.3, 0.45, 0.58];
    fanfare.forEach((n, idx) => {
      playTone({
        freq: n,
        type: "square",
        duration: idx === fanfare.length - 1 ? 0.35 : 0.1,
        volume: 0.11,
        delay: times[idx]
      });
    });
  }

  function playGameOver() {
    const notes = [392.0, 349.23, 329.63, 261.63];
    notes.forEach((n, idx) => {
      playTone({
        freq: n,
        type: "sawtooth",
        duration: idx === notes.length - 1 ? 0.45 : 0.18,
        volume: 0.1,
        delay: idx * 0.19
      });
    });
  }

  function playVictory() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98];
    notes.forEach((n, idx) => {
      playTone({
        freq: n,
        type: "triangle",
        duration: idx === notes.length - 1 ? 0.5 : 0.12,
        volume: 0.13,
        delay: idx * 0.09
      });
    });
  }

  /** Memulai loop musik latar chiptune ringan */
  function startMusic() {
    if (musicPlaying) return;
    ensureContext();
    musicPlaying = true;
    stepIndex = 0;

    musicTimer = setInterval(() => {
      if (muted || !musicPlaying) return;
      const mel = MELODY[stepIndex % MELODY.length];
      const bass = BASS[Math.floor(stepIndex / 2) % BASS.length];

      if (mel > 0) {
        playTone({ freq: mel, type: "triangle", duration: 0.14, volume: 0.032 });
      }
      if (stepIndex % 2 === 0 && bass > 0) {
        playTone({ freq: bass, type: "sine", duration: 0.2, volume: 0.035 });
      }
      stepIndex++;
    }, 185);
  }

  function stopMusic() {
    musicPlaying = false;
    if (musicTimer) {
      clearInterval(musicTimer);
      musicTimer = null;
    }
  }

  function toggleMute() {
    muted = !muted;
    localStorage.setItem("iq_muted", String(muted));
    if (!muted) {
      ensureContext();
      playClick();
    }
    return muted;
  }

  function isMuted() {
    return muted;
  }

  return {
    ensureContext,
    playClick,
    playCorrect,
    playWrong,
    playCombo,
    playPowerUp,
    playBossWarning,
    playLevelComplete,
    playGameOver,
    playVictory,
    startMusic,
    stopMusic,
    toggleMute,
    isMuted
  };
})();
