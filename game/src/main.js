// main.js — the game itself: state, rules, timer, scoring, flow.
// One clear job: own the state machine and wire scenes, render, audio,
// input and ui together. No drawing code lives here; no DOM lives here
// except through ui.js.

import { SCENES } from './scenes.js';
import {
  FIND_RADIUS,
  FIND_BASE_POINTS,
  COMBO_STEP,
  COMBO_MAX,
  MISS_POINT_PENALTY,
  MISS_TIME_PENALTY_SECONDS,
  CLEAR_TIME_BONUS_PER_SECOND,
  HINTS_PER_LEVEL,
  HINT_COOLDOWN_SECONDS,
  HINT_SHOW_SECONDS,
  MISS_FLASH_SECONDS,
  FOUND_RING_SECONDS,
  BEST_SCORE_KEY,
  DEMO_FROZEN_SECONDS,
} from './config.js';
import { renderPanel, createParticles, spawnFoundBurst, updateParticles } from './render.js';
import * as audio from './audio.js';
import { bindPointer, bindKeyboard, bindEnterToClick } from './input.js';
import * as ui from './ui.js';

const leftCanvas = document.getElementById('panel-left');
const rightCanvas = document.getElementById('panel-right');
const leftCtx = leftCanvas.getContext('2d');
const rightCtx = rightCanvas.getContext('2d');

const params = new URLSearchParams(window.location.search);
const demoMode = params.get('demo'); // 'mid' | 'done' | null
const initialLevel = Math.min(SCENES.length - 1, Math.max(0, Number(params.get('level') || 1) - 1));

function loadBest() {
  try {
    return Number(window.localStorage.getItem(BEST_SCORE_KEY) || 0) || 0;
  } catch {
    return 0;
  }
}

function saveBest(score) {
  try {
    window.localStorage.setItem(BEST_SCORE_KEY, String(score));
  } catch {
    // Storage unavailable (private mode, blocked): the game plays on.
  }
}

const state = {
  phase: 'start',
  levelIndex: 0,
  scene: SCENES[0],
  sceneCount: SCENES.length,
  found: new Map(),
  misses: [],
  particles: createParticles(),
  hint: null,
  hintsLeft: HINTS_PER_LEVEL,
  hintCooldownLeft: 0,
  score: 0,
  combo: 0,
  timeLeft: SCENES[0].timeLimit,
  best: loadBest(),
  totalFound: 0,
  totalMisses: 0,
  totalHints: 0,
  lastTimeBonus: 0,
  foundRingSeconds: FOUND_RING_SECONDS,
  hintShowSeconds: HINT_SHOW_SECONDS,
  missFlashSeconds: MISS_FLASH_SECONDS,
  frozenTimer: false,
  lastTickSecond: -1,
};

function startLevel(index) {
  state.levelIndex = index;
  state.scene = SCENES[index];
  state.found = new Map();
  state.misses = [];
  state.particles = createParticles();
  state.hint = null;
  state.hintsLeft = HINTS_PER_LEVEL;
  state.hintCooldownLeft = 0;
  state.combo = 0;
  state.timeLeft = state.scene.timeLimit;
  state.phase = 'playing';
  state.frozenTimer = demoMode === 'mid';
  if (state.frozenTimer) state.timeLeft = DEMO_FROZEN_SECONDS;
  state.lastTickSecond = -1;
  audio.playLevelStart();
  ui.showOverlay(null);
  ui.updateHud(state);
}

function markFound(diff, now) {
  state.found.set(diff.id, { at: now });
  state.totalFound += 1;
  state.combo += 1;
  const multiplier = Math.min(COMBO_MAX, 1 + (state.combo - 1) * COMBO_STEP);
  const gained = Math.round(FIND_BASE_POINTS * multiplier);
  state.score += gained;
  spawnFoundBurst(state.particles, diff.x, diff.y);
  audio.playFound(state.combo);
  ui.flashMessage(`Ketemu! +${gained}${state.combo > 1 ? ` · Combo ×${state.combo}` : ''}`);
  ui.updateHud(state);
  if (state.found.size === state.scene.diffs.length) levelClear();
}

function levelClear() {
  state.lastTimeBonus = Math.ceil(state.timeLeft) * CLEAR_TIME_BONUS_PER_SECOND;
  state.score += state.lastTimeBonus;
  state.phase = 'clear';
  audio.playLevelClear();
  ui.updateHud(state);
  ui.showLevelClear(state);
}

function nearestUnfound(x, y) {
  let bestDiff = null;
  let bestDist = FIND_RADIUS;
  for (const diff of state.scene.diffs) {
    if (state.found.has(diff.id)) continue;
    const d = Math.hypot(diff.x - x, diff.y - y);
    if (d <= bestDist) {
      bestDist = d;
      bestDiff = diff;
    }
  }
  return bestDiff;
}

function onSpotClick(point, now) {
  if (state.phase !== 'playing') return;
  audio.ensureAudio();
  const diff = nearestUnfound(point.x, point.y);
  if (diff) {
    markFound(diff, now);
    return;
  }
  state.combo = 0;
  state.totalMisses += 1;
  state.score = Math.max(0, state.score - MISS_POINT_PENALTY);
  state.timeLeft = Math.max(0, state.timeLeft - MISS_TIME_PENALTY_SECONDS);
  state.misses.push({ x: point.x, y: point.y, at: now });
  audio.playMiss();
  ui.flashMessage(`Bukan di situ! −${MISS_POINT_PENALTY} poin, −${MISS_TIME_PENALTY_SECONDS} detik`);
  ui.updateHud(state);
}

function useHint(now) {
  if (state.phase !== 'playing') return;
  if (state.hintsLeft <= 0) {
    ui.flashMessage('Hint habis di level ini!');
    return;
  }
  if (state.hintCooldownLeft > 0) {
    ui.flashMessage(`Hint siap lagi dalam ${Math.ceil(state.hintCooldownLeft)} detik`);
    return;
  }
  const remaining = state.scene.diffs.filter((d) => !state.found.has(d.id));
  if (remaining.length === 0) return;
  const diff = remaining[Math.floor(Math.random() * remaining.length)];
  state.hint = { diff, at: now, sceneId: state.scene.id };
  state.hintsLeft -= 1;
  state.totalHints += 1;
  state.hintCooldownLeft = HINT_COOLDOWN_SECONDS;
  audio.playHint();
  ui.flashMessage(`Hint: cari di sekitar lingkaran hijau… (${diff.label})`);
  ui.updateHud(state);
}

function nextLevel() {
  if (state.phase === 'clear') {
    audio.playClick();
    if (state.levelIndex + 1 < SCENES.length) startLevel(state.levelIndex + 1);
    else gameComplete();
  }
}

function gameComplete() {
  state.phase = 'complete';
  if (state.score > state.best) {
    state.best = state.score;
    saveBest(state.score);
  }
  audio.playGameComplete();
  ui.updateHud(state);
  ui.showGameComplete(state);
}

function timeUp() {
  state.phase = 'timeup';
  state.combo = 0;
  audio.playMiss();
  ui.updateHud(state);
  ui.showTimeUp(state);
}

function backToStart() {
  state.phase = 'start';
  audio.playClick();
  ui.updateHud(state);
  ui.showStart(state);
}

function restartLevel() {
  audio.playClick();
  startLevel(state.levelIndex);
}

function onKey(action, value) {
  if (action === 'mute') {
    audio.setMuted(!audio.isMuted());
    document.getElementById('btn-mute').textContent = audio.isMuted() ? 'Suara: Mati (M)' : 'Suara: Nyala (M)';
    return;
  }
  if (action === 'hint') useHint(performance.now() / 1000);
  else if (action === 'restart') restartLevel();
  else if (action === 'next') nextLevel();
  else if (action === 'back') backToStart();
  else if (action === 'level') {
    audio.playClick();
    startLevel(value);
  } else if (action === 'confirm') {
    if (state.phase === 'start') startLevel(initialLevel);
    else if (state.phase === 'clear') nextLevel();
    else if (state.phase === 'complete' || state.phase === 'timeup') backToStart();
  }
}

function bindButtons() {
  const bind = (id, fn) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('click', fn);
  };
  bind('btn-hint', () => useHint(performance.now() / 1000));
  bind('btn-restart', restartLevel);
  bind('btn-mute', () => onKey('mute'));
  bind('btn-start', () => {
    audio.ensureAudio();
    audio.playClick();
    startLevel(initialLevel);
  });
  bind('btn-next', nextLevel);
  bind('btn-again', () => {
    audio.playClick();
    state.score = 0;
    state.totalFound = 0;
    state.totalMisses = 0;
    state.totalHints = 0;
    startLevel(0);
  });
  bind('btn-menu', backToStart);
  bind('btn-retry', () => {
    audio.playClick();
    startLevel(state.levelIndex);
  });
  bind('btn-menu2', backToStart);
  for (let i = 0; i < SCENES.length; i++) {
    const pick = () => {
      audio.ensureAudio();
      audio.playClick();
      startLevel(i);
    };
    bind(`level-card-${i}`, pick);
    const card = document.getElementById(`level-card-${i}`);
    if (card) bindEnterToClick(card, pick);
  }
}

// Demo states for screenshots: ?demo=mid marks the first three
// differences found and freezes the clock; ?demo=done clears the level.
function applyDemoMode() {
  if (demoMode === 'mid') {
    startLevel(initialLevel);
    const now = performance.now() / 1000;
    state.scene.diffs.slice(0, 3).forEach((diff, i) => {
      state.found.set(diff.id, { at: now - (3 - i) * 0.4 });
      state.totalFound += 1;
    });
    state.combo = 3;
    state.score = 340;
    ui.updateHud(state);
  } else if (demoMode === 'done') {
    startLevel(initialLevel);
    const now = performance.now() / 1000;
    for (const diff of state.scene.diffs) state.found.set(diff.id, { at: now - 1 });
    state.totalFound = state.scene.diffs.length;
    state.timeLeft = 87;
    levelClear();
  }
}

let lastTime = performance.now();

function loop(nowMs) {
  const now = nowMs / 1000;
  const dt = Math.min(0.05, (nowMs - lastTime) / 1000);
  lastTime = nowMs;

  if (state.phase === 'playing') {
    if (!state.frozenTimer) {
      state.timeLeft -= dt;
      const whole = Math.ceil(state.timeLeft);
      if (whole <= 10 && whole !== state.lastTickSecond && whole > 0) {
        state.lastTickSecond = whole;
        audio.playTick();
      }
      if (state.timeLeft <= 0) {
        state.timeLeft = 0;
        timeUp();
      }
    }
    if (state.hintCooldownLeft > 0) state.hintCooldownLeft -= dt;
    updateParticles(state.particles, dt);
    ui.updateHud(state);
  } else {
    updateParticles(state.particles, dt);
  }

  renderPanel(leftCtx, state.scene, false, state, now);
  renderPanel(rightCtx, state.scene, true, state, now);
  requestAnimationFrame(loop);
}

function boot() {
  bindButtons();
  bindPointer(leftCanvas, (point) => onSpotClick(point, performance.now() / 1000));
  bindPointer(rightCanvas, (point) => onSpotClick(point, performance.now() / 1000));
  bindKeyboard(onKey);
  if (demoMode === 'mid' || demoMode === 'done') {
    applyDemoMode();
  } else {
    ui.showStart(state);
    ui.updateHud(state);
  }
  requestAnimationFrame(loop);
}

boot();
