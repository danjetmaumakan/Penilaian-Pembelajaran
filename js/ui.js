/**
 * Modul UI, Render Layar, Maskot SVG "Bit", Musuh SVG, dan Animasi
 */

const UI = (() => {
  const appEl = () => document.getElementById("app");

  /** Menghasilkan SVG Maskot Robot "Bit" sesuai ekspresi: happy | sad | thinking | win */
  function getBitSVG(mood = "thinking") {
    const moodColors = {
      happy: "#00f5d4",
      win: "#fee440",
      thinking: "#00bbf9",
      sad: "#f15bb5"
    };
    const accent = moodColors[mood] || "#00f5d4";

    let eyes = "";
    let mouth = "";
    let extra = "";

    if (mood === "happy") {
      eyes = `
        <path d="M36 52 Q42 44 48 52" stroke="${accent}" stroke-width="4" fill="none" stroke-linecap="round"/>
        <path d="M62 52 Q68 44 74 52" stroke="${accent}" stroke-width="4" fill="none" stroke-linecap="round"/>
      `;
      mouth = `<path d="M44 64 Q55 74 66 64" stroke="${accent}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
    } else if (mood === "win") {
      eyes = `
        <polygon points="42,44 44,50 50,50 45,54 47,60 42,56 37,60 39,54 34,50 40,50" fill="#fee440"/>
        <polygon points="68,44 70,50 76,50 71,54 73,60 68,56 63,60 65,54 60,50 66,50" fill="#fee440"/>
      `;
      mouth = `<path d="M42 64 Q55 76 68 64 Z" fill="#fee440"/>`;
      extra = `<path d="M36 22 L44 12 L55 18 L66 12 L74 22 Z" fill="#fee440" stroke="#fff" stroke-width="1.5"/>`;
    } else if (mood === "sad") {
      eyes = `
        <line x1="36" y1="46" x2="46" y2="56" stroke="#f15bb5" stroke-width="3.5" stroke-linecap="round"/>
        <line x1="46" y1="46" x2="36" y2="56" stroke="#f15bb5" stroke-width="3.5" stroke-linecap="round"/>
        <line x1="64" y1="46" x2="74" y2="56" stroke="#f15bb5" stroke-width="3.5" stroke-linecap="round"/>
        <line x1="74" y1="46" x2="64" y2="56" stroke="#f15bb5" stroke-width="3.5" stroke-linecap="round"/>
      `;
      mouth = `<path d="M44 70 Q55 61 66 70" stroke="#f15bb5" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
    } else {
      // thinking
      eyes = `
        <circle cx="42" cy="51" r="5" fill="${accent}"/>
        <circle cx="43.5" cy="49.5" r="1.8" fill="#fff"/>
        <ellipse cx="68" cy="51" rx="5.5" ry="3.5" fill="${accent}"/>
      `;
      mouth = `<line x1="46" y1="66" x2="64" y2="65" stroke="${accent}" stroke-width="3.5" stroke-linecap="round"/>`;
      extra = `<circle cx="92" cy="24" r="4" fill="#00bbf9" opacity="0.8"/><circle cx="99" cy="15" r="2.5" fill="#00f5d4" opacity="0.8"/>`;
    }

    return `
      <svg class="svg-char bit-svg mood-${mood}" viewBox="0 0 110 115" width="110" height="115" aria-label="Maskot Bit">
        <defs>
          <linearGradient id="bitBody" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#3a0ca3"/>
            <stop offset="100%" stop-color="#4361ee"/>
          </linearGradient>
        </defs>
        ${extra}
        <!-- Antena -->
        <line x1="55" y1="26" x2="55" y2="12" stroke="#9b5de5" stroke-width="4" stroke-linecap="round"/>
        <circle cx="55" cy="10" r="5.5" fill="${accent}"/>
        <!-- Telinga / Headset -->
        <rect x="13" y="42" width="10" height="24" rx="5" fill="#f15bb5"/>
        <rect x="87" y="42" width="10" height="24" rx="5" fill="#f15bb5"/>
        <!-- Kepala -->
        <rect x="21" y="26" width="68" height="54" rx="16" fill="url(#bitBody)" stroke="${accent}" stroke-width="3"/>
        <!-- Layar Wajah -->
        <rect x="29" y="35" width="52" height="38" rx="10" fill="#0f1024"/>
        ${eyes}
        ${mouth}
        <!-- Badan Mini -->
        <rect x="35" y="83" width="40" height="22" rx="8" fill="#2b2d42" stroke="#00bbf9" stroke-width="2"/>
        <circle cx="55" cy="94" r="5" fill="${accent}"/>
      </svg>
    `;
  }

  /** Menghasilkan SVG Musuh / Boss berdasarkan tipe */
  function getEnemySVG(type = "worm", isBoss = false) {
    const size = isBoss ? 128 : 108;
    if (type === "glitchzilla") {
      return `
        <svg class="svg-char enemy-svg boss-svg" viewBox="0 0 120 120" width="${size}" height="${size}" aria-label="Glitchzilla">
          <polygon points="20,95 30,25 48,42 60,14 72,42 90,25 100,95" fill="#240046" stroke="#f15bb5" stroke-width="3.5"/>
          <polygon points="35,45 49,54 35,62" fill="#ff0054"/>
          <polygon points="85,45 71,54 85,62" fill="#ff0054"/>
          <path d="M36 78 L46 70 L54 78 L60 70 L66 78 L74 70 L84 78" stroke="#00f5d4" stroke-width="3.5" fill="none"/>
          <circle cx="60" cy="30" r="5" fill="#fee440"/>
        </svg>
      `;
    }
    if (isBoss) {
      return `
        <svg class="svg-char enemy-svg boss-svg" viewBox="0 0 120 120" width="${size}" height="${size}" aria-label="Boss Virus">
          <path d="M25 75 C25 32, 95 32, 95 75 L104 98 L85 88 L72 102 L60 88 L48 102 L35 88 L16 98 Z" fill="#3c096c" stroke="#ff0054" stroke-width="3.5"/>
          <polygon points="38,52 52,58 38,65" fill="#fee440"/>
          <polygon points="82,52 68,58 82,65" fill="#fee440"/>
          <rect x="44" y="72" width="32" height="8" rx="3" fill="#ff0054"/>
          <path d="M35 26 L45 38 M85 26 L75 38" stroke="#ff0054" stroke-width="4" stroke-linecap="round"/>
        </svg>
      `;
    }
    return `
      <svg class="svg-char enemy-svg" viewBox="0 0 110 110" width="${size}" height="${size}" aria-label="Bug Virus">
        <line x1="32" y1="28" x2="22" y2="14" stroke="#f15bb5" stroke-width="3.5" stroke-linecap="round"/>
        <line x1="78" y1="28" x2="88" y2="14" stroke="#f15bb5" stroke-width="3.5" stroke-linecap="round"/>
        <circle cx="22" cy="14" r="4" fill="#fee440"/>
        <circle cx="88" cy="14" r="4" fill="#fee440"/>
        <rect x="24" y="28" width="62" height="56" rx="26" fill="#5a189a" stroke="#f15bb5" stroke-width="3"/>
        <circle cx="43" cy="52" r="7" fill="#0f1024"/>
        <circle cx="67" cy="52" r="7" fill="#0f1024"/>
        <circle cx="44" cy="52" r="3" fill="#ff0054"/>
        <circle cx="68" cy="52" r="3" fill="#ff0054"/>
        <path d="M42 68 L49 63 L55 68 L61 63 L68 68" stroke="#00f5d4" stroke-width="3" fill="none" stroke-linecap="round"/>
        <!-- Kaki bug -->
        <path d="M24 52 L10 48 M24 66 L10 70 M86 52 L100 48 M86 66 L100 70" stroke="#f15bb5" stroke-width="3" stroke-linecap="round"/>
      </svg>
    `;
  }

  /** Render layar sesuai nama screen */
  function renderScreen(screenName, payload = null) {
    const app = appEl();
    if (!app) return;

    switch (screenName) {
      case "start":
        renderStartScreen(app);
        break;
      case "map":
        renderMapScreen(app);
        break;
      case "battle":
        renderBattleShell(app);
        break;
      case "zoneClear":
        renderZoneClearScreen(app, payload);
        break;
      case "gameOver":
        renderGameOverScreen(app);
        break;
      case "result":
        renderResultScreen(app, payload);
        break;
    }
  }

  /** 1. LAYAR AWAL */
  function renderStartScreen(app) {
    const savedName = Game.state.player.nama || "";
    const savedClass = Game.state.player.kelas || "";

    app.innerHTML = `
      <section class="screen screen-start pop-in">
        <div class="hero-mascot">
          ${getBitSVG("happy")}
          <span class="speech-bubble">Halo Hero! Server Nusantara butuh bantuanmu!</span>
        </div>

        <h1 class="game-title">
          <span class="title-top">INFORMATIKA QUEST</span>
          <span class="title-sub">Selamatkan Server Nusantara!</span>
        </h1>

        <p class="story-intro">
          Virus jahat <strong>Glitchzilla</strong> menyerang 4 zona inti Server Nusantara.
          Jawab tantangan Informatika dengan cepat dan tepat untuk mengalahkan para boss virus!
        </p>

        <form id="start-form" class="player-form" autocomplete="off">
          <div class="input-row">
            <div class="input-group">
              <label for="input-nama">Nama Digital Hero</label>
              <input id="input-nama" type="text" maxlength="24" placeholder="Contoh: Raka Pratama" value="${escapeHtml(savedName)}" required />
            </div>
            <div class="input-group">
              <label for="input-kelas">Kelas</label>
              <input id="input-kelas" type="text" maxlength="16" placeholder="Contoh: XI-IPA-2" value="${escapeHtml(savedClass)}" required />
            </div>
          </div>

          <button type="submit" class="btn btn-primary btn-lg pulse-glow">
            🚀 Mulai Misi Utama
          </button>
        </form>

        <div class="bonus-modes">
          <button id="btn-practice" type="button" class="btn btn-secondary">
            🧘 Latihan Bebas
          </button>
          <button id="btn-duel" type="button" class="btn btn-accent">
            ⚡ Duel Kilat (90s)
          </button>
        </div>

        <div class="secondary-actions">
          <button id="btn-how-to" type="button" class="btn btn-ghost">❓ Cara Bermain</button>
          <button id="btn-leaderboard" type="button" class="btn btn-ghost">🏆 Papan Peringkat</button>
        </div>
      </section>
    `;

    document.getElementById("start-form").addEventListener("submit", (e) => {
      e.preventDefault();
      AudioEngine.playClick();
      const nama = document.getElementById("input-nama").value.trim();
      const kelas = document.getElementById("input-kelas").value.trim();
      if (!nama || !kelas) return;
      Game.startAdventure(nama, kelas);
    });

    document.getElementById("btn-practice").addEventListener("click", () => {
      AudioEngine.playClick();
      const nama = document.getElementById("input-nama").value;
      const kelas = document.getElementById("input-kelas").value;
      Game.startPracticeMode(nama, kelas);
    });

    document.getElementById("btn-duel").addEventListener("click", () => {
      AudioEngine.playClick();
      const nama = document.getElementById("input-nama").value;
      const kelas = document.getElementById("input-kelas").value;
      Game.startDuelMode(nama, kelas);
    });

    document.getElementById("btn-how-to").addEventListener("click", () => {
      AudioEngine.playClick();
      openHowToModal();
    });

    document.getElementById("btn-leaderboard").addEventListener("click", () => {
      AudioEngine.playClick();
      openLeaderboardModal();
    });
  }

  /** 2. PETA LEVEL (WORLD MAP) */
  function renderMapScreen(app) {
    const { unlockedZone, zoneStars, zoneBestScores } = Game.state.progress;

    const nodesHtml = DATA_ZONA.map((z, idx) => {
      const unlocked = z.id <= unlockedZone;
      const stars = zoneStars[z.id] || 0;
      const starsHtml = [1, 2, 3]
        .map((s) => `<span class="star ${s <= stars ? "filled" : ""}">★</span>`)
        .join("");

      return `
        <div class="map-node-wrapper">
          <button
            class="map-node ${unlocked ? "unlocked" : "locked"} ${z.tema}"
            data-zone="${z.id}"
            ${unlocked ? "" : "disabled"}
          >
            <div class="node-badge">${unlocked ? z.ikon : "🔒"}</div>
            <div class="node-info">
              <div class="node-title">Zona ${z.id}: ${z.nama}</div>
              <div class="node-sub">${z.subjudul}</div>
              <div class="node-meta">
                <span class="node-stars">${starsHtml}</span>
                ${zoneBestScores[z.id] ? `<span class="node-best">Best: ${zoneBestScores[z.id]}</span>` : ""}
              </div>
            </div>
            <div class="node-action">${unlocked ? "SERANG →" : "TERKUNCI"}</div>
          </button>
          ${idx < DATA_ZONA.length - 1 ? `<div class="map-connector ${z.id < unlockedZone ? "active" : ""}"></div>` : ""}
        </div>
      `;
    }).join("");

    app.innerHTML = `
      <section class="screen screen-map pop-in">
        <div class="map-header">
          <div>
            <span class="tag-pill">Digital Hero: ${escapeHtml(Game.state.player.nama)} (${escapeHtml(Game.state.player.kelas)})</span>
            <h2>🗺️ Peta Server Nusantara</h2>
          </div>
          <div class="map-score-box">
            <span>Skor Sesi</span>
            <strong>${Game.state.score}</strong>
          </div>
        </div>

        <div class="world-map">
          ${nodesHtml}
        </div>

        <div class="map-footer">
          <button id="btn-back-start" class="btn btn-ghost">← Menu Utama</button>
          ${Game.state.score > 0 ? `<button id="btn-view-result" class="btn btn-secondary">📊 Lihat Rapor Akhir</button>` : ""}
        </div>
      </section>
    `;

    app.querySelectorAll(".map-node.unlocked").forEach((btn) => {
      btn.addEventListener("click", () => {
        AudioEngine.playClick();
        const zoneId = Number(btn.dataset.zone);
        Game.startZone(zoneId);
      });
    });

    document.getElementById("btn-back-start").addEventListener("click", () => {
      AudioEngine.playClick();
      Game.goToStart();
    });

    const resultBtn = document.getElementById("btn-view-result");
    if (resultBtn) {
      resultBtn.addEventListener("click", () => {
        AudioEngine.playClick();
        Game.finishStoryEarlyToResult();
      });
    }
  }

  /** 3. ARENA PERTARUNGAN (SHELL) */
  function renderBattleShell(app) {
    const mode = Game.state.mode;
    const zona = DATA_ZONA.find((z) => z.id === Game.state.currentZoneId) || DATA_ZONA[0];
    const headerTitle =
      mode === "practice"
        ? "🧘 Mode Latihan Bebas"
        : mode === "duel"
        ? "⚡ Mode Duel Kilat (90 Detik)"
        : `${zona.ikon} Zona ${zona.id}: ${zona.nama}`;

    app.innerHTML = `
      <section class="screen screen-battle ${mode === "story" ? zona.tema : ""}">
        <div class="battle-hud">
          <div class="hud-left">
            <button id="btn-quit-battle" class="btn-mini" title="Keluar ke Menu">✕</button>
            <div class="hearts-bar" id="hud-hearts"></div>
          </div>

          <div class="hud-center">
            <div class="zone-label" id="hud-zone-label">${headerTitle}</div>
            <div class="question-counter" id="hud-counter">Soal 1 / 5</div>
          </div>

          <div class="hud-right">
            <div class="combo-badge" id="hud-combo">x1</div>
            <div class="score-pill">Skor: <strong id="hud-score">${Game.state.score}</strong></div>
          </div>
        </div>

        <div class="timer-wrapper" id="timer-wrapper">
          <div class="timer-bar-bg">
            <div class="timer-bar-fill" id="timer-bar-fill"></div>
          </div>
          <span class="timer-text" id="timer-text">20s</span>
        </div>

        <div class="arena-stage" id="arena-stage">
          <div class="combatant player-side">
            <div id="bit-container">${getBitSVG("thinking")}</div>
            <div class="combatant-name">${escapeHtml(Game.state.player.nama || "Bit")}</div>
          </div>

          <div class="vs-fx" id="vs-fx">⚡</div>

          <div class="combatant enemy-side">
            <div class="enemy-hp-bar">
              <div class="enemy-hp-fill" id="enemy-hp-fill"></div>
            </div>
            <div id="enemy-container">${getEnemySVG(zona.musuhNormal.tipe, false)}</div>
            <div class="combatant-name" id="enemy-name">${zona.musuhNormal.nama}</div>
          </div>
        </div>

        <div class="powerups-bar" id="powerups-bar">
          <button class="btn-powerup" id="pu-fifty" data-pu="fiftyFifty">
            ✂️ 50:50 <span class="pu-count" id="pu-count-fifty">1</span>
          </button>
          <button class="btn-powerup" id="pu-freeze" data-pu="freezeTime">
            ❄️ Waktu Beku <span class="pu-count" id="pu-count-freeze">1</span>
          </button>
          <button class="btn-powerup" id="pu-skip" data-pu="skip">
            ⏭️ Skip <span class="pu-count" id="pu-count-skip">1</span>
          </button>
        </div>

        <div class="question-card pop-in" id="question-card">
          <div class="q-meta">
            <span class="q-category" id="q-category">Kategori</span>
            <span class="boss-tag hidden" id="q-boss-tag">💀 BOSS BATTLE</span>
          </div>
          <h3 class="q-text" id="q-text">Memuat pertanyaan...</h3>
          <div class="options-grid" id="options-grid"></div>
        </div>

        <div class="explanation-panel hidden" id="explanation-panel">
          <div class="exp-header" id="exp-header"></div>
          <p class="exp-body" id="exp-body"></p>
          <button class="btn btn-primary" id="btn-next-q">Lanjut (Enter) →</button>
        </div>
      </section>
    `;

    document.getElementById("btn-quit-battle").addEventListener("click", () => {
      AudioEngine.playClick();
      if (Game.state.mode === "story") Game.goToMap();
      else Game.goToStart();
    });

    document.querySelectorAll(".btn-powerup").forEach((btn) => {
      btn.addEventListener("click", () => {
        Game.usePowerUp(btn.dataset.pu);
      });
    });

    document.getElementById("btn-next-q").addEventListener("click", () => {
      Game.nextQuestion();
    });

    updateHUD();
    updatePowerUpButtons(Game.state.powerUps);
  }

  /** Render soal aktif dan opsi A-E */
  function renderQuestion(q, options) {
    const expPanel = document.getElementById("explanation-panel");
    if (expPanel) expPanel.classList.add("hidden");

    const card = document.getElementById("question-card");
    if (card) {
      card.classList.remove("pop-in");
      void card.offsetWidth; // trigger reflow untuk animasi ulang
      card.classList.add("pop-in");
    }

    document.getElementById("q-category").textContent = `[${q.kategori}]`;
    document.getElementById("q-text").textContent = q.pertanyaan;

    const bossTag = document.getElementById("q-boss-tag");
    if (bossTag) {
      bossTag.classList.toggle("hidden", !(Game.state.mode === "story" && q.isBoss));
    }

    // Update karakter musuh & Bit ekspresi berpikir
    document.getElementById("bit-container").innerHTML = getBitSVG("thinking");
    const zona = DATA_ZONA.find((z) => z.id === Game.state.currentZoneId) || DATA_ZONA[0];
    const isBoss = Game.state.mode === "story" && q.isBoss;
    const enemyData = isBoss ? zona.boss : zona.musuhNormal;

    if (Game.state.mode === "story") {
      document.getElementById("enemy-container").innerHTML = getEnemySVG(enemyData.tipe, isBoss);
      document.getElementById("enemy-name").textContent = isBoss
        ? `💀 ${enemyData.nama}`
        : enemyData.nama;
    } else {
      const randZona = DATA_ZONA[q.zona - 1] || zona;
      document.getElementById("enemy-container").innerHTML = getEnemySVG(randZona.musuhNormal.tipe, q.isBoss);
      document.getElementById("enemy-name").textContent = q.isBoss ? randZona.boss.nama : randZona.musuhNormal.nama;
    }

    const grid = document.getElementById("options-grid");
    grid.innerHTML = options
      .map(
        (opt, idx) => `
        <button class="option-btn" data-index="${idx}">
          <span class="opt-key">${opt.label}</span>
          <span class="opt-text">${escapeHtml(opt.text)}</span>
        </button>
      `
      )
      .join("");

    grid.querySelectorAll(".option-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        Game.submitAnswer(Number(btn.dataset.index));
      });
    });

    updateHUD();
  }

  function updateHUD() {
    const s = Game.state;
    const heartsEl = document.getElementById("hud-hearts");
    if (heartsEl) {
      if (s.mode === "practice") {
        heartsEl.innerHTML = `<span class="practice-badge">∞ Latihan</span>`;
      } else {
        heartsEl.innerHTML = Array.from({ length: s.maxHp }, (_, i) =>
          `<span class="heart ${i < s.hp ? "alive" : "lost"}">${i < s.hp ? "❤️" : "🖤"}</span>`
        ).join("");
      }
    }

    const counterEl = document.getElementById("hud-counter");
    if (counterEl) {
      counterEl.textContent = `Soal ${s.currentIndex + 1} / ${s.questionsQueue.length}`;
    }

    const scoreEl = document.getElementById("hud-score");
    if (scoreEl) scoreEl.textContent = s.score;

    const comboEl = document.getElementById("hud-combo");
    if (comboEl) {
      const mult = Math.max(1, Math.min(5, s.combo));
      comboEl.textContent = mult >= 2 ? `🔥 x${mult}` : `x1`;
      comboEl.classList.toggle("combo-hot", mult >= 2);
      comboEl.classList.toggle("combo-max", mult >= 5);
    }

    const enemyFill = document.getElementById("enemy-hp-fill");
    if (enemyFill) {
      const pct = Math.max(0, Math.round((s.enemyHp / Math.max(1, s.enemyMaxHp)) * 100));
      enemyFill.style.width = `${pct}%`;
    }
  }

  function updateTimerUI(timeLeft, maxTime, isFrozen) {
    const wrapper = document.getElementById("timer-wrapper");
    const fill = document.getElementById("timer-bar-fill");
    const text = document.getElementById("timer-text");
    if (!wrapper || !fill || !text) return;

    if (timeLeft === null) {
      wrapper.classList.add("hidden");
      return;
    }
    wrapper.classList.remove("hidden");

    const pct = Math.max(0, Math.min(100, (timeLeft / maxTime) * 100));
    fill.style.width = `${pct}%`;
    fill.classList.remove("timer-green", "timer-yellow", "timer-red", "timer-frozen");

    if (isFrozen) {
      fill.classList.add("timer-frozen");
      text.textContent = `❄️ ${timeLeft}s`;
    } else if (pct > 50) {
      fill.classList.add("timer-green");
      text.textContent = `${timeLeft}s`;
    } else if (pct > 25) {
      fill.classList.add("timer-yellow");
      text.textContent = `${timeLeft}s`;
    } else {
      fill.classList.add("timer-red");
      text.textContent = `${timeLeft}s`;
    }
  }

  function updatePowerUpButtons(powerUps) {
    const fifty = document.getElementById("pu-fifty");
    const freeze = document.getElementById("pu-freeze");
    const skip = document.getElementById("pu-skip");

    if (fifty) {
      document.getElementById("pu-count-fifty").textContent = powerUps.fiftyFifty;
      fifty.disabled = powerUps.fiftyFifty <= 0;
    }
    if (freeze) {
      document.getElementById("pu-count-freeze").textContent = powerUps.freezeTime;
      freeze.disabled = powerUps.freezeTime <= 0 || Game.state.mode === "practice";
    }
    if (skip) {
      document.getElementById("pu-count-skip").textContent = powerUps.skip;
      skip.disabled = powerUps.skip <= 0;
    }
  }

  function applyFiftyFifty(removedIndices) {
    const buttons = document.querySelectorAll("#options-grid .option-btn");
    removedIndices.forEach((idx) => {
      if (buttons[idx]) {
        buttons[idx].classList.add("eliminated");
        buttons[idx].disabled = true;
      }
    });
  }

  function showBossEntrance(zona) {
    const arena = document.getElementById("arena-stage");
    if (arena) {
      arena.classList.add("boss-entrance");
      setTimeout(() => arena.classList.remove("boss-entrance"), 900);
    }
    showToast(`⚠️ BOSS MUNCUL: ${zona ? zona.boss.nama : "BOSS"}!`);
  }

  /** Menampilkan feedback serangan/kerusakan + Panel Penjelasan wajib */
  function showAnswerFeedback({ isCorrect, isTimeout, isSkipped, chosenIndex, correctLabel, earned, multiplier, penjelasan }) {
    const buttons = document.querySelectorAll("#options-grid .option-btn");
    buttons.forEach((btn, idx) => {
      btn.disabled = true;
      const optData = Game.state.currentShuffledOptions[idx];
      if (optData && optData.isCorrect) {
        btn.classList.add("correct");
      } else if (idx === chosenIndex && !isCorrect) {
        btn.classList.add("wrong");
      }
    });

    const bitEl = document.getElementById("bit-container");
    const enemyEl = document.getElementById("enemy-container");
    const vsFx = document.getElementById("vs-fx");
    const screenEl = document.querySelector(".screen-battle");

    if (isCorrect) {
      if (bitEl) bitEl.innerHTML = getBitSVG("happy");
      if (enemyEl) {
        enemyEl.classList.add("hit-shake");
        setTimeout(() => enemyEl.classList.remove("hit-shake"), 500);
      }
      if (vsFx) {
        vsFx.textContent = isSkipped ? "⏭️" : `💥 +${earned}`;
        vsFx.classList.add("fx-pop");
        setTimeout(() => vsFx.classList.remove("fx-pop"), 700);
      }
    } else {
      if (bitEl) bitEl.innerHTML = getBitSVG("sad");
      if (screenEl) {
        screenEl.classList.add("glitch-shake");
        setTimeout(() => screenEl.classList.remove("glitch-shake"), 550);
      }
      if (vsFx) {
        vsFx.textContent = "💔";
        vsFx.classList.add("fx-pop");
        setTimeout(() => vsFx.classList.remove("fx-pop"), 700);
      }
    }

    updateHUD();

    const expPanel = document.getElementById("explanation-panel");
    const expHeader = document.getElementById("exp-header");
    const expBody = document.getElementById("exp-body");

    if (expPanel && expHeader && expBody) {
      expPanel.classList.remove("hidden", "exp-correct", "exp-wrong");
      if (isSkipped) {
        expPanel.classList.add("exp-correct");
        expHeader.innerHTML = `⏭️ Soal Dilewati! Jawaban benar: <strong>${correctLabel}</strong>`;
      } else if (isCorrect) {
        expPanel.classList.add("exp-correct");
        expHeader.innerHTML = `✅ Tepat Sekali! Serangan masuk (+${earned} poin${multiplier > 1 ? `, Combo x${multiplier}!` : ""})`;
      } else if (isTimeout) {
        expPanel.classList.add("exp-wrong");
        expHeader.innerHTML = `⏰ Waktu Habis! Jawaban benar adalah <strong>${correctLabel}</strong>`;
      } else {
        expPanel.classList.add("exp-wrong");
        expHeader.innerHTML = `❌ Ups, kurang tepat! Jawaban benar adalah <strong>${correctLabel}</strong>`;
      }

      expBody.textContent = penjelasan;
      expPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  /** 4. LAYAR ZONA SELESAI */
  function renderZoneClearScreen(app, { stars, zoneId }) {
    const zona = DATA_ZONA.find((z) => z.id === zoneId) || DATA_ZONA[0];
    const starsHtml = [1, 2, 3]
      .map((s) => `<span class="big-star ${s <= stars ? "filled" : ""}">★</span>`)
      .join("");

    app.innerHTML = `
      <section class="screen screen-center pop-in">
        ${getBitSVG("win")}
        <h2 class="neon-heading">🎉 ZONA ${zoneId} BERHASIL DIAMANKAN!</h2>
        <p class="subtitle">${zona.nama} telah pulih dari serangan virus!</p>

        <div class="big-stars-row">${starsHtml}</div>
        <div class="clear-stats">
          <div>Skor Zona: <strong>${Game.state.sessionScore}</strong></div>
          <div>Total Skor: <strong>${Game.state.score}</strong></div>
        </div>

        <div class="clear-actions">
          <button id="btn-next-zone" class="btn btn-primary btn-lg">Lanjut Zona ${zoneId + 1} →</button>
          <button id="btn-to-map" class="btn btn-secondary">🗺️ Peta Server</button>
        </div>
      </section>
    `;

    spawnConfetti();

    document.getElementById("btn-next-zone").addEventListener("click", () => {
      AudioEngine.playClick();
      Game.startZone(zoneId + 1);
    });
    document.getElementById("btn-to-map").addEventListener("click", () => {
      AudioEngine.playClick();
      Game.goToMap();
    });
  }

  /** 5. LAYAR GAME OVER */
  function renderGameOverScreen(app) {
    app.innerHTML = `
      <section class="screen screen-center pop-in">
        ${getBitSVG("sad")}
        <h2 class="danger-heading">💥 KONEKSI TERPUTUS!</h2>
        <p class="subtitle">
          Jangan menyerah, ${escapeHtml(Game.state.player.nama)}! Setiap error adalah bagian dari proses debugging.
          Pelajari lagi penjelasan tadi dan serang balik virusnya!
        </p>

        <div class="clear-actions">
          <button id="btn-retry-zone" class="btn btn-primary btn-lg">🔄 Coba Lagi Zona Ini</button>
          <button id="btn-gameover-map" class="btn btn-ghost">🗺️ Kembali ke Peta</button>
        </div>
      </section>
    `;

    document.getElementById("btn-retry-zone").addEventListener("click", () => {
      AudioEngine.playClick();
      Game.startZone(Game.state.currentZoneId);
    });
    document.getElementById("btn-gameover-map").addEventListener("click", () => {
      AudioEngine.playClick();
      Game.goToMap();
    });
  }

  /** 6. LAYAR HASIL AKHIR */
  function renderResultScreen(app, summary) {
    const badgesHtml = summary.badges.length
      ? summary.badges
          .map(
            (b) => `
          <div class="badge-chip" title="${escapeHtml(b.desc)}">
            <span>${b.ikon}</span> ${escapeHtml(b.nama)}
          </div>
        `
          )
          .join("")
      : `<span class="muted-text">Mainkan lebih banyak zona untuk membuka badge!</span>`;

    const catBarsHtml = Object.entries(summary.byCategory)
      .map(([cat, data]) => {
        const pct = Math.round((data.correct / Math.max(1, data.total)) * 100);
        return `
          <div class="cat-bar-item">
            <div class="cat-bar-label">
              <span>${escapeHtml(cat)}</span>
              <span>${data.correct}/${data.total} (${pct}%)</span>
            </div>
            <div class="cat-bar-track">
              <div class="cat-bar-fill" style="width: ${pct}%"></div>
            </div>
          </div>
        `;
      })
      .join("");

    const wrongHtml = summary.wrongAnswers.length
      ? summary.wrongAnswers
          .map(
            (w) => `
          <div class="review-item">
            <div class="review-q">[${escapeHtml(w.question.kategori)}] ${escapeHtml(w.question.pertanyaan)}</div>
            <div class="review-your">Jawabanmu: <span>${escapeHtml(w.userAnswerText)}</span></div>
            <div class="review-correct">Jawaban Benar: <span>${escapeHtml(w.correctAnswerText)}</span></div>
            <div class="review-exp">💡 ${escapeHtml(w.question.penjelasan)}</div>
          </div>
        `
          )
          .join("")
      : `<div class="perfect-review">🌟 Sempurna! Tidak ada jawaban yang salah di sesi ini!</div>`;

    app.innerHTML = `
      <section class="screen screen-result pop-in">
        <div class="result-hero">
          ${getBitSVG("win")}
          <div>
            <div class="rank-pill">${summary.rank.badge} ${summary.rank.title}</div>
            <h2>Misi Selesai, ${escapeHtml(Game.state.player.nama)}!</h2>
            <p class="subtitle">${summary.rank.desc}</p>
          </div>
        </div>

        <div class="result-metrics">
          <div class="metric-card">
            <span>Total Skor</span>
            <strong id="countup-score">0</strong>
          </div>
          <div class="metric-card">
            <span>Akurasi</span>
            <strong>${summary.accuracy}%</strong>
          </div>
          <div class="metric-card">
            <span>Benar</span>
            <strong>${summary.totalCorrect}/${summary.totalAnswered}</strong>
          </div>
        </div>

        <div class="result-block">
          <h3>🏅 Badge Didapat</h3>
          <div class="badges-list">${badgesHtml}</div>
        </div>

        <div class="result-block">
          <h3>📊 Performa per Kategori</h3>
          <div class="cat-bars">${catBarsHtml || "<p class='muted-text'>Belum ada data.</p>"}</div>
        </div>

        <div class="result-block">
          <h3>📝 Review Jawaban Salah (${summary.wrongAnswers.length})</h3>
          <div class="review-list">${wrongHtml}</div>
        </div>

        <div class="result-actions">
          <button id="btn-share-result" class="btn btn-accent">📋 Bagikan Hasil</button>
          <button id="btn-result-board" class="btn btn-secondary">🏆 Papan Peringkat</button>
          <button id="btn-play-again" class="btn btn-primary">🔄 Main Lagi</button>
        </div>
      </section>
    `;

    spawnConfetti();
    animateCountUp("countup-score", summary.score, 900);

    document.getElementById("btn-share-result").addEventListener("click", () => {
      AudioEngine.playClick();
      const shareText = `🎮 INFORMATIKA QUEST: Selamatkan Server Nusantara!\nHero: ${Game.state.player.nama} (${Game.state.player.kelas})\nSkor: ${summary.score} | Akurasi: ${summary.accuracy}% | Gelar: ${summary.rank.badge} ${summary.rank.title}`;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareText).then(() => {
          showToast("✅ Ringkasan skor disalin ke clipboard!");
        }).catch(() => {
          showToast("📋 Skor siap dibagikan: " + summary.score);
        });
      } else {
        showToast("📋 Skor kamu: " + summary.score + " (" + summary.rank.title + ")");
      }
    });

    document.getElementById("btn-result-board").addEventListener("click", () => {
      AudioEngine.playClick();
      openLeaderboardModal();
    });

    document.getElementById("btn-play-again").addEventListener("click", () => {
      AudioEngine.playClick();
      Game.goToStart();
    });
  }

  /** Animasi angka berhitung naik (count-up) */
  function animateCountUp(elId, target, duration = 800) {
    const el = document.getElementById(elId);
    if (!el) return;
    if (target <= 0) {
      el.textContent = "0";
      return;
    }
    const start = performance.now();
    function frame(now) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(target * eased);
      if (progress < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  /** Modal Cara Bermain */
  function openHowToModal() {
    showModal(
      "❓ Cara Bermain",
      `
      <ul class="howto-list">
        <li>🎯 <strong>Misi Utama:</strong> Taklukkan 4 Zona Server Nusantara (masing-masing 4 soal normal + 1 Boss Battle).</li>
        <li>❤️ <strong>Nyawa & Skor:</strong> Jawaban benar menyerang virus! Jawaban salah atau waktu habis (20 detik) mengurangi 1 nyawa.</li>
        <li>🔥 <strong>Combo Multiplier:</strong> Jawab benar berturut-turut untuk bonus hingga <strong>x5</strong>!</li>
        <li>⚡ <strong>Power-Up (1x per zona):</strong> Gunakan <em>50:50</em>, <em>Waktu Beku</em> (+10 detik), atau <em>Skip</em> di saat genting.</li>
        <li>⌨️ <strong>Pintasan Keyboard:</strong> Tekan tombol <code>A</code>–<code>E</code> untuk memilih jawaban, lalu <code>Enter</code> untuk lanjut.</li>
      </ul>
      `
    );
  }

  /** Modal Papan Peringkat */
  function openLeaderboardModal() {
    const board = Game.getLeaderboard();
    const rows = board.length
      ? board
          .map(
            (item, idx) => `
          <tr>
            <td>#${idx + 1}</td>
            <td><strong>${escapeHtml(item.nama)}</strong></td>
            <td>${escapeHtml(item.kelas)}</td>
            <td>${escapeHtml(item.rank || "-")}</td>
            <td class="td-score">${item.skor}</td>
          </tr>
        `
          )
          .join("")
      : `<tr><td colspan="5" style="text-align:center; padding: 1rem;">Belum ada skor tercatat. Jadilah yang pertama!</td></tr>`;

    showModal(
      "🏆 Papan Peringkat Top 10",
      `
      <div class="table-wrap">
        <table class="leaderboard-table">
          <thead>
            <tr>
              <th>Rank</th>
              <th>Nama</th>
              <th>Kelas</th>
              <th>Gelar</th>
              <th>Skor</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
      `
    );
  }

  function showModal(title, bodyHtml) {
    const modal = document.getElementById("modal-overlay");
    document.getElementById("modal-title").textContent = title;
    document.getElementById("modal-body").innerHTML = bodyHtml;
    modal.classList.remove("hidden");
  }

  function closeModal() {
    const modal = document.getElementById("modal-overlay");
    if (modal) modal.classList.add("hidden");
  }

  function showToast(msg) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2600);
  }

  /** Efek partikel confetti saat menang */
  function spawnConfetti() {
    const colors = ["#00f5d4", "#f15bb5", "#fee440", "#00bbf9", "#9b5de5"];
    const container = document.createElement("div");
    container.className = "confetti-container";
    for (let i = 0; i < 42; i++) {
      const piece = document.createElement("span");
      piece.className = "confetti-piece";
      piece.style.left = Math.random() * 100 + "vw";
      piece.style.backgroundColor = colors[i % colors.length];
      piece.style.animationDelay = Math.random() * 0.6 + "s";
      piece.style.animationDuration = 1.6 + Math.random() * 1.4 + "s";
      container.appendChild(piece);
    }
    document.body.appendChild(container);
    setTimeout(() => container.remove(), 3500);
  }

  /** Latar belakang partikel cyberpunk di Canvas */
  function initBackgroundCanvas() {
    const canvas = document.getElementById("bg-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let particles = [];

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const count = Math.min(55, Math.floor((canvas.width * canvas.height) / 22000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        r: Math.random() * 2 + 1
      }));
    }

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const isLight = document.body.classList.contains("light-mode");
      ctx.fillStyle = isLight ? "rgba(91, 33, 182, 0.35)" : "rgba(0, 245, 212, 0.45)";

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      });

      requestAnimationFrame(draw);
    }

    window.addEventListener("resize", resize);
    resize();
    draw();
  }

  /** Navigasi Keyboard (A-E dan Enter) */
  function initKeyboardSupport() {
    document.addEventListener("keydown", (e) => {
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;

      const modal = document.getElementById("modal-overlay");
      if (modal && !modal.classList.contains("hidden")) {
        if (e.key === "Escape") closeModal();
        return;
      }

      if (Game.state.screen !== "battle") return;

      const key = e.key.toUpperCase();
      const mapIdx = { A: 0, B: 1, C: 2, D: 3, E: 4, "1": 0, "2": 1, "3": 2, "4": 3, "5": 4 };

      if (!Game.state.answered && key in mapIdx) {
        e.preventDefault();
        Game.submitAnswer(mapIdx[key]);
      } else if (Game.state.answered && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        Game.nextQuestion();
      }
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  return {
    renderScreen,
    renderQuestion,
    updateHUD,
    updateTimerUI,
    updatePowerUpButtons,
    applyFiftyFifty,
    showBossEntrance,
    showAnswerFeedback,
    openHowToModal,
    openLeaderboardModal,
    closeModal,
    showToast,
    initBackgroundCanvas,
    initKeyboardSupport
  };
})();

// Inisialisasi aplikasi saat DOM siap
document.addEventListener("DOMContentLoaded", () => {
  Game.initTheme();
  UI.initBackgroundCanvas();
  UI.initKeyboardSupport();

  const muteBtn = document.getElementById("btn-mute");
  const themeBtn = document.getElementById("btn-theme");

  function syncTopControls() {
    if (muteBtn) {
      const muted = AudioEngine.isMuted();
      muteBtn.textContent = muted ? "🔇" : "🔊";
      muteBtn.setAttribute("aria-label", muted ? "Nyalakan Suara" : "Matikan Suara");
    }
    if (themeBtn) {
      const isLight = document.body.classList.contains("light-mode");
      themeBtn.textContent = isLight ? "🌙" : "☀️";
      themeBtn.setAttribute("aria-label", isLight ? "Mode Gelap" : "Mode Terang");
    }
  }

  if (muteBtn) {
    muteBtn.addEventListener("click", () => {
      AudioEngine.toggleMute();
      syncTopControls();
    });
  }

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      AudioEngine.playClick();
      Game.toggleTheme();
      syncTopControls();
    });
  }

  document.getElementById("modal-close").addEventListener("click", () => {
    AudioEngine.playClick();
    UI.closeModal();
  });

  document.getElementById("modal-overlay").addEventListener("click", (e) => {
    if (e.target.id === "modal-overlay") UI.closeModal();
  });

  syncTopControls();
  UI.renderScreen("start");
});
