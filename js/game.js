/**
 * Logika Utama & State Management untuk "INFORMATIKA QUEST: Selamatkan Server Nusantara!"
 */

const Game = (() => {
  const STORAGE_PROGRESS = "iq_progress_v1";
  const STORAGE_LEADERBOARD = "iq_leaderboard_v1";
  const STORAGE_THEME = "iq_theme_v1";

  const WAKTU_PER_SOAL = 20; // detik
  const WAKTU_DUEL_KILAT = 90; // detik total

  // State utama aplikasi
  const state = {
    screen: "start", // start | map | battle | zoneClear | gameOver | result
    player: {
      nama: "",
      kelas: ""
    },
    mode: "story", // story | practice | duel
    currentZoneId: 1,
    questionsQueue: [],
    currentIndex: 0,
    currentShuffledOptions: [], // [{ label: 'A', text: '...', isCorrect: bool, origKey: 'A' }]
    hp: 3,
    maxHp: 3,
    enemyHp: 4,
    enemyMaxHp: 4,
    isBossPhase: false,
    score: 0,
    sessionScore: 0,
    combo: 0,
    maxComboReached: 0,
    timeLeft: WAKTU_PER_SOAL,
    freezeSeconds: 0,
    timerInterval: null,
    questionStartTime: 0,
    answered: false,
    powerUps: {
      fiftyFifty: 1,
      freezeTime: 1,
      skip: 1
    },
    // Statistik sesi untuk layar hasil akhir
    stats: {
      totalAnswered: 0,
      totalCorrect: 0,
      fastAnswers: 0,
      antiPhishing: false,
      byCategory: {}, // { Dasar: { correct: 0, total: 0 } }
      wrongAnswers: [] // [{ question, userAnswerText, correctAnswerText }]
    },
    progress: loadProgress()
  };

  /** Memuat progres pemain dari localStorage */
  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_PROGRESS);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          unlockedZone: parsed.unlockedZone || 1,
          zoneStars: parsed.zoneStars || {},
          zoneBestScores: parsed.zoneBestScores || {},
          highScore: parsed.highScore || 0
        };
      }
    } catch (e) {
      // Abaikan jika localStorage korup
    }
    return {
      unlockedZone: 1,
      zoneStars: {},
      zoneBestScores: {},
      highScore: 0
    };
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_PROGRESS, JSON.stringify(state.progress));
    } catch (e) {
      // Abaikan error kuota storage
    }
  }

  /** Memuat papan peringkat Top 10 */
  function getLeaderboard() {
    try {
      const raw = localStorage.getItem(STORAGE_LEADERBOARD);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return [];
  }

  function saveToLeaderboard(nama, kelas, skor, rankTitle) {
    if (!nama || skor <= 0) return;
    const board = getLeaderboard();
    board.push({
      nama: nama.trim(),
      kelas: kelas.trim() || "-",
      skor,
      rank: rankTitle,
      tanggal: new Date().toLocaleDateString("id-ID", { day: "2-digit", month: "short" })
    });
    board.sort((a, b) => b.skor - a.skor);
    const top10 = board.slice(0, 10);
    try {
      localStorage.setItem(STORAGE_LEADERBOARD, JSON.stringify(top10));
    } catch (e) {}
  }

  /** Utility mengacak array (Fisher-Yates) */
  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  /** Mengatur data pemain dan masuk ke Peta Dunia */
  function startAdventure(nama, kelas) {
    state.player.nama = nama.trim();
    state.player.kelas = kelas.trim();
    resetSessionStats();
    state.score = 0;
    state.mode = "story";
    state.screen = "map";
    AudioEngine.startMusic();
    UI.renderScreen("map");
  }

  function resetSessionStats() {
    state.stats = {
      totalAnswered: 0,
      totalCorrect: 0,
      fastAnswers: 0,
      antiPhishing: false,
      byCategory: {},
      wrongAnswers: []
    };
    state.maxComboReached = 0;
  }

  /** Memulai zona tertentu pada mode Story */
  function startZone(zoneId) {
    if (zoneId > state.progress.unlockedZone) return;
    clearTimers();

    state.mode = "story";
    state.currentZoneId = zoneId;
    state.hp = state.maxHp;
    state.combo = 0;
    state.sessionScore = 0;
    state.freezeSeconds = 0;
    state.powerUps = { fiftyFifty: 1, freezeTime: 1, skip: 1 };

    const normalQuestions = shuffleArray(
      BANK_SOAL.filter((q) => q.zona === zoneId && !q.isBoss)
    );
    const bossQuestions = BANK_SOAL.filter((q) => q.zona === zoneId && q.isBoss);

    state.questionsQueue = [...normalQuestions, ...bossQuestions];
    state.currentIndex = 0;
    state.enemyMaxHp = normalQuestions.length;
    state.enemyHp = normalQuestions.length;
    state.isBossPhase = false;

    state.screen = "battle";
    UI.renderScreen("battle");
    loadCurrentQuestion();
  }

  /** Memulai Mode Bonus: Latihan Bebas (tanpa timer & tanpa nyawa) */
  function startPracticeMode(nama, kelas) {
    clearTimers();
    state.player.nama = nama.trim() || "Digital Hero";
    state.player.kelas = kelas.trim() || "Latihan";
    resetSessionStats();
    state.mode = "practice";
    state.score = 0;
    state.sessionScore = 0;
    state.combo = 0;
    state.questionsQueue = shuffleArray(BANK_SOAL);
    state.currentIndex = 0;
    state.enemyMaxHp = state.questionsQueue.length;
    state.enemyHp = state.questionsQueue.length;
    state.isBossPhase = false;
    state.powerUps = { fiftyFifty: 1, freezeTime: 0, skip: 1 };

    AudioEngine.startMusic();
    state.screen = "battle";
    UI.renderScreen("battle");
    loadCurrentQuestion();
  }

  /** Memulai Mode Bonus: Duel Kilat (10 soal acak dalam 90 detik total) */
  function startDuelMode(nama, kelas) {
    clearTimers();
    state.player.nama = nama.trim() || "Digital Hero";
    state.player.kelas = kelas.trim() || "Duel";
    resetSessionStats();
    state.mode = "duel";
    state.score = 0;
    state.sessionScore = 0;
    state.combo = 0;
    state.hp = state.maxHp;
    state.questionsQueue = shuffleArray(BANK_SOAL).slice(0, 10);
    state.currentIndex = 0;
    state.enemyMaxHp = 10;
    state.enemyHp = 10;
    state.isBossPhase = false;
    state.timeLeft = WAKTU_DUEL_KILAT;
    state.freezeSeconds = 0;
    state.powerUps = { fiftyFifty: 1, freezeTime: 1, skip: 1 };

    AudioEngine.startMusic();
    state.screen = "battle";
    UI.renderScreen("battle");
    loadCurrentQuestion();
    startDuelTimer();
  }

  /** Memuat soal aktif, mengacak opsi A-E, dan memulai timer */
  function loadCurrentQuestion() {
    const q = state.questionsQueue[state.currentIndex];
    if (!q) {
      finishCurrentRun();
      return;
    }

    state.answered = false;
    state.questionStartTime = Date.now();

    // Cek apakah masuk fase Boss Battle di mode Story
    if (state.mode === "story" && q.isBoss && !state.isBossPhase) {
      state.isBossPhase = true;
      const zona = DATA_ZONA.find((z) => z.id === state.currentZoneId);
      state.enemyMaxHp = zona ? zona.boss.hp : 1;
      state.enemyHp = state.enemyMaxHp;
      AudioEngine.playBossWarning();
      UI.showBossEntrance(zona);
    }

    // Acak urutan opsi A-E dan petakan ke label tampilan A-E
    const origEntries = Object.entries(q.opsi).map(([origKey, text]) => ({
      origKey,
      text,
      isCorrect: origKey === q.kunci
    }));
    const shuffled = shuffleArray(origEntries);
    const labels = ["A", "B", "C", "D", "E"];
    state.currentShuffledOptions = shuffled.map((item, idx) => ({
      label: labels[idx],
      text: item.text,
      isCorrect: item.isCorrect,
      origKey: item.origKey,
      eliminated: false
    }));

    UI.renderQuestion(q, state.currentShuffledOptions);

    if (state.mode === "story") {
      state.timeLeft = WAKTU_PER_SOAL;
      state.freezeSeconds = 0;
      startQuestionTimer();
    } else if (state.mode === "duel") {
      UI.updateTimerUI(state.timeLeft, WAKTU_DUEL_KILAT, state.freezeSeconds > 0);
    } else {
      UI.updateTimerUI(null, null, false);
    }
  }

  function startQuestionTimer() {
    clearTimers();
    UI.updateTimerUI(state.timeLeft, WAKTU_PER_SOAL, false);

    state.timerInterval = setInterval(() => {
      if (state.answered) return;

      if (state.freezeSeconds > 0) {
        state.freezeSeconds--;
        UI.updateTimerUI(state.timeLeft, WAKTU_PER_SOAL, true);
        return;
      }

      state.timeLeft = Math.max(0, state.timeLeft - 1);
      UI.updateTimerUI(state.timeLeft, WAKTU_PER_SOAL, false);

      if (state.timeLeft <= 0) {
        clearTimers();
        handleTimeout();
      }
    }, 1000);
  }

  function startDuelTimer() {
    clearTimers();
    UI.updateTimerUI(state.timeLeft, WAKTU_DUEL_KILAT, false);

    state.timerInterval = setInterval(() => {
      if (state.freezeSeconds > 0) {
        state.freezeSeconds--;
        UI.updateTimerUI(state.timeLeft, WAKTU_DUEL_KILAT, true);
        return;
      }

      state.timeLeft = Math.max(0, state.timeLeft - 1);
      UI.updateTimerUI(state.timeLeft, WAKTU_DUEL_KILAT, false);

      if (state.timeLeft <= 0) {
        clearTimers();
        finishDuelByTimeout();
      }
    }, 1000);
  }

  function clearTimers() {
    if (state.timerInterval) {
      clearInterval(state.timerInterval);
      state.timerInterval = null;
    }
  }

  /** Menangani pilihan jawaban pemain (index 0..4 sesuai tombol A..E) */
  function submitAnswer(optionIndex) {
    if (state.answered) return;
    const chosen = state.currentShuffledOptions[optionIndex];
    if (!chosen || chosen.eliminated) return;

    state.answered = true;
    if (state.mode === "story") clearTimers();

    const q = state.questionsQueue[state.currentIndex];
    const elapsedSec = (Date.now() - state.questionStartTime) / 1000;
    const correctOption = state.currentShuffledOptions.find((o) => o.isCorrect);

    // Catat statistik kategori
    state.stats.totalAnswered++;
    if (!state.stats.byCategory[q.kategori]) {
      state.stats.byCategory[q.kategori] = { correct: 0, total: 0 };
    }
    state.stats.byCategory[q.kategori].total++;

    if (chosen.isCorrect) {
      state.stats.totalCorrect++;
      state.stats.byCategory[q.kategori].correct++;

      if (elapsedSec <= 4.5) {
        state.stats.fastAnswers++;
      }
      if (q.id === 15) {
        state.stats.antiPhishing = true;
      }

      // Hitung combo & skor
      state.combo++;
      if (state.combo > state.maxComboReached) {
        state.maxComboReached = state.combo;
      }
      const multiplier = Math.min(5, state.combo);
      const basePoints = q.isBoss ? 250 : 100;
      const speedBonus = state.mode === "story" ? Math.round(state.timeLeft * 10) : 50;
      const earned = (basePoints + speedBonus) * multiplier;

      state.score += earned;
      state.sessionScore += earned;

      // Kurangi HP musuh
      state.enemyHp = Math.max(0, state.enemyHp - 1);

      if (multiplier >= 2) {
        AudioEngine.playCombo(multiplier);
      } else {
        AudioEngine.playCorrect();
      }

      UI.showAnswerFeedback({
        isCorrect: true,
        chosenIndex: optionIndex,
        correctLabel: correctOption.label,
        earned,
        multiplier,
        penjelasan: q.penjelasan
      });
    } else {
      // Jawaban salah
      state.combo = 0;
      state.stats.wrongAnswers.push({
        question: q,
        userAnswerText: `${chosen.label}. ${chosen.text}`,
        correctAnswerText: `${correctOption.label}. ${correctOption.text}`
      });

      if (state.mode === "story") {
        state.hp = Math.max(0, state.hp - 1);
      }

      AudioEngine.playWrong();
      UI.showAnswerFeedback({
        isCorrect: false,
        chosenIndex: optionIndex,
        correctLabel: correctOption.label,
        earned: 0,
        multiplier: 1,
        penjelasan: q.penjelasan
      });
    }
  }

  /** Waktu habis pada soal mode Story */
  function handleTimeout() {
    if (state.answered) return;
    state.answered = true;

    const q = state.questionsQueue[state.currentIndex];
    const correctOption = state.currentShuffledOptions.find((o) => o.isCorrect);

    state.stats.totalAnswered++;
    if (!state.stats.byCategory[q.kategori]) {
      state.stats.byCategory[q.kategori] = { correct: 0, total: 0 };
    }
    state.stats.byCategory[q.kategori].total++;
    state.stats.wrongAnswers.push({
      question: q,
      userAnswerText: "Waktu habis (tidak menjawab)",
      correctAnswerText: `${correctOption.label}. ${correctOption.text}`
    });

    state.combo = 0;
    state.hp = Math.max(0, state.hp - 1);

    AudioEngine.playWrong();
    UI.showAnswerFeedback({
      isCorrect: false,
      isTimeout: true,
      chosenIndex: -1,
      correctLabel: correctOption.label,
      earned: 0,
      multiplier: 1,
      penjelasan: q.penjelasan
    });
  }

  function finishDuelByTimeout() {
    clearTimers();
    state.answered = true;
    finishCurrentRun();
  }

  /** Melanjutkan ke soal berikutnya atau menyelesaikan zona/game over */
  function nextQuestion() {
    AudioEngine.playClick();

    if (state.mode === "story" && state.hp <= 0) {
      clearTimers();
      AudioEngine.playGameOver();
      state.screen = "gameOver";
      UI.renderScreen("gameOver");
      return;
    }

    state.currentIndex++;
    if (state.currentIndex >= state.questionsQueue.length) {
      finishCurrentRun();
    } else {
      loadCurrentQuestion();
    }
  }

  /** Menggunakan Power-Up (50:50, Waktu Beku, atau Skip) */
  function usePowerUp(type) {
    if (state.answered) return;
    if (!state.powerUps[type] || state.powerUps[type] <= 0) return;

    if (type === "fiftyFifty") {
      const wrongIndices = state.currentShuffledOptions
        .map((opt, idx) => ({ opt, idx }))
        .filter((item) => !item.opt.isCorrect && !item.opt.eliminated);

      if (wrongIndices.length < 2) return;

      const toRemove = shuffleArray(wrongIndices).slice(0, 2);
      toRemove.forEach((item) => {
        state.currentShuffledOptions[item.idx].eliminated = true;
      });
      state.powerUps.fiftyFifty--;
      AudioEngine.playPowerUp();
      UI.applyFiftyFifty(toRemove.map((i) => i.idx));
      UI.updatePowerUpButtons(state.powerUps);
    } else if (type === "freezeTime") {
      if (state.mode === "practice") return;
      state.freezeSeconds += 10;
      state.powerUps.freezeTime--;
      AudioEngine.playPowerUp();
      UI.updateTimerUI(
        state.timeLeft,
        state.mode === "duel" ? WAKTU_DUEL_KILAT : WAKTU_PER_SOAL,
        true
      );
      UI.updatePowerUpButtons(state.powerUps);
    } else if (type === "skip") {
      state.powerUps.skip--;
      state.answered = true;
      if (state.mode === "story") clearTimers();

      const q = state.questionsQueue[state.currentIndex];
      const correctOption = state.currentShuffledOptions.find((o) => o.isCorrect);
      state.enemyHp = Math.max(0, state.enemyHp - 1);

      AudioEngine.playPowerUp();
      UI.updatePowerUpButtons(state.powerUps);
      UI.showAnswerFeedback({
        isCorrect: true,
        isSkipped: true,
        chosenIndex: -1,
        correctLabel: correctOption.label,
        earned: 0,
        multiplier: Math.max(1, state.combo),
        penjelasan: q.penjelasan
      });
    }
  }

  /** Menyelesaikan zona atau mode bonus */
  function finishCurrentRun() {
    clearTimers();

    if (state.mode === "story") {
      // Hitung bintang zona berdasarkan akurasi di zona ini (atau sisa HP + akurasi)
      const zoneQuestionsCount = state.questionsQueue.length;
      const accuracy = zoneQuestionsCount > 0
        ? Math.round((state.stats.totalCorrect / Math.max(1, state.stats.totalAnswered)) * 100)
        : 100;

      // Bintang berdasarkan HP & akurasi
      let stars = 1;
      if (state.hp === 3 && accuracy >= 80) stars = 3;
      else if (state.hp >= 2) stars = 2;

      const prevStars = state.progress.zoneStars[state.currentZoneId] || 0;
      if (stars > prevStars) {
        state.progress.zoneStars[state.currentZoneId] = stars;
      }
      const prevBest = state.progress.zoneBestScores[state.currentZoneId] || 0;
      if (state.sessionScore > prevBest) {
        state.progress.zoneBestScores[state.currentZoneId] = state.sessionScore;
      }
      if (state.score > state.progress.highScore) {
        state.progress.highScore = state.score;
      }

      if (state.currentZoneId >= state.progress.unlockedZone && state.currentZoneId < 4) {
        state.progress.unlockedZone = state.currentZoneId + 1;
      }
      saveProgress();

      if (state.currentZoneId === 4) {
        // Tamat semua 4 zona!
        const summary = buildResultSummary();
        saveToLeaderboard(state.player.nama, state.player.kelas, state.score, summary.rank.title);
        AudioEngine.playVictory();
        state.screen = "result";
        UI.renderScreen("result", summary);
      } else {
        AudioEngine.playLevelComplete();
        state.screen = "zoneClear";
        UI.renderScreen("zoneClear", { stars, zoneId: state.currentZoneId });
      }
    } else {
      // Mode Latihan Bebas atau Duel Kilat
      const summary = buildResultSummary();
      if (state.mode === "duel") {
        saveToLeaderboard(state.player.nama, state.player.kelas, state.score, summary.rank.title);
      }
      AudioEngine.playVictory();
      state.screen = "result";
      UI.renderScreen("result", summary);
    }
  }

  /** Menghitung ringkasan hasil akhir, rank/gelar, dan badge */
  function buildResultSummary() {
    const total = Math.max(1, state.stats.totalAnswered);
    const accuracy = Math.round((state.stats.totalCorrect / total) * 100);

    let rank = { title: "Newbie Coder", badge: "🌱", desc: "Awal yang bagus! Terus berlatih agar logika informatikamu makin tajam." };
    if (accuracy >= 90) {
      rank = { title: "Tech Legend", badge: "👑", desc: "Luar biasa! Kamu menguasai Server Nusantara seperti arsitek sistem sejati!" };
    } else if (accuracy >= 75) {
      rank = { title: "Senior Dev", badge: "🚀", desc: "Hebat! Kemampuan analisis dan keamanan sibermu sangat solid." };
    } else if (accuracy >= 60) {
      rank = { title: "Junior Dev", badge: "💻", desc: "Mantap! Pondasi informatikamu sudah kuat, tinggal diasah lagi." };
    } else if (accuracy >= 40) {
      rank = { title: "Script Kiddie", badge: "🔧", desc: "Cukup baik! Baca lagi penjelasan di tiap soal agar makin paham." };
    }

    const badges = [];
    if (state.stats.fastAnswers >= 1) {
      badges.push({ ikon: "⚡", nama: "Si Paling Cepat", desc: "Menjawab soal di bawah 4,5 detik" });
    }
    if (state.maxComboReached >= 5) {
      badges.push({ ikon: "🔥", nama: "Combo x5", desc: "Mencapai multiplier kombo maksimal x5" });
    }
    if (state.stats.wrongAnswers.length === 0 && state.stats.totalAnswered > 0) {
      badges.push({ ikon: "💎", nama: "Tanpa Salah", desc: "Menyelesaikan misi dengan akurasi 100%" });
    }
    if (state.stats.antiPhishing) {
      badges.push({ ikon: "🛡️", nama: "Anti Phishing", desc: "Berhasil menaklukkan soal keamanan Phishing" });
    }
    if (state.mode === "story" && state.currentZoneId === 4 && state.hp > 0) {
      badges.push({ ikon: "🏆", nama: "Penyelamat Nusantara", desc: "Mengalahkan Glitchzilla di 4 Zona" });
    }

    return {
      score: state.score,
      accuracy,
      totalCorrect: state.stats.totalCorrect,
      totalAnswered: state.stats.totalAnswered,
      rank,
      badges,
      byCategory: state.stats.byCategory,
      wrongAnswers: state.stats.wrongAnswers
    };
  }

  function goToMap() {
    clearTimers();
    state.screen = "map";
    UI.renderScreen("map");
  }

  function goToStart() {
    clearTimers();
    AudioEngine.stopMusic();
    state.screen = "start";
    UI.renderScreen("start");
  }

  function finishStoryEarlyToResult() {
    clearTimers();
    const summary = buildResultSummary();
    if (state.score > 0 && state.player.nama) {
      saveToLeaderboard(state.player.nama, state.player.kelas, state.score, summary.rank.title);
    }
    AudioEngine.playVictory();
    state.screen = "result";
    UI.renderScreen("result", summary);
  }

  function toggleTheme() {
    const isLight = document.body.classList.toggle("light-mode");
    localStorage.setItem(STORAGE_THEME, isLight ? "light" : "dark");
    return isLight;
  }

  function initTheme() {
    const saved = localStorage.getItem(STORAGE_THEME);
    if (saved === "light") {
      document.body.classList.add("light-mode");
    }
  }

  return {
    state,
    getLeaderboard,
    startAdventure,
    startZone,
    startPracticeMode,
    startDuelMode,
    submitAnswer,
    nextQuestion,
    usePowerUp,
    goToMap,
    goToStart,
    finishStoryEarlyToResult,
    toggleTheme,
    initTheme
  };
})();
