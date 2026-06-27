(() => {
  const COLS = 7;
  const ROWS = 11;
  const RADIUS = 90;
  const DIAMETER = RADIUS * 2;
  const ROW_GAP = 156;
  const TOP = 140;
  const LEFT = 45;
  const HIT_DISTANCE = RADIUS * 1.82;
  const CRITICAL_KILL_COUNT = 8;
  const BOSS_DAMAGE_RADIUS = 650;
  const BOSS_CLEAR_RADIUS = 360;
  const BOSS_COLLISION_RADIUS = 335;
  const MAX_STAGE = 70;
  const DAMAGE_FONT_VERSION = "normal-critical-split-20260621b";
  const TEST_SHOTS_PER_STAGE = 6;
  const SAVE_KEY = "mapleMonsterPopProgress";
  const SETTINGS_KEY = "mapleMonsterPopSettings";
  const MOBILE_FRAME_INTERVAL = 1000 / 30;
  const SPRITE_CACHE_LIMIT = 220;
  const TEXT = {
    ko: {
      hudScore: "점수",
      hudStage: "스테이지",
      hudTarget: "처치",
      hudShots: "발사",
      hudSkill: "스킬",
      tutorialEyebrow: "시작 안내",
      tutorialAim: "드래그로 조준하고 손을 떼면 발사됩니다.",
      tutorialGoal: "같은 몬스터 3개 이상을 맞춰 목표를 채우세요.",
      tutorialStart: "시작",
      score: "점수",
      boss: "보스",
      target: "처치",
      shots: "발사",
      shotUnit: "회",
      skillReady: "준비",
      lowShots: "발사 부족",
      shotsLeft: "회 남음",
    },
    en: {
      hudScore: "Score",
      hudStage: "Stage",
      hudTarget: "Clear",
      hudShots: "Shots",
      hudSkill: "Skill",
      tutorialEyebrow: "Start Guide",
      tutorialAim: "Drag to aim and release to shoot.",
      tutorialGoal: "Match 3+ monsters before shots run out.",
      tutorialStart: "Start",
      score: "Score",
      boss: "Boss",
      target: "Clear",
      shots: "Shots",
      shotUnit: "",
      skillReady: "Ready",
      lowShots: "Low Shots",
      shotsLeft: "shots left",
    },
  };
  const COLORS = ["#8bd84d", "#d6aa71", "#79c94d", "#f08aa8", "#e98135", "#f2a0a0"];
  const PIECES = [
    { name: "Slime", key: "slime", idle: "move" },
    { name: "Snail", key: "snail", idle: "move" },
    { name: "Green Mushroom", key: "green-mushroom", idle: "move" },
    { name: "Ribbon Pig", key: "ribbon-pig", idle: "move" },
    { name: "Orange Mushroom", key: "orange-mushroom", idle: "move" },
    { name: "Pig", key: "pig", idle: "move" },
    { name: "Blue Snail", key: "blue-snail", idle: "move" },
    { name: "Red Snail", key: "red-snail", idle: "move" },
    { name: "Octopus", key: "octopus", idle: "move" },
    { name: "Bubbling", key: "bubbling", idle: "move" },
    { name: "Jr. Necki", key: "jr-necki", idle: "move" },
    { name: "Stump", key: "stump", idle: "move" },
    { name: "Dark Stump", key: "dark-stump", idle: "move" },
    { name: "Axe Stump", key: "axe-stump", idle: "move" },
    { name: "Wild Boar", key: "wild-boar", idle: "move" },
    { name: "Fire Boar", key: "fire-boar", idle: "move" },
    { name: "Horny Mushroom", key: "horny-mushroom", idle: "move" },
    { name: "Zombie Mushroom", key: "zombie-mushroom", idle: "move" },
    { name: "Evil Eye", key: "evil-eye", idle: "move" },
    { name: "Curse Eye", key: "curse-eye", idle: "move" },
    { name: "Cold Eye", key: "cold-eye", idle: "move" },
    { name: "Drake", key: "drake", idle: "move" },
    { name: "Jr. Boogie", key: "jr-boogie", idle: "move" },
    { name: "Wild Cargo", key: "wild-cargo", idle: "move" },
    { name: "Tauromacis", key: "tauromacis", idle: "move" },
    { name: "Taurospear", key: "taurospear", idle: "move" },
    { name: "Jr. Balrog", key: "jr-balrog", idle: "move" },
    { name: "Mano", key: "mano", idle: "move" },
    { name: "Dyle", key: "dyle", idle: "move" },
    { name: "Mushmom", key: "mushmom", idle: "move" },
    { name: "Zombie Mushmom", key: "zombie-mushmom", idle: "move" },
    { name: "Stumpy", key: "stumpy", idle: "move" },
    { name: "Faust", key: "faust", idle: "move" },
    { name: "Red Drake", key: "red-drake", idle: "move" },
    { name: "Ice Drake", key: "ice-drake", idle: "move" },
    { name: "Dark Drake", key: "dark-drake", idle: "move" },
    { name: "Stone Golem", key: "stone-golem", idle: "move" },
    { name: "Dark Stone Golem", key: "dark-stone-golem", idle: "move" },
    { name: "Mixed Golem", key: "mixed-golem", idle: "move" },
  ];
  const PIECE_INDEX = Object.fromEntries(PIECES.map((piece, index) => [piece.key, index + 1]));
  const BOSS_STAGE_KEYS = {
    10: "mano",
    20: "mushmom",
    30: "dyle",
    40: "stumpy",
    50: "faust",
    60: "zombie-mushmom",
    70: "jr-balrog",
  };
  const BOSS_KEYS = new Set(Object.values(BOSS_STAGE_KEYS));
  const STAGE_AREAS = [
    {
      from: 1,
      to: 10,
      name: "Lith Harbor",
      map: "lith-harbor",
      mapFocusX: 2550,
      mapFocusY: 1250,
      mapZoom: 1.05,
      mapOffsetY: 520,
      bgm: "lith-harbor",
      monsters: ["snail", "blue-snail", "red-snail", "slime", "pig", "ribbon-pig"],
    },
    {
      from: 11,
      to: 20,
      name: "Henesys",
      map: "henesys",
      mapFocusX: 3250,
      mapFocusY: 865,
      mapZoom: 1,
      mapOffsetY: 0,
      bgm: "henesys",
      monsters: ["slime", "pig", "ribbon-pig", "orange-mushroom", "green-mushroom", "snail"],
    },
    {
      from: 21,
      to: 30,
      name: "Kerning City",
      map: "kerning-city",
      mapFocusX: 2500,
      mapFocusY: 1050,
      mapZoom: 1,
      mapOffsetY: 0,
      bgm: "kerning-city",
      monsters: ["octopus", "bubbling", "jr-necki", "stump", "axe-stump", "blue-snail"],
    },
    {
      from: 31,
      to: 40,
      name: "Perion",
      map: "perion",
      mapFocusX: 2600,
      mapFocusY: 1050,
      mapZoom: 1,
      mapOffsetY: 0,
      bgm: "perion",
      monsters: ["stump", "dark-stump", "axe-stump", "wild-boar", "fire-boar", "red-snail"],
    },
    {
      from: 41,
      to: 50,
      name: "Ellinia",
      map: "ellinia",
      mapFocusX: 820,
      mapFocusY: 1150,
      mapZoom: 1.35,
      mapOffsetY: 0,
      bgm: "ellinia",
      monsters: ["green-mushroom", "horny-mushroom", "evil-eye", "curse-eye", "jr-boogie", "slime"],
    },
    {
      from: 51,
      to: 60,
      name: "Sleepywood",
      map: "sleepywood",
      mapFocusX: 1000,
      mapFocusY: 920,
      mapZoom: 1,
      mapOffsetY: 0,
      bgm: "sleepywood",
      monsters: ["zombie-mushroom", "horny-mushroom", "evil-eye", "curse-eye", "cold-eye", "drake"],
    },
    {
      from: 61,
      to: 70,
      name: "Cursed Temple",
      map: "cursed-temple",
      mapFocusX: 1110,
      mapFocusY: 1900,
      mapZoom: 1.15,
      mapOffsetY: 0,
      bgm: "cursed-temple",
      monsters: [
        "wild-cargo",
        "red-drake",
        "ice-drake",
        "dark-drake",
        "tauromacis",
        "taurospear",
        "stone-golem",
        "dark-stone-golem",
        "mixed-golem",
      ],
    },
  ];

  const canvas = document.getElementById("game");
  const ctx = canvas.getContext("2d");
  const stageWrap = document.querySelector(".stage-wrap");
  const gamePanel = document.querySelector(".game-panel");
  const nextPreview = document.getElementById("next");
  const bossHud = document.getElementById("bossHud");
  const bossHpFill = document.getElementById("bossHpFill");
  const bossHpText = document.getElementById("bossHpText");
  const gameToast = document.getElementById("gameToast");
  const gameToastTitle = document.getElementById("gameToastTitle");
  const gameToastSubtitle = document.getElementById("gameToastSubtitle");
  const effectLayer = document.getElementById("effectLayer");
  const scoreEl = document.getElementById("score");
  const chainEl = document.getElementById("chain");
  const levelEl = document.getElementById("level");
  const targetEl = document.getElementById("target");
  const shotsLeftEl = document.getElementById("shotsLeft");
  const rankEl = document.getElementById("rank");
  const bestScoreEl = document.getElementById("bestScore");
  const powerEl = document.getElementById("power");
  const areaEl = document.getElementById("area");
  const overlay = document.getElementById("overlay");
  const overlayTitle = document.getElementById("overlayTitle");
  const overlaySubtitle = document.getElementById("overlaySubtitle");
  const overlayButton = document.getElementById("overlayButton");
  const overlayRetryButton = document.getElementById("overlayRetryButton");
  const leaderboardButton = document.getElementById("leaderboardButton");
  const tutorialPanel = document.getElementById("tutorialPanel");
  const tutorialButton = document.getElementById("tutorialButton");
  const languageButtons = document.querySelectorAll("[data-language]");
  const muteButton = document.getElementById("muteButton");
  const pauseButton = document.getElementById("pauseButton");
  const restartButton = document.getElementById("restartButton");

  let grid;
  let shooter;
  let currentColor;
  let nextColor;
  let aimAngle;
  let projectile;
  let score;
  let combo;
  let shots;
  let shotLimit;
  let stage;
  let stageKills;
  let stageTarget;
  let stageScoreStart;
  let stageScoreTarget;
  let bossHp;
  let bossMaxHp;
  let bossHitUntil;
  let lastRank;
  let lowShotsWarned;
  let powerCharge;
  let powerReady;
  let difficulty;
  let currentArea;
  let paused;
  let gameOver;
  let stageTransitioning = false;
  let transitionToken = 0;
  let overlayAction;
  let pendingNextStage;
  let popEffects;
  let deathEffects;
  let scoreEffects;
  let levelUpEffects;
  let popEffectPool = [];
  let deathEffectPool = [];
  let scoreEffectPool = [];
  let levelUpEffectPool = [];
  let projectilePool = [];
  let nextPreviewKey = "";
  let bossHudState = { visible: false, ratio: -1, text: "", hit: false };
  let spriteCache = new Map();
  let backgroundCache = { key: "", image: null };
  let toastTimer;
  let currentLanguage = "ko";
  let tutorialVisible = false;
  let pointerDown;
  let pieceFrames;
  let soundBank;
  let levelUpSound;
  let audioContext;
  let damageDigits;
  let mapBackgrounds;
  let levelUpFrames;
  let bgmTracks;
  let activeBgm;
  let progress;
  let muted = false;
  let lastTickTime = performance.now();
  let lastRenderTime = 0;
  let frameStep = 1;

  function areaColorPool() {
    return currentArea?.pieceIds || STAGE_AREAS[0].monsters.map((key) => PIECE_INDEX[key]);
  }

  function boardColorPool() {
    if (!grid) return [];
    const allowed = new Set(areaColorPool());
    const colors = new Set();
    for (let row = 0; row < ROWS; row += 1) {
      for (let col = 0; col < rowLength(row); col += 1) {
        const color = grid[row]?.[col];
        if (color && allowed.has(color)) colors.add(color);
      }
    }
    return [...colors];
  }

  function randomColor(preferBoard = true) {
    const pool = preferBoard ? boardColorPool() : [];
    const fallback = areaColorPool();
    const choices = pool.length ? pool : fallback;
    return choices[Math.floor(Math.random() * choices.length)];
  }

  function ensurePlayableShooterColors() {
    const pool = boardColorPool();
    if (!pool.length) return;
    if (!pool.includes(currentColor)) currentColor = pool[Math.floor(Math.random() * pool.length)];
    if (!pool.includes(nextColor)) nextColor = pool[Math.floor(Math.random() * pool.length)];
    drawNext();
  }

  function pieceColor(colorIndex) {
    return COLORS[(colorIndex - 1) % COLORS.length];
  }

  function areaForStage(value) {
    return STAGE_AREAS.find((area) => value >= area.from && value <= area.to) || STAGE_AREAS[STAGE_AREAS.length - 1];
  }

  function monsterKeysForStage(area, value) {
    const normalMonsters = area.monsters.filter((key) => !BOSS_KEYS.has(key));
    const extraTypes = Math.floor((value - area.from) / 2);
    const count = Math.min(normalMonsters.length, 6 + Math.max(0, extraTypes));
    return normalMonsters.slice(0, count);
  }

  function difficultyForStage(value) {
    const tier = Math.floor((value - 1) / 10);
    return {
      seedRows: Math.min(8, 4 + tier),
      shotsPerDrop: Math.max(3, 7 - tier),
      projectileSpeed: 44 + tier * 3,
      gameOverPadding: Math.max(2.6, 4.2 - tier * 0.2),
      warningHeight: 165 + tier * 18,
    };
  }

  function targetForStage(value) {
    const tier = Math.floor((value - 1) / 10);
    const step = (value - 1) % 10;
    return 12 + tier * 6 + step * 2;
  }

  function scoreTargetForStage(value) {
    const step = (value - 1) % 10;
    if (step !== 4 && step !== 9) return 0;
    const tier = Math.floor((value - 1) / 10);
    return 700 + tier * 380 + step * 70;
  }

  function isBossStage(value) {
    return value % 10 === 0;
  }

  function bossHpForStage(value) {
    if (!isBossStage(value)) return 0;
    const tier = Math.floor((value - 1) / 10);
    return 18 + tier * 8;
  }

  function bossKeyForStage(value) {
    return BOSS_STAGE_KEYS[value] || null;
  }

  function bossColorIndex() {
    const key = bossKeyForStage(stage);
    return (key && PIECE_INDEX[key]) || currentArea?.pieceIds?.[currentArea.pieceIds.length - 1] || currentColor;
  }

  function shotLimitForStage(value, target) {
    const tier = Math.floor((value - 1) / 10);
    const step = (value - 1) % 10;
    return Math.max(10, Math.ceil(target * (1.35 - tier * 0.05)) + Math.max(0, 8 - step));
  }

  function rankForClear() {
    const remaining = Math.max(0, (shotLimit || 0) - (shots || 0));
    const ratio = shotLimit ? remaining / shotLimit : 0;
    if (ratio >= 0.42) return 3;
    if (ratio >= 0.18) return 2;
    return 1;
  }

  function rankText(rank) {
    return rank ? "★".repeat(rank) + "☆".repeat(3 - rank) : "-";
  }

  function loadProgress() {
    try {
      const parsed = JSON.parse(localStorage.getItem(SAVE_KEY) || "{}");
      progress = parsed && typeof parsed === "object" ? parsed : {};
    } catch {
      progress = {};
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(progress));
    } catch {
      // Some privacy modes can block localStorage.
    }
  }

  function loadSettings() {
    try {
      const parsed = JSON.parse(localStorage.getItem(SETTINGS_KEY) || "{}");
      muted = Boolean(parsed.muted);
      currentLanguage = parsed.language === "en" ? "en" : "ko";
    } catch {
      muted = false;
      currentLanguage = "ko";
    }
    applyMuteState();
    applyLanguage();
  }

  function saveSettings() {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify({ muted, language: currentLanguage }));
    } catch {
      // Some privacy modes can block localStorage.
    }
  }

  function t(key) {
    return TEXT[currentLanguage]?.[key] || TEXT.ko[key] || key;
  }

  function setLanguage(language) {
    currentLanguage = language === "en" ? "en" : "ko";
    applyLanguage();
    saveSettings();
    updateStats();
  }

  function applyLanguage() {
    document.documentElement.lang = currentLanguage;
    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const key = element.dataset.i18n;
      if (key) element.textContent = t(key);
    });
    languageButtons.forEach((button) => {
      const active = button.dataset.language === currentLanguage;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function applyMuteState() {
    if (muteButton) {
      muteButton.textContent = muted ? "×" : "♪";
      muteButton.title = muted ? "Unmute" : "Mute";
      muteButton.setAttribute("aria-label", muted ? "Unmute sound" : "Mute sound");
      muteButton.classList.toggle("muted", muted);
    }
    if (bgmTracks) {
      Object.values(bgmTracks).forEach((audio) => {
        audio.muted = muted;
      });
    }
    if (muted && activeBgm) activeBgm.pause();
    if (!muted && activeBgm && currentArea) activeBgm.play().catch(() => {});
  }

  function toggleMute() {
    muted = !muted;
    applyMuteState();
    saveSettings();
  }

  function bestRankForStage(value) {
    return progressEntry(value).rank;
  }

  function progressEntry(value) {
    const raw = progress?.[String(value)];
    if (raw && typeof raw === "object") {
      return {
        rank: Math.max(0, Number(raw.rank || 0)),
        score: Math.max(0, Number(raw.score || 0)),
      };
    }
    return {
      rank: Math.max(0, Number(raw || 0)),
      score: 0,
    };
  }

  function bestScoreForStage(value) {
    return progressEntry(value).score;
  }

  function recordStageResult(value, rank, stagePoints) {
    const key = String(value);
    const current = progressEntry(value);
    const next = {
      rank: Math.max(current.rank, rank),
      score: Math.max(current.score, stagePoints),
    };
    if (next.rank === current.rank && next.score === current.score) return false;
    progress[key] = next;
    saveProgress();
    return true;
  }

  function stageScoreProgress() {
    return Math.max(0, (score || 0) - (stageScoreStart || 0));
  }

  function stageCleared() {
    const killDone = stageKills >= stageTarget;
    const scoreDone = !stageScoreTarget || stageScoreProgress() >= stageScoreTarget;
    const bossDone = !bossMaxHp || bossHp <= 0;
    return killDone && scoreDone && bossDone;
  }

  function targetText() {
    const killText = `${Math.min(stageKills || 0, stageTarget || 0)}/${stageTarget || 0}`;
    const scoreText = stageScoreTarget ? ` ${t("score")} ${Math.min(stageScoreProgress(), stageScoreTarget)}/${stageScoreTarget}` : "";
    const bossText = bossMaxHp ? ` ${t("boss")} ${Math.max(0, bossHp)}/${bossMaxHp}` : "";
    return `${killText}${scoreText}${bossText}`;
  }

  function addPowerCharge(amount) {
    if (!amount || powerReady) return;
    powerCharge += amount;
    if (powerCharge >= 12) {
      powerCharge = 12;
      powerReady = true;
    }
  }

  function acquireProjectile() {
    return projectilePool.pop() || {};
  }

  function releaseProjectile() {
    if (!projectile) return;
    projectilePool.push(projectile);
    projectile = null;
  }

  function acquireEffect(pool) {
    return pool.pop() || {};
  }

  function releaseEffect(active, pool, index) {
    const effect = active[index];
    const last = active.length - 1;
    active[index] = active[last];
    active.pop();
    pool.push(effect);
  }

  function effectLayerPosition(x, y) {
    return {
      left: `${Math.max(2, Math.min(98, (x / canvas.width) * 100))}%`,
      top: `${Math.max(2, Math.min(98, (y / canvas.height) * 100))}%`,
    };
  }

  function removeDomEffect(element, fallbackMs = 1000) {
    if (!element) return;
    const remove = () => element.remove();
    element.addEventListener("animationend", remove, { once: true });
    window.setTimeout(remove, fallbackMs);
  }

  function addDomDamageNumber(x, y, text, type = "normal") {
    if (!effectLayer) return false;
    const popup = document.createElement("div");
    const safeType = type === "critical" ? "critical" : "normal";
    popup.className = `damage-popup ${safeType}`;
    const position = effectLayerPosition(x, y);
    popup.style.left = position.left;
    popup.style.top = position.top;
    popup.dataset.type = safeType;

    for (const char of String(text)) {
      if (!/\d/.test(char)) continue;
      const digit = document.createElement("img");
      digit.alt = "";
      digit.decoding = "async";
      digit.draggable = false;
      digit.src = `./assets/damage-font/${safeType}/${char}.png?v=${DAMAGE_FONT_VERSION}`;
      popup.appendChild(digit);
    }
    if (!popup.childElementCount) return false;
    effectLayer.appendChild(popup);
    removeDomEffect(popup, safeType === "critical" ? 980 : 820);
    return true;
  }

  function addDomLevelUp(nextStage) {
    if (!effectLayer) return false;
    const popup = document.createElement("div");
    popup.className = "level-up-popup";
    const effect = document.createElement("img");
    effect.className = "level-up-effect";
    effect.alt = "";
    effect.decoding = "async";
    effect.draggable = false;
    popup.appendChild(effect);
    effectLayer.appendChild(popup);

    let frame = 0;
    const maxFrame = 20;
    const frameMs = 42;
    effect.src = levelUpFrames?.[frame]?.src || `./assets/effects/level-up/${frame}.png`;
    const timer = window.setInterval(() => {
      frame += 1;
      if (frame > maxFrame) {
        window.clearInterval(timer);
        popup.remove();
        return;
      }
      effect.src = levelUpFrames?.[frame]?.src || `./assets/effects/level-up/${frame}.png`;
    }, frameMs);
    window.setTimeout(() => {
      window.clearInterval(timer);
      popup.remove();
    }, 1100);
    return true;
  }

  function resetEffectPools() {
    for (const effect of popEffects || []) popEffectPool.push(effect);
    for (const effect of deathEffects || []) deathEffectPool.push(effect);
    for (const effect of scoreEffects || []) scoreEffectPool.push(effect);
    for (const effect of levelUpEffects || []) levelUpEffectPool.push(effect);
    popEffects = [];
    deathEffects = [];
    scoreEffects = [];
    levelUpEffects = [];
    effectLayer?.replaceChildren();
  }

  function resetTransientObjects() {
    releaseProjectile();
    resetEffectPools();
  }

  function consumePowerShot() {
    if (!powerReady) return false;
    powerReady = false;
    powerCharge = 0;
    return true;
  }

  function damageBoss(amount) {
    if (!bossMaxHp || !amount) return;
    const before = bossHp;
    bossHp = Math.max(0, bossHp - amount);
    if (bossHp < before) {
      bossHitUntil = performance.now() + 420;
      playMonsterSound(bossColorIndex(), "Damage");
    }
  }

  function bossCenter() {
    return {
      x: canvas.width / 2,
      y: TOP + RADIUS + ROW_GAP * 3.25,
    };
  }

  function bossDamageFromCells(cells) {
    if (!bossMaxHp || !cells.length) return 0;
    const center = bossCenter();
    return cells.reduce((damage, cell) => {
      const pixel = cellToPixel(cell.row, cell.col);
      return damage + (Math.hypot(pixel.x - center.x, pixel.y - center.y) <= BOSS_DAMAGE_RADIUS ? 1 : 0);
    }, 0);
  }

  function isBossFootprintCell(row, col) {
    if (!bossMaxHp) return false;
    const center = bossCenter();
    const pixel = cellToPixel(row, col);
    return Math.hypot(pixel.x - center.x, pixel.y - center.y) < BOSS_CLEAR_RADIUS;
  }

  function bounceProjectileOffBoss() {
    if (!bossMaxHp || bossHp <= 0 || !projectile) return;
    if (projectile.bossBounceCooldown > 0) {
      projectile.bossBounceCooldown -= frameStep;
      return;
    }
    const center = bossCenter();
    const dx = projectile.x - center.x;
    const dy = projectile.y - center.y;
    const dist = Math.hypot(dx, dy) || 1;
    if (dist > BOSS_COLLISION_RADIUS) return;

    const nx = dx / dist;
    const ny = dy / dist;
    const incoming = projectile.vx * nx + projectile.vy * ny;
    const speed = Math.hypot(projectile.vx, projectile.vy) || (difficulty?.projectileSpeed || 46);
    projectile.x = center.x + nx * (BOSS_COLLISION_RADIUS + 12);
    projectile.y = center.y + ny * (BOSS_COLLISION_RADIUS + 12);
    if (incoming < 0) {
      projectile.vx -= 2 * incoming * nx;
      projectile.vy -= 2 * incoming * ny;
    }
    const nextSpeed = Math.hypot(projectile.vx, projectile.vy) || 1;
    projectile.vx = (projectile.vx / nextSpeed) * speed;
    projectile.vy = (projectile.vy / nextSpeed) * speed;
    projectile.bossBounceCooldown = 12;
  }

  function gameOverLineY() {
    return shooter.y - RADIUS * (difficulty?.gameOverPadding || 4);
  }

  function warningLineY() {
    return gameOverLineY() - (difficulty?.warningHeight || 180);
  }

  function loadPieceImages() {
    pieceFrames = PIECES.map((piece) => {
      const frames = { stand: [], hit1: [], die1: [] };
      if (piece.idle === "move") frames.move = [];
      for (const anim of Object.keys(frames)) {
        for (let frame = 0; frame < 6; frame += 1) {
          const image = new Image();
          image.alt = `${piece.name} ${anim} ${frame}`;
          image.src = `./assets/monsters/${piece.key}/${anim}-${frame}.png`;
          frames[anim].push(image);
        }
      }
      return frames;
    });
  }

  function loadSounds() {
    soundBank = PIECES.map((piece) => {
      const sounds = {};
      for (const name of ["Damage", "Die"]) {
        const audio = new Audio(`./assets/sounds/${piece.key}/${name}.mp3`);
        audio.preload = "auto";
        audio.volume = name === "Die" ? 0.55 : 0.38;
        sounds[name] = audio;
      }
      return sounds;
    });
    levelUpSound = new Audio("./assets/sounds/system/LevelUp.mp3");
    levelUpSound.preload = "auto";
    levelUpSound.volume = 0.6;
  }

  function loadBgm() {
    bgmTracks = {};
    for (const area of STAGE_AREAS) {
      if (bgmTracks[area.bgm]) continue;
      const audio = new Audio(`./assets/bgm/${area.bgm}.mp3`);
      audio.preload = "auto";
      audio.loop = true;
      audio.volume = 0.28;
      audio.muted = muted;
      bgmTracks[area.bgm] = audio;
    }
  }

  function loadDamageFont() {
    damageDigits = {
      normal: [],
      critical: [],
    };
    for (const type of Object.keys(damageDigits)) {
      for (let digit = 0; digit <= 9; digit += 1) {
        const image = new Image();
        image.alt = `${type} damage ${digit}`;
        image.src = `./assets/damage-font/${type}/${digit}.png?v=${DAMAGE_FONT_VERSION}`;
        damageDigits[type].push(image);
      }
    }
  }

  function loadMapBackground() {
    mapBackgrounds = {};
    for (const area of STAGE_AREAS) {
      if (mapBackgrounds[area.map]) continue;
      const image = new Image();
      image.alt = `${area.name} background`;
      image.src = `./assets/maps/${area.map}.png`;
      mapBackgrounds[area.map] = image;
    }
  }

  function loadLevelUpEffect() {
    levelUpFrames = Array.from({ length: 21 }, (_, frame) => {
      const image = new Image();
      image.decoding = "async";
      image.src = `./assets/effects/level-up/${frame}.png`;
      return image;
    });
  }

  function playAreaBgm() {
    if (muted || !currentArea || !bgmTracks) return;
    const next = bgmTracks[currentArea.bgm];
    if (!next) return;
    if (activeBgm === next) {
      if (next.paused) next.play().catch(() => {});
      return;
    }
    if (activeBgm) {
      activeBgm.pause();
      activeBgm.currentTime = 0;
    }
    activeBgm = next;
    activeBgm.play().catch(() => {});
  }

  function playMonsterSound(colorIndex, name) {
    if (muted) return;
    const audio = soundBank[colorIndex - 1]?.[name];
    if (!audio) return;
    try {
      const sound = audio.cloneNode();
      sound.volume = audio.volume;
      sound.play().catch(() => {});
    } catch {
      // Browsers can block audio before the first user gesture.
    }
  }

  function playClearSound() {
    if (muted) return;
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      audioContext ||= new AudioContextClass();
      if (audioContext.state === "suspended") audioContext.resume().catch(() => {});
      const now = audioContext.currentTime;
      const notes = [659.25, 783.99, 987.77, 1318.51];
      notes.forEach((frequency, index) => {
        const start = now + index * 0.075;
        const osc = audioContext.createOscillator();
        const gain = audioContext.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(frequency, start);
        gain.gain.setValueAtTime(0, start);
        gain.gain.linearRampToValueAtTime(0.18, start + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.28);
        osc.connect(gain);
        gain.connect(audioContext.destination);
        osc.start(start);
        osc.stop(start + 0.32);
      });
    } catch {
      // Audio may be unavailable until the browser receives a user gesture.
    }
  }

  function playLevelUpSound() {
    if (muted) return;
    if (levelUpSound) {
      try {
        const sound = levelUpSound.cloneNode();
        sound.volume = levelUpSound.volume;
        sound.play().catch(() => {});
        return;
      } catch {
        // Fall back to synthesized audio below.
      }
    }
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      audioContext ||= new AudioContextClass();
      if (audioContext.state === "suspended") audioContext.resume().catch(() => {});
      const now = audioContext.currentTime;
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((frequency, index) => {
        const start = now + index * 0.055;
        const osc = audioContext.createOscillator();
        const gain = audioContext.createGain();
        osc.type = "square";
        osc.frequency.setValueAtTime(frequency, start);
        gain.gain.setValueAtTime(0, start);
        gain.gain.linearRampToValueAtTime(0.12, start + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.2);
        osc.connect(gain);
        gain.connect(audioContext.destination);
        osc.start(start);
        osc.stop(start + 0.24);
      });
    } catch {
      // Audio may be unavailable until the browser receives a user gesture.
    }
  }

  function rowLength(row) {
    return COLS;
  }

  function cellToPixel(row, col) {
    return {
      x: LEFT + RADIUS + col * DIAMETER + (row % 2 ? RADIUS : 0),
      y: TOP + RADIUS + row * ROW_GAP,
    };
  }

  function nearestEmptyCell(candidates, x, y) {
    let best = null;
    for (const cell of candidates) {
      if (!cell || grid[cell.row][cell.col]) continue;
      const center = cellToPixel(cell.row, cell.col);
      const dist = (center.x - x) ** 2 + (center.y - y) ** 2;
      if (!best || dist < best.dist) best = { ...cell, dist };
    }
    return best;
  }

  function seededValue(seed) {
    const x = Math.sin(seed * 12.9898) * 43758.5453;
    return x - Math.floor(x);
  }

  function patternedColor(row, col, variant) {
    const pool = currentArea?.pieceIds || STAGE_AREAS[0].monsters.map((key) => PIECE_INDEX[key]);
    if (!pool.length) return 1;
    const index =
      variant === 0
        ? Math.floor((col + Math.floor(row / 2)) / 2)
        : variant === 1
          ? row + Math.floor(col / 2)
          : variant === 2
            ? Math.abs(col - Math.floor(COLS / 2)) + row
            : row * 3 + col * 2;
    return pool[Math.abs(index + stage) % pool.length];
  }

  function shouldSeedCell(row, col, variant, rows) {
    if (row < 2) return true;
    if (variant === 0) return row < rows - 1 || col % 2 === 0;
    if (variant === 1) return col === 1 || col === 5 || row < rows - 2 || seededValue(stage * 31 + row * 7 + col) > 0.28;
    if (variant === 2) return Math.abs(col - 3) <= Math.max(1, rows - row - 1) || seededValue(stage * 43 + row * 9 + col) > 0.46;
    return seededValue(stage * 59 + row * 11 + col * 3) > 0.18;
  }

  function addPatternClusters(rows, variant) {
    const pool = currentArea?.pieceIds || [];
    if (!pool.length) return;
    const clusterCount = Math.min(4, 2 + Math.floor(stage / 18));
    for (let i = 0; i < clusterCount; i += 1) {
      const row = Math.min(rows - 1, 1 + ((stage + i * 2 + variant) % Math.max(1, rows - 1)));
      const col = (stage + i * 3 + variant) % (COLS - 1);
      const color = pool[(i + stage + variant) % pool.length];
      grid[row][col] = color;
      grid[row][col + 1] = color;
    }
  }

  function neighbors(row, col) {
    const even = row % 2 === 0;
    const offsets = even
      ? [
          [0, -1],
          [0, 1],
          [-1, -1],
          [-1, 0],
          [1, -1],
          [1, 0],
        ]
      : [
          [0, -1],
          [0, 1],
          [-1, 0],
          [-1, 1],
          [1, 0],
          [1, 1],
        ];

    return offsets
      .map(([dr, dc]) => ({ row: row + dr, col: col + dc }))
      .filter(({ row: r, col: c }) => r >= 0 && r < ROWS && c >= 0 && c < rowLength(r));
  }

  function seedBoard() {
    grid = Array.from({ length: ROWS }, (_, row) => Array(rowLength(row)).fill(0));
    const rows = difficulty?.seedRows || 5;
    const variant = Math.floor((stage - 1) / 5) % 4;
    for (let row = 0; row < rows; row += 1) {
      for (let col = 0; col < rowLength(row); col += 1) {
        if (!shouldSeedCell(row, col, variant, rows)) continue;
        grid[row][col] = patternedColor(row, col, variant);
      }
    }
    addPatternClusters(rows, variant);
    if (bossMaxHp) {
      clearBossFootprint(rows);
      addBossStageClusters(rows);
    }
  }

  function clearBossFootprint(rows) {
    for (let row = 0; row < rows; row += 1) {
      for (let col = 0; col < rowLength(row); col += 1) {
        if (isBossFootprintCell(row, col)) grid[row][col] = 0;
      }
    }
  }

  function addBossStageClusters(rows) {
    const pool = currentArea?.pieceIds || [];
    if (!pool.length) return;
    const center = bossCenter();
    const candidates = [];
    for (let row = 0; row < rows; row += 1) {
      for (let col = 0; col < rowLength(row); col += 1) {
        const pixel = cellToPixel(row, col);
        const dist = Math.hypot(pixel.x - center.x, pixel.y - center.y);
        if (dist >= BOSS_CLEAR_RADIUS && dist <= BOSS_DAMAGE_RADIUS) candidates.push({ row, col, dist });
      }
    }
    candidates
      .sort((a, b) => a.dist - b.dist)
      .slice(0, Math.min(24, candidates.length))
      .forEach(({ row, col }, index) => {
        const color = pool[(stage + index) % pool.length];
        grid[row][col] = color;
        const pair = neighbors(row, col).find((cell) => !isBossFootprintCell(cell.row, cell.col));
        if (pair && index % 3 === 0) grid[pair.row][pair.col] = color;
      });
  }

  function ensureOpeningColor(colorIndex, minimum = 3) {
    if (!colorIndex) return;
    let count = 0;
    for (let row = 0; row < (difficulty?.seedRows || 5); row += 1) {
      for (let col = 0; col < rowLength(row); col += 1) {
        if (grid[row][col] === colorIndex) count += 1;
      }
    }
    for (let i = count; i < minimum; i += 1) {
      const candidates = [];
      for (let row = 0; row < Math.max(1, difficulty?.seedRows || 5); row += 1) {
        for (let col = 0; col < rowLength(row); col += 1) {
          if (!isBossFootprintCell(row, col)) candidates.push({ row, col });
        }
      }
      const target = candidates[Math.floor(Math.random() * candidates.length)] || { row: 0, col: 0 };
      const { row, col } = target;
      grid[row][col] = colorIndex;
    }
  }

  function setStage(nextStage, reseed = false) {
    const clamped = Math.min(MAX_STAGE, Math.max(1, nextStage));
    const nextArea = areaForStage(clamped);
    const areaChanged = !currentArea || currentArea.name !== nextArea.name;
    stage = clamped;
    difficulty = difficultyForStage(stage);
    shots = 0;
    stageKills = 0;
    stageTarget = targetForStage(stage);
    stageScoreStart = score || 0;
    stageScoreTarget = scoreTargetForStage(stage);
    bossMaxHp = bossHpForStage(stage);
    bossHp = bossMaxHp;
    bossHitUntil = 0;
    shotLimit = shotLimitForStage(stage, stageTarget);
    lastRank = bestRankForStage(stage);
    lowShotsWarned = false;
    currentArea = {
      ...nextArea,
      pieceIds: monsterKeysForStage(nextArea, stage).map((key) => PIECE_INDEX[key]).filter(Boolean),
    };
    document.body.style.backgroundImage = `linear-gradient(180deg, rgba(110, 198, 216, 0.45), rgba(96, 154, 80, 0.35)), url("./assets/maps/${currentArea.map}.png")`;
    if (areaChanged || reseed) {
      resetTransientObjects();
      seedBoard();
      currentColor = randomColor();
      nextColor = randomColor();
      ensureOpeningColor(currentColor);
      ensureOpeningColor(nextColor, 2);
      drawNext();
      playAreaBgm();
      if (stage === 1) addStageStartEffect();
    }
    updateStats();
  }

  function launch() {
    if (tutorialVisible || paused || gameOver || stageTransitioning || projectile) return;
    playAreaBgm();
    const power = consumePowerShot();
    projectile = acquireProjectile();
    projectile.x = shooter.x;
    projectile.y = shooter.y;
    projectile.color = currentColor;
    projectile.power = power;
    projectile.bossBounceCooldown = 0;
    projectile.vx = Math.cos(aimAngle) * (difficulty?.projectileSpeed || 46);
    projectile.vy = Math.sin(aimAngle) * (difficulty?.projectileSpeed || 46);
    currentColor = nextColor;
    nextColor = randomColor();
    drawNext();
  }

  function swapCurrentAndNext() {
    if (tutorialVisible || paused || gameOver || stageTransitioning || projectile) return;
    [currentColor, nextColor] = [nextColor, currentColor];
    ensureOpeningColor(currentColor, 2);
    drawNext();
  }

  function setAimFromPoint(x, y) {
    const dx = x - shooter.x;
    const dy = y - shooter.y;
    let angle = Math.atan2(dy, dx);
    const min = -Math.PI + 0.16;
    const max = -0.16;
    if (angle > max || angle < min) {
      angle = dx < 0 ? min : max;
    }
    aimAngle = angle;
  }

  function canvasPoint(event) {
    const rect = canvas.getBoundingClientRect();
    const source = event.touches ? event.touches[0] || event.changedTouches[0] : event;
    return {
      x: ((source.clientX - rect.left) / rect.width) * canvas.width,
      y: ((source.clientY - rect.top) / rect.height) * canvas.height,
    };
  }

  function fitStageLayout() {
    const viewportHeight = window.visualViewport?.height || window.innerHeight || document.documentElement.clientHeight;
    const viewportWidth = window.visualViewport?.width || window.innerWidth || document.documentElement.clientWidth;
    document.documentElement.style.setProperty("--app-height", `${viewportHeight}px`);
    if (!stageWrap || !gamePanel) return;

    const compact = window.matchMedia?.("(max-width: 760px)").matches || false;
    if (!compact) {
      document.body.dataset.screenProfile = "desktop";
      document.documentElement.style.removeProperty("--stage-aspect");
      gamePanel.style.height = "";
      stageWrap.style.width = "";
      stageWrap.style.height = "";
      return;
    }

    const viewportRatio = viewportHeight / Math.max(1, viewportWidth);
    let screenProfile = "normal";
    let stageAspect = 0.59;
    if (viewportWidth >= 600) {
      screenProfile = "tablet";
      stageAspect = 0.62;
    } else if (viewportRatio < 1.82 || viewportHeight < 720) {
      screenProfile = "short";
      stageAspect = 0.66;
    } else if (viewportRatio > 2.08) {
      screenProfile = "tall";
      stageAspect = 9 / 16;
    }
    document.body.dataset.screenProfile = screenProfile;
    document.documentElement.style.setProperty("--stage-aspect", `${stageAspect}`);

    const bodyStyle = getComputedStyle(document.body);
    const bodyPaddingY = parseFloat(bodyStyle.paddingTop) + parseFloat(bodyStyle.paddingBottom);
    const panelHeight = Math.max(520, viewportHeight - bodyPaddingY);
    gamePanel.style.height = `${panelHeight}px`;
    stageWrap.style.width = "";
    stageWrap.style.height = "";

    const panelStyle = getComputedStyle(gamePanel);
    const paddingX = parseFloat(panelStyle.paddingLeft) + parseFloat(panelStyle.paddingRight);
    const paddingY = parseFloat(panelStyle.paddingTop) + parseFloat(panelStyle.paddingBottom);
    const gap = parseFloat(panelStyle.rowGap || panelStyle.gap) || 0;
    let fixedHeight = 0;
    let childCount = 0;
    for (const child of gamePanel.children) {
      if (child === stageWrap) continue;
      fixedHeight += child.getBoundingClientRect().height;
      childCount += 1;
    }

    const maxStageWidth = Math.max(220, gamePanel.clientWidth - paddingX);
    const availableHeight = Math.max(260, gamePanel.clientHeight - paddingY - fixedHeight - gap * childCount);
    const stageHeight = Math.min(availableHeight, maxStageWidth / stageAspect);
    const stageWidth = Math.min(maxStageWidth, stageHeight * stageAspect);
    stageWrap.style.width = `${Math.floor(stageWidth)}px`;
    stageWrap.style.height = `${Math.floor(stageHeight)}px`;
  }

  function projectileHit() {
    if (projectile.y <= TOP + RADIUS) {
      return { type: "ceiling" };
    }

    let hit = null;
    for (let row = 0; row < ROWS; row += 1) {
      for (let col = 0; col < rowLength(row); col += 1) {
        const color = grid[row][col];
        if (!color) continue;
        const center = cellToPixel(row, col);
        const dist = Math.hypot(projectile.x - center.x, projectile.y - center.y);
        if (dist <= HIT_DISTANCE && (!hit || dist < hit.dist)) {
          hit = { type: "bubble", row, col, dist };
        }
      }
    }

    return hit;
  }

  function attachProjectile(hit) {
    const candidates =
      hit && hit.type === "bubble"
        ? neighbors(hit.row, hit.col)
        : Array.from({ length: rowLength(0) }, (_, col) => ({ row: 0, col }));
    const cell = nearestEmptyCell(candidates, projectile.x, projectile.y);
    if (!cell || grid[cell.row][cell.col]) {
      failStage("Game Over");
      releaseProjectile();
      return;
    }
    if (hit && hit.type === "bubble") {
      playMonsterSound(grid[hit.row][hit.col], "Damage");
    }
    const isPowerShot = projectile.power;
    grid[cell.row][cell.col] = projectile.color;
    releaseProjectile();
    shots += 1;
    const removed = resolveMatches(cell.row, cell.col) + (isPowerShot ? resolvePowerShot(cell.row, cell.col) : 0);
    finishShot(removed);
  }

  function finishMissedProjectile() {
    releaseProjectile();
    shots += 1;
    combo = 0;
    finishShot(0);
  }

  function finishShot(removed) {
    if (removed && stageCleared()) {
      clearStage();
      return;
    }
    if (shots % (difficulty?.shotsPerDrop || TEST_SHOTS_PER_STAGE) === 0) pushRows();
    if (gameOver) return;
    ensurePlayableShooterColors();
    if (!lowShotsWarned && shotLimit - shots <= 3 && !stageCleared()) {
      lowShotsWarned = true;
      addLowShotsEffect();
    }
    if (shots >= shotLimit && !stageCleared()) {
      failStage("Failed");
      updateStats();
      return;
    }
    checkGameOver();
    updateStats();
  }

  function connectedGroup(row, col) {
    const color = grid[row][col];
    const seen = new Set();
    const stack = [{ row, col }];
    seen.add(`${row},${col}`);

    while (stack.length) {
      const cell = stack.pop();
      for (const n of neighbors(cell.row, cell.col)) {
        const key = `${n.row},${n.col}`;
        if (!seen.has(key) && grid[n.row][n.col] === color) {
          seen.add(key);
          stack.push(n);
        }
      }
    }

    return [...seen].map((key) => {
      const [r, c] = key.split(",").map(Number);
      return { row: r, col: c };
    });
  }

  function anchoredCells() {
    const anchored = new Set();
    const stack = [];
    for (let col = 0; col < rowLength(0); col += 1) {
      if (grid[0][col]) {
        stack.push({ row: 0, col });
        anchored.add(`0,${col}`);
      }
    }

    while (stack.length) {
      const cell = stack.pop();
      for (const n of neighbors(cell.row, cell.col)) {
        const key = `${n.row},${n.col}`;
        if (!anchored.has(key) && grid[n.row][n.col]) {
          anchored.add(key);
          stack.push(n);
        }
      }
    }
    return anchored;
  }

  function addPopEffects(cells) {
    const particleCount = window.matchMedia?.("(max-width: 760px)").matches ? 2 : 5;
    for (const { row, col, color } of cells) {
      const center = cellToPixel(row, col);
      for (let i = 0; i < particleCount; i += 1) {
        const effect = acquireEffect(popEffectPool);
        effect.x = center.x;
        effect.y = center.y;
        effect.dx = (Math.random() - 0.5) * 5;
        effect.dy = -2 - Math.random() * 3;
        effect.life = 24 + Math.random() * 10;
        effect.color = color;
        popEffects.push(effect);
      }
    }
  }

  function addDeathEffects(cells) {
    const now = performance.now();
    const played = new Set();
    for (const { row, col, color } of cells) {
      if (!played.has(color)) {
        playMonsterSound(color, "Die");
        played.add(color);
      }
      const center = cellToPixel(row, col);
      const effect = acquireEffect(deathEffectPool);
      effect.x = center.x;
      effect.y = center.y;
      effect.color = color;
      effect.startedAt = now;
      effect.duration = 520;
      deathEffects.push(effect);
    }
  }

  function addScoreEffect(cells, points, critical) {
    if (!cells.length) return;
    const center = cells.reduce(
      (acc, cell) => {
        const pixel = cellToPixel(cell.row, cell.col);
        acc.x += pixel.x;
        acc.y += pixel.y;
        return acc;
      },
      { x: 0, y: 0 },
    );
    const effect = acquireEffect(scoreEffectPool);
    effect.x = center.x / cells.length;
    effect.y = center.y / cells.length;
    effect.text = String(points);
    effect.critical = critical;
    effect.type = critical ? "critical" : "normal";
    effect.life = 64;
    if (!addDomDamageNumber(effect.x, effect.y, effect.text, effect.type)) {
      scoreEffects.push(effect);
    } else {
      scoreEffectPool.push(effect);
    }
  }

  function addLevelUpEffect(nextStage) {
    const effect = acquireEffect(levelUpEffectPool);
    effect.x = canvas.width / 2;
    effect.y = canvas.height * 0.48;
    effect.text = `STAGE ${nextStage}`;
    effect.life = 72;
    if (!addDomLevelUp(nextStage)) {
      levelUpEffects.push(effect);
    } else {
      levelUpEffectPool.push(effect);
    }
    playLevelUpSound();
  }

  function showGameToast(title, subtitle = "", kind = "start", duration = 1200) {
    if (!gameToast || !gameToastTitle || !gameToastSubtitle) return;
    window.clearTimeout(toastTimer);
    gameToastTitle.textContent = title;
    gameToastSubtitle.textContent = subtitle;
    gameToast.dataset.kind = kind;
    gameToast.classList.remove("hidden", "show");
    void gameToast.offsetWidth;
    gameToast.classList.add("show");
    toastTimer = window.setTimeout(() => {
      gameToast.classList.add("hidden");
      gameToast.classList.remove("show");
    }, duration);
  }

  function hideGameToast() {
    window.clearTimeout(toastTimer);
    gameToast?.classList.add("hidden");
    gameToast?.classList.remove("show");
  }

  function showTutorial() {
    if (!tutorialPanel) return;
    tutorialVisible = true;
    hideGameToast();
    applyLanguage();
    tutorialPanel.classList.remove("hidden");
  }

  function hideTutorial() {
    tutorialVisible = false;
    tutorialPanel?.classList.add("hidden");
    saveSettings();
    addStageStartEffect();
  }

  function addClearEffect(clearedStage, rank) {
    showGameToast(`STAGE ${clearedStage} CLEAR`, rankText(rank), "clear", 1400);
  }

  function addStageStartEffect() {
    const shotText = currentLanguage === "ko" ? `${shotLimit}${t("shotUnit")}` : `${shotLimit} shots`;
    showGameToast(`STAGE ${stage}`, `${currentArea?.name || ""} · ${t("target")} ${targetText()} · ${t("shots")} ${shotText}`, "start", 1250);
  }

  function addLowShotsEffect() {
    const remaining = Math.max(0, shotLimit - shots);
    const subtitle = currentLanguage === "ko" ? `${remaining}${t("shotsLeft")}` : `${remaining} ${t("shotsLeft")}`;
    showGameToast(t("lowShots"), subtitle, "warning", 1000);
  }

  function resolveMatches(row, col) {
    const group = connectedGroup(row, col);
    let removed = 0;
    let killed = [];
    let critical = false;

    if (group.length >= 3) {
      killed = group.map((cell) => ({ ...cell, color: grid[cell.row][cell.col] }));
      addDeathEffects(killed);
      addPopEffects(killed);
      for (const cell of group) {
        grid[cell.row][cell.col] = 0;
      }
      removed += group.length;

      const anchored = anchoredCells();
      const floating = [];
      for (let r = 0; r < ROWS; r += 1) {
        for (let c = 0; c < rowLength(r); c += 1) {
          if (grid[r][c] && !anchored.has(`${r},${c}`)) {
            floating.push({ row: r, col: c, color: grid[r][c] });
          }
        }
      }
      addDeathEffects(floating);
      addPopEffects(floating);
      for (const cell of floating) grid[cell.row][cell.col] = 0;
      removed += floating.length;
      killed = [...killed, ...floating];
    }

    if (removed) {
      stageKills += removed;
      damageBoss(bossDamageFromCells(killed));
      addPowerCharge(removed);
      combo += 1;
      const basePoints = removed * 20 * combo;
      critical = removed >= CRITICAL_KILL_COUNT;
      const points = basePoints * (critical ? 2 : 1);
      score += points;
      addScoreEffect(killed, points, critical);
    } else {
      combo = 0;
    }
    updateStats();
    return removed;
  }

  function resolvePowerShot(row, col) {
    const targets = [{ row, col }, ...neighbors(row, col)]
      .filter((cell) => grid[cell.row]?.[cell.col])
      .map((cell) => ({ ...cell, color: grid[cell.row][cell.col] }));
    if (!targets.length) return 0;

    addDeathEffects(targets);
    addPopEffects(targets);
    for (const cell of targets) grid[cell.row][cell.col] = 0;

    const anchored = anchoredCells();
    const floating = [];
    for (let r = 0; r < ROWS; r += 1) {
      for (let c = 0; c < rowLength(r); c += 1) {
        if (grid[r][c] && !anchored.has(`${r},${c}`)) {
          floating.push({ row: r, col: c, color: grid[r][c] });
        }
      }
    }
    addDeathEffects(floating);
    addPopEffects(floating);
    for (const cell of floating) grid[cell.row][cell.col] = 0;

    const removed = targets.length + floating.length;
    stageKills += removed;
    damageBoss(bossDamageFromCells([...targets, ...floating]));
    addPowerCharge(Math.max(0, removed - targets.length));
    const points = removed * 35;
    score += points;
    addScoreEffect([...targets, ...floating], points, removed >= CRITICAL_KILL_COUNT);
    updateStats();
    return removed;
  }

  function clearStage() {
    stageTransitioning = true;
    transitionToken += 1;
    lastRank = rankForClear();
    const shotBonus = Math.max(0, (shotLimit || 0) - (shots || 0)) * 50;
    if (shotBonus) {
      score += shotBonus;
      const effect = acquireEffect(scoreEffectPool);
      effect.x = canvas.width / 2;
      effect.y = canvas.height * 0.52;
      effect.text = String(shotBonus);
      effect.critical = false;
      effect.type = "normal";
      effect.life = 64;
      if (!addDomDamageNumber(effect.x, effect.y, effect.text, "normal")) {
        scoreEffects.push(effect);
      } else {
        scoreEffectPool.push(effect);
      }
    }
    recordStageResult(stage, lastRank, stageScoreProgress());
    if (stage >= MAX_STAGE) {
      addClearEffect(stage, lastRank);
      playClearSound();
      gameOver = true;
      stageTransitioning = false;
      pendingNextStage = null;
      showOverlay("All Clear", "New Game", "new", {
        subtitle: `${score.toLocaleString()} pts · ${rankText(lastRank)}`,
        retry: true,
        leaderboard: true,
      });
      updateStats();
      return;
    }
    pendingNextStage = stage + 1;
    addLevelUpEffect(pendingNextStage);
    updateStats();
    const token = transitionToken;
    window.setTimeout(() => {
      if (token === transitionToken && pendingNextStage && !gameOver) continueAfterClear();
    }, 850);
  }

  function pushRows() {
    const overflow = grid.pop();
    if (overflow.some(Boolean)) {
      failStage("Game Over");
      return;
    }
    const newTop = Array(rowLength(0)).fill(0).map(randomColor);
    grid.unshift(newTop);
    grid = grid.map((row, index) => {
      const needed = rowLength(index);
      return Array.from({ length: needed }, (_, i) => row[i] || 0);
    });
  }

  function checkGameOver() {
    const dangerY = gameOverLineY();
    for (let row = 0; row < ROWS; row += 1) {
      for (let col = 0; col < rowLength(row); col += 1) {
        if (grid[row][col] && cellToPixel(row, col).y >= dangerY) {
          failStage("Game Over");
          return;
        }
      }
    }
  }

  function setOverlayButton(button, visible) {
    button?.classList.toggle("hidden", !visible);
  }

  function showOverlay(title, buttonText, action = "resume", options = {}) {
    overlayAction = action;
    overlayTitle.textContent = title;
    if (overlaySubtitle) {
      overlaySubtitle.textContent = options.subtitle || "";
      overlaySubtitle.classList.toggle("hidden", !options.subtitle);
    }
    overlayButton.textContent = buttonText;
    setOverlayButton(overlayRetryButton, Boolean(options.retry));
    setOverlayButton(leaderboardButton, Boolean(options.leaderboard));
    overlay.classList.remove("hidden");
  }

  function hideOverlay() {
    overlay.classList.add("hidden");
  }

  function failStage(title = "Game Over") {
    gameOver = true;
    pendingNextStage = null;
    showOverlay(title, "Try Again", "retry", {
      subtitle: `Stage ${stage} · ${score.toLocaleString()} pts`,
      leaderboard: true,
    });
  }

  function continueAfterClear() {
    if (!pendingNextStage) return;
    stageTransitioning = false;
    const nextStage = pendingNextStage;
    pendingNextStage = null;
    hideOverlay();
    setStage(nextStage, true);
  }

  function retryStage() {
    transitionToken += 1;
    score = stageScoreStart || 0;
    combo = 0;
    resetTransientObjects();
    powerCharge = 0;
    powerReady = false;
    paused = false;
    gameOver = false;
    stageTransitioning = false;
    overlayAction = "resume";
    pendingNextStage = null;
    pointerDown = false;
    hideGameToast();
    hideOverlay();
    pauseButton.textContent = "||";
    setStage(stage, true);
  }

  function togglePause() {
    if (tutorialVisible) return;
    if (gameOver) return;
    if (stageTransitioning) return;
    paused = !paused;
    pauseButton.textContent = paused ? "▶" : "||";
    if (paused) showOverlay("Paused", "Resume", "resume");
    else hideOverlay();
  }

  function updateBossHud() {
    if (bossHud && bossHpFill && bossHpText) {
      const showBoss = Boolean(bossMaxHp && bossHp > 0);
      const ratio = showBoss ? Math.max(0, Math.min(1, bossHp / bossMaxHp)) : 0;
      const text = `${Math.max(0, bossHp)} / ${bossMaxHp || 0}`;
      const hit = performance.now() < bossHitUntil;
      if (bossHudState.visible !== showBoss) {
        bossHud.classList.toggle("hidden", !showBoss);
        bossHudState.visible = showBoss;
      }
      if (Math.abs(bossHudState.ratio - ratio) > 0.001) {
        bossHpFill.style.width = `${ratio * 100}%`;
        bossHudState.ratio = ratio;
      }
      if (bossHudState.text !== text) {
        bossHpText.textContent = text;
        bossHudState.text = text;
      }
      if (bossHudState.hit !== hit) {
        bossHud.classList.toggle("hit", hit);
        bossHudState.hit = hit;
      }
    }
  }

  function updateStats() {
    if (scoreEl) scoreEl.textContent = score.toLocaleString();
    if (chainEl) chainEl.textContent = combo.toString();
    if (levelEl) levelEl.textContent = stage.toString();
    if (targetEl) {
      targetEl.textContent = targetText();
    }
    if (shotsLeftEl) {
      const remainingShots = Math.max(0, (shotLimit || 0) - (shots || 0));
      shotsLeftEl.textContent = currentLanguage === "ko" ? `${remainingShots}${t("shotUnit")}` : String(remainingShots);
      shotsLeftEl.classList.toggle("low", remainingShots <= 3 && !stageCleared());
    }
    if (rankEl) rankEl.textContent = rankText(lastRank);
    if (bestScoreEl) bestScoreEl.textContent = bestScoreForStage(stage).toLocaleString();
    if (powerEl) powerEl.textContent = powerReady ? t("skillReady") : `${Math.floor(((powerCharge || 0) / 12) * 100)}%`;
    if (areaEl) areaEl.textContent = currentArea?.name || "";
    updateBossHud();
  }

  function cachedSprite(image, radius) {
    if (!image || !image.complete || !image.naturalWidth) return null;
    const cacheRadius = Math.round(radius / 12) * 12;
    const naturalMax = Math.max(image.naturalWidth, image.naturalHeight);
    const referenceMax = 58;
    const relative = Math.sqrt(naturalMax / referenceMax);
    const box = cacheRadius * Math.max(1.35, Math.min(2.45, 1.85 * relative));
    const scale = Math.min(box / image.naturalWidth, box / image.naturalHeight);
    const width = image.naturalWidth * scale;
    const height = image.naturalHeight * scale;
    const key = `${image.src}|${cacheRadius}`;
    const cached = spriteCache.get(key);
    if (cached) return cached;

    const outline = Math.max(1.2, width * 0.035);
    const padding = Math.ceil(Math.max(outline * 3, width * 0.14, 12));
    const sprite = document.createElement("canvas");
    sprite.width = Math.ceil(width + padding * 2);
    sprite.height = Math.ceil(height + padding * 2);
    const target = sprite.getContext("2d");
    const x = sprite.width / 2;
    const y = sprite.height / 2;

    drawOutlinedImage(target, image, x, y, width, height);
    const result = { canvas: sprite, width: sprite.width, height: sprite.height };
    spriteCache.set(key, result);
    if (spriteCache.size > SPRITE_CACHE_LIMIT) {
      const oldest = spriteCache.keys().next().value;
      spriteCache.delete(oldest);
    }
    return result;
  }

  function drawOutlinedImage(target, image, x, y, width, height) {
    const outline = Math.max(1.2, width * 0.035);
    target.save();
    target.imageSmoothingEnabled = true;
    target.imageSmoothingQuality = "high";
    target.globalAlpha = 0.72;
    target.filter = "brightness(0) invert(1)";
    for (const [dx, dy] of [
      [-outline, 0],
      [outline, 0],
      [0, -outline],
      [0, outline],
    ]) {
      target.drawImage(image, x - width / 2 + dx, y - height / 2 + dy, width, height);
    }
    target.restore();

    target.save();
    target.imageSmoothingEnabled = true;
    target.imageSmoothingQuality = "high";
    target.shadowColor = "rgba(0, 0, 0, 0.48)";
    target.shadowBlur = Math.max(5, width * 0.08);
    target.shadowOffsetY = Math.max(3, width * 0.05);
    target.drawImage(image, x - width / 2, y - height / 2, width, height);
    target.restore();
  }

  function frameImage(colorIndex, anim, x = 0, y = 0, speed = 90) {
    const piece = PIECES[colorIndex - 1];
    const selectedAnim = anim === "stand" && piece?.idle ? piece.idle : anim;
    const frames = pieceFrames[colorIndex - 1]?.[selectedAnim] || pieceFrames[colorIndex - 1]?.[anim] || [];
    if (!frames.length) return null;
    const offset = Math.floor((x / DIAMETER + y / ROW_GAP + colorIndex) % frames.length);
    const frame = Math.floor(performance.now() / speed + offset) % frames.length;
    return frames[frame];
  }

  function drawMonsterImage(target, image, x, y, radius) {
    const sprite = cachedSprite(image, radius);
    if (!sprite) return false;
    target.drawImage(sprite.canvas, x - sprite.width / 2, y - sprite.height / 2);
    return true;
  }

  function drawBubble(target, x, y, colorIndex, radius = RADIUS, anim = "stand") {
    const color = pieceColor(colorIndex);
    const image = frameImage(colorIndex, anim, x, y);
    target.save();
    if (!drawMonsterImage(target, image, x, y, radius)) {
      target.shadowColor = "rgba(0, 0, 0, 0.32)";
      target.shadowBlur = radius * 0.28;
      target.shadowOffsetY = radius * 0.14;
      target.fillStyle = color;
      target.beginPath();
      target.arc(x, y, radius * 0.7, 0, Math.PI * 2);
      target.fill();
    }
    target.restore();
  }

  function drawPowerAura(x, y, radius) {
    const pulse = 1 + Math.sin(performance.now() / 120) * 0.08;
    ctx.save();
    ctx.globalAlpha = 0.86;
    ctx.strokeStyle = "rgba(255, 221, 62, 0.95)";
    ctx.lineWidth = 13;
    ctx.shadowColor = "rgba(255, 214, 55, 0.9)";
    ctx.shadowBlur = 26;
    ctx.beginPath();
    ctx.arc(x, y, radius * 1.05 * pulse, 0, Math.PI * 2);
    ctx.stroke();
    ctx.lineWidth = 5;
    ctx.strokeStyle = "rgba(255, 255, 230, 0.95)";
    ctx.beginPath();
    ctx.arc(x, y, radius * 0.86 * pulse, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  function drawAim() {
    const endX = shooter.x + Math.cos(aimAngle) * 1040;
    const endY = shooter.y + Math.sin(aimAngle) * 1040;
    const arrowDistance = 1050;
    const arrowX = shooter.x + Math.cos(aimAngle) * arrowDistance;
    const arrowY = shooter.y + Math.sin(aimAngle) * arrowDistance;
    ctx.save();
    ctx.setLineDash([36, 40]);
    ctx.lineCap = "round";
    ctx.lineWidth = 28;
    ctx.strokeStyle = "rgba(0, 0, 0, 0.72)";
    ctx.beginPath();
    ctx.moveTo(shooter.x, shooter.y);
    ctx.lineTo(endX, endY);
    ctx.stroke();
    ctx.lineWidth = 12;
    ctx.strokeStyle = "rgba(255, 245, 92, 0.92)";
    ctx.beginPath();
    ctx.moveTo(shooter.x, shooter.y);
    ctx.lineTo(endX, endY);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.translate(arrowX, arrowY);
    ctx.rotate(aimAngle + Math.PI / 2);
    ctx.fillStyle = "rgba(0, 0, 0, 0.76)";
    ctx.beginPath();
    ctx.moveTo(0, -54);
    ctx.lineTo(48, 42);
    ctx.lineTo(0, 18);
    ctx.lineTo(-48, 42);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "rgba(255, 245, 92, 0.96)";
    ctx.beginPath();
    ctx.moveTo(0, -38);
    ctx.lineTo(31, 28);
    ctx.lineTo(0, 12);
    ctx.lineTo(-31, 28);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawPopEffects() {
    for (let i = popEffects.length - 1; i >= 0; i -= 1) {
      const effect = popEffects[i];
      ctx.save();
      ctx.globalAlpha = Math.max(0, effect.life / 34);
      ctx.fillStyle = pieceColor(effect.color);
      ctx.beginPath();
      ctx.arc(effect.x, effect.y, 4 + (34 - effect.life) * 0.24, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      effect.x += effect.dx * frameStep;
      effect.y += effect.dy * frameStep;
      effect.dy += 0.14 * frameStep;
      effect.life -= frameStep;
      if (effect.life <= 0) releaseEffect(popEffects, popEffectPool, i);
    }
  }

  function drawDeathEffects() {
    const now = performance.now();
    for (let i = deathEffects.length - 1; i >= 0; i -= 1) {
      const effect = deathEffects[i];
      const progress = (now - effect.startedAt) / effect.duration;
      if (progress >= 1) {
        releaseEffect(deathEffects, deathEffectPool, i);
        continue;
      }
      const frames = pieceFrames[effect.color - 1]?.die1 || [];
      const frame = Math.min(frames.length - 1, Math.floor(progress * frames.length));
      const image = frames[frame];
      const y = effect.y - progress * 32;
      ctx.save();
      ctx.globalAlpha = 1 - progress * 0.45;
      ctx.translate(effect.x, y);
      ctx.rotate(Math.sin(progress * Math.PI) * 0.1);
      drawMonsterImage(ctx, image, 0, 0, RADIUS + progress * 32);
      ctx.restore();
    }
  }

  function damageTextWidth(text, type, scale) {
    return [...text].reduce((width, char) => {
      const image = damageDigits[type]?.[Number(char)];
      if (!image || !image.naturalWidth) return width + 10 * scale;
      return width + image.naturalWidth * scale - 2 * scale;
    }, 0);
  }

  function drawDamageNumber(text, x, y, type, scale) {
    let cursor = x - damageTextWidth(text, type, scale) / 2;
    for (const char of text) {
      const image = damageDigits[type]?.[Number(char)];
      if (!image || !image.complete || !image.naturalWidth) {
        cursor += 10 * scale;
        continue;
      }
      const width = image.naturalWidth * scale;
      const height = image.naturalHeight * scale;
      ctx.drawImage(image, cursor, y - height / 2, width, height);
      cursor += width - 2 * scale;
    }
  }

  function drawScoreEffects() {
    for (let i = scoreEffects.length - 1; i >= 0; i -= 1) {
      const effect = scoreEffects[i];
      const progress = 1 - effect.life / 64;
      const y = effect.y - progress * 190;
      const type = effect.type || (effect.critical ? "critical" : "normal");
      ctx.save();
      ctx.globalAlpha = Math.max(0, effect.life / 64);
      ctx.imageSmoothingEnabled = false;
      ctx.shadowColor = type === "critical" ? "rgba(255, 226, 0, 0.9)" : "rgba(0, 0, 0, 0)";
      ctx.shadowBlur = type === "critical" ? 12 : 0;
      const scale = type === "critical" ? 1 + Math.sin(progress * Math.PI) * 0.1 : 0.78;
      ctx.translate(effect.x, y);
      ctx.scale(scale, scale);
      drawDamageNumber(effect.text, 0, 18, type, type === "critical" ? 3.6 : 2.75);
      ctx.restore();
      effect.life -= frameStep;
      if (effect.life <= 0) releaseEffect(scoreEffects, scoreEffectPool, i);
    }
  }

  function drawLevelUpEffects() {
    for (let i = levelUpEffects.length - 1; i >= 0; i -= 1) {
      const effect = levelUpEffects[i];
      const progress = 1 - effect.life / 72;
      ctx.save();
      ctx.globalAlpha = Math.max(0, effect.life / 72);
      ctx.translate(effect.x, effect.y - progress * 90);
      ctx.strokeStyle = "rgba(255, 234, 92, 0.92)";
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.arc(0, 0, 110 + progress * 170, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = "#fff178";
      ctx.font = "900 82px Trebuchet MS, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.shadowColor = "rgba(72, 37, 20, 0.95)";
      ctx.shadowBlur = 0;
      ctx.lineWidth = 12;
      ctx.strokeStyle = "#4a2514";
      ctx.strokeText("LEVEL UP", 0, -28);
      ctx.fillText("LEVEL UP", 0, -28);
      ctx.font = "900 42px Trebuchet MS, sans-serif";
      ctx.strokeText(effect.text, 0, 42);
      ctx.fillText(effect.text, 0, 42);
      ctx.restore();
      effect.life -= frameStep;
      if (effect.life <= 0) releaseEffect(levelUpEffects, levelUpEffectPool, i);
    }
  }

  function renderMapBackground() {
    const mapBackground = currentArea ? mapBackgrounds?.[currentArea.map] : null;
    const key = [
      currentArea?.map || "fallback",
      currentArea?.mapFocusX || 0,
      currentArea?.mapFocusY || 0,
      currentArea?.mapZoom || 1,
      currentArea?.mapOffsetY || 0,
      canvas.width,
      canvas.height,
      mapBackground?.complete && mapBackground?.naturalWidth ? "ready" : "pending",
    ].join("|");
    if (backgroundCache.key === key && backgroundCache.image) return backgroundCache.image;

    const buffer = document.createElement("canvas");
    buffer.width = canvas.width;
    buffer.height = canvas.height;
    const target = buffer.getContext("2d");
    const bg = target.createLinearGradient(0, 0, 0, canvas.height);
    bg.addColorStop(0, "#76d4ef");
    bg.addColorStop(0.55, "#c4ec9b");
    bg.addColorStop(1, "#5f9e55");
    target.fillStyle = bg;
    target.fillRect(0, 0, canvas.width, canvas.height);

    if (!mapBackground || !mapBackground.complete || !mapBackground.naturalWidth) {
      backgroundCache = { key, image: buffer };
      return buffer;
    }

    const sourceHeight = mapBackground.naturalHeight / (currentArea?.mapZoom || 1);
    const sourceWidth = sourceHeight * (canvas.width / canvas.height);
    const focusX = currentArea?.mapFocusX || mapBackground.naturalWidth / 2;
    const focusY = currentArea?.mapFocusY || mapBackground.naturalHeight / 2;
    const sourceX = Math.max(0, Math.min(mapBackground.naturalWidth - sourceWidth, focusX - sourceWidth / 2));
    const sourceY = Math.max(0, Math.min(mapBackground.naturalHeight - sourceHeight, focusY - sourceHeight / 2));
    target.drawImage(
      mapBackground,
      sourceX,
      sourceY,
      sourceWidth,
      sourceHeight,
      0,
      currentArea?.mapOffsetY || 0,
      canvas.width,
      canvas.height,
    );
    target.fillStyle = "rgba(255, 255, 255, 0.2)";
    target.fillRect(0, 0, canvas.width, canvas.height);
    target.fillStyle = "rgba(0, 0, 0, 0.22)";
    target.fillRect(0, 0, canvas.width, canvas.height);
    backgroundCache = { key, image: buffer };
    return buffer;
  }

  function drawMapBackground() {
    const background = renderMapBackground();
    ctx.drawImage(background, 0, 0);
  }

  function drawDangerZones() {
    const warningY = warningLineY();
    const gameOverY = gameOverLineY();

    ctx.save();
    ctx.fillStyle = "rgba(255, 220, 40, 0.16)";
    ctx.fillRect(0, warningY, canvas.width, Math.max(0, gameOverY - warningY));
    ctx.strokeStyle = "rgba(255, 230, 55, 0.95)";
    ctx.lineWidth = 8;
    ctx.setLineDash([34, 24]);
    ctx.beginPath();
    ctx.moveTo(0, warningY);
    ctx.lineTo(canvas.width, warningY);
    ctx.stroke();

    ctx.fillStyle = "rgba(255, 45, 45, 0.13)";
    ctx.fillRect(0, gameOverY, canvas.width, canvas.height - gameOverY);
    ctx.strokeStyle = "rgba(255, 55, 55, 0.98)";
    ctx.lineWidth = 11;
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.moveTo(0, gameOverY);
    ctx.lineTo(canvas.width, gameOverY);
    ctx.stroke();
    ctx.restore();
  }

  function drawBossBlock() {
    if (!bossMaxHp || bossHp <= 0) return;
    const center = bossCenter();
    const bossColor = bossColorIndex();
    const hitActive = performance.now() < bossHitUntil;
    const shakeX = hitActive ? Math.sin(performance.now() / 24) * 24 : 0;
    const shakeY = hitActive ? Math.cos(performance.now() / 31) * 9 : 0;
    const bossRadius = hitActive ? 236 : 220;

    drawBubble(ctx, center.x + shakeX, center.y + 12 + shakeY, bossColor, bossRadius, hitActive ? "hit1" : "stand");

    if (hitActive) {
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      ctx.fillStyle = "rgba(255, 58, 58, 0.24)";
      ctx.beginPath();
      ctx.arc(center.x + shakeX, center.y + 12 + shakeY, bossRadius * 0.95, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    ctx.save();
    ctx.strokeStyle = "rgba(255, 65, 65, 0.58)";
    ctx.lineWidth = 7;
    ctx.setLineDash([26, 22]);
    ctx.beginPath();
    ctx.arc(center.x, center.y, BOSS_DAMAGE_RADIUS, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    updateBossHud();
    drawMapBackground();
    drawDangerZones();

    for (let row = 0; row < ROWS; row += 1) {
      for (let col = 0; col < rowLength(row); col += 1) {
        const center = cellToPixel(row, col);
        if (grid[row][col]) drawBubble(ctx, center.x, center.y, grid[row][col]);
      }
    }

    drawBossBlock();
    drawAim();
    ctx.fillStyle = "rgba(34, 20, 9, 0.86)";
    ctx.beginPath();
    ctx.arc(shooter.x, shooter.y + 44, 144, Math.PI, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(255, 228, 120, 0.85)";
    ctx.lineWidth = 9;
    ctx.stroke();
    if (powerReady) drawPowerAura(shooter.x, shooter.y, RADIUS + 14);
    drawBubble(ctx, shooter.x, shooter.y, currentColor, RADIUS + 2);

    if (projectile) {
      if (projectile.power) drawPowerAura(projectile.x, projectile.y, RADIUS + 12);
      drawBubble(ctx, projectile.x, projectile.y, projectile.color, RADIUS);
    }
    drawDeathEffects();
    drawPopEffects();
    drawScoreEffects();
    drawLevelUpEffects();
  }

  function drawNext() {
    if (!nextPreview || !nextColor) return;
    const piece = PIECES[nextColor - 1];
    const key = piece?.key || "";
    if (key === nextPreviewKey) return;
    nextPreviewKey = key;
    let image = nextPreview.querySelector("img");
    if (!piece) {
      if (image) image.remove();
      return;
    }
    if (!image) {
      image = document.createElement("img");
      nextPreview.appendChild(image);
    }
    image.src = `./assets/monsters/${piece.key}/stand-0.png`;
    image.alt = piece.name;
  }

  function tick() {
    const now = performance.now();
    const isCompactViewport = window.matchMedia?.("(max-width: 760px)").matches || false;
    const targetInterval = isCompactViewport ? MOBILE_FRAME_INTERVAL : 1000 / 60;
    if (now - lastRenderTime < targetInterval) {
      requestAnimationFrame(tick);
      return;
    }
    frameStep = Math.max(0.75, Math.min(2.2, (now - lastTickTime) / (1000 / 60)));
    lastTickTime = now;
    lastRenderTime = now;
    if (!paused && !gameOver && projectile) {
      projectile.x += projectile.vx * frameStep;
      projectile.y += projectile.vy * frameStep;
      if (projectile.x <= LEFT + RADIUS || projectile.x >= canvas.width - LEFT - RADIUS) {
        projectile.vx *= -1;
        projectile.x = Math.max(LEFT + RADIUS, Math.min(canvas.width - LEFT - RADIUS, projectile.x));
      }
      bounceProjectileOffBoss();
      if (projectile && projectile.y > canvas.height + RADIUS * 3) {
        finishMissedProjectile();
      }
      if (projectile) {
        const hit = projectileHit();
        if (hit) attachProjectile(hit);
      }
    }
    draw();
    requestAnimationFrame(tick);
  }

  function newGame() {
    transitionToken += 1;
    shooter = { x: canvas.width / 2, y: canvas.height - 240 };
    aimAngle = -Math.PI / 2;
    resetTransientObjects();
    score = 0;
    combo = 0;
    shots = 0;
    shotLimit = 0;
    stage = 1;
    stageKills = 0;
    stageTarget = 0;
    stageScoreStart = 0;
    stageScoreTarget = 0;
    bossHp = 0;
    bossMaxHp = 0;
    bossHitUntil = 0;
    pendingNextStage = null;
    lastRank = 0;
    lowShotsWarned = false;
    powerCharge = 0;
    powerReady = false;
    paused = false;
    gameOver = false;
    stageTransitioning = false;
    pointerDown = false;
    hideGameToast();
    hideOverlay();
    pauseButton.textContent = "||";
    setStage(1, true);
    showTutorial();
  }

  canvas.addEventListener("pointerdown", (event) => {
    if (tutorialVisible) return;
    pointerDown = true;
    const point = canvasPoint(event);
    setAimFromPoint(point.x, point.y);
  });

  canvas.addEventListener("pointermove", (event) => {
    if (tutorialVisible || !pointerDown) return;
    const point = canvasPoint(event);
    setAimFromPoint(point.x, point.y);
  });

  canvas.addEventListener("pointerup", (event) => {
    if (tutorialVisible) return;
    const point = canvasPoint(event);
    setAimFromPoint(point.x, point.y);
    pointerDown = false;
    launch();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") aimAngle = Math.max(-Math.PI + 0.16, aimAngle - 0.08);
    if (event.key === "ArrowRight") aimAngle = Math.min(-0.16, aimAngle + 0.08);
    if (event.key === "ArrowUp" || event.code === "Space") {
      event.preventDefault();
      launch();
    }
    if (event.key.toLowerCase() === "x") swapCurrentAndNext();
    if (event.key.toLowerCase() === "p") togglePause();
  });

  document.querySelectorAll("[data-action]").forEach((button) => {
    button.addEventListener("click", () => {
      const action = button.dataset.action;
      if (action === "left") aimAngle = Math.max(-Math.PI + 0.16, aimAngle - 0.12);
      if (action === "right") aimAngle = Math.min(-0.16, aimAngle + 0.12);
      if (action === "rotate") launch();
      if (action === "swap") swapCurrentAndNext();
    });
  });

  nextPreview?.addEventListener("click", swapCurrentAndNext);
  languageButtons.forEach((button) => {
    button.addEventListener("click", () => setLanguage(button.dataset.language));
  });
  tutorialButton?.addEventListener("click", hideTutorial);
  muteButton?.addEventListener("click", toggleMute);
  pauseButton.addEventListener("click", togglePause);
  restartButton?.addEventListener("click", newGame);
  overlayButton.addEventListener("click", () => {
    if (overlayAction === "retry") retryStage();
    else if (overlayAction === "new") newGame();
    else if (overlayAction === "next") continueAfterClear();
    else togglePause();
  });
  overlayRetryButton?.addEventListener("click", retryStage);
  leaderboardButton?.addEventListener("click", () => {
    if (typeof window.showLeaderboard === "function") {
      window.showLeaderboard(score, stage);
    }
  });
  window.addEventListener("resize", fitStageLayout);
  window.visualViewport?.addEventListener("resize", fitStageLayout);
  window.visualViewport?.addEventListener("scroll", fitStageLayout);

  window.__leaderboardRetry = () => {
    if (gameOver) retryStage();
    else newGame();
  };

  fitStageLayout();
  loadPieceImages();
  loadSettings();
  loadSounds();
  loadBgm();
  applyMuteState();
  loadDamageFont();
  loadMapBackground();
  loadLevelUpEffect();
  loadProgress();
  newGame();
  requestAnimationFrame(tick);
})();
