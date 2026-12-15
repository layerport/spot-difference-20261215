// ui.js — the HUD and the overlay screens of Senja Spots.
// One clear job: reflect game state into the DOM. It never decides game
// rules; main.js calls it after every state change.

function $(id) {
  return document.getElementById(id);
}

function formatTime(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

export function updateHud(state) {
  const scene = state.scene;
  const remaining = scene.diffs.length - state.found.size;
  $('hud-level').textContent = `${state.levelIndex + 1} · ${scene.name}`;
  $('hud-counter').textContent = `Tersisa ${remaining} / ${scene.diffs.length}`;
  $('hud-found').textContent = `Ditemukan ${state.found.size}`;
  $('hud-time').textContent = formatTime(state.timeLeft);
  $('hud-time').classList.toggle('low', state.timeLeft <= 15 && state.phase === 'playing');
  $('hud-timebar').style.width = `${Math.max(0, (state.timeLeft / scene.timeLimit) * 100)}%`;
  $('hud-timebar').classList.toggle('low', state.timeLeft <= 15);
  $('hud-score').textContent = String(state.score);
  const comboEl = $('hud-combo');
  comboEl.textContent = state.combo > 1 ? `Combo ×${state.combo}` : '';
  comboEl.style.display = state.combo > 1 ? '' : 'none';
  const hints = $('hud-hints');
  hints.textContent = `Hint: ${state.hintsLeft} (H)`;
  hints.classList.toggle('cooling', state.hintCooldownLeft > 0);
  if (state.hintCooldownLeft > 0) {
    hints.textContent = `Hint: ${Math.ceil(state.hintCooldownLeft)} dtk…`;
  }
  const bestEl = $('hud-best');
  bestEl.textContent = state.best > 0 ? `Terbaik: ${state.best}` : '';
  bestEl.style.display = state.best > 0 ? '' : 'none';
}

export function showOverlay(id) {
  for (const overlay of document.querySelectorAll('.overlay')) {
    overlay.classList.add('hidden');
  }
  if (id) $(id).classList.remove('hidden');
}

export function showStart(state) {
  $('start-best').textContent = state.best > 0 ? `Skor terbaikmu: ${state.best}` : 'Belum ada skor — jadilah yang pertama!';
  showOverlay('overlay-start');
}

export function showLevelClear(state) {
  const scene = state.scene;
  $('clear-title').textContent = `${scene.name} selesai!`;
  $('clear-stats').textContent =
    `${state.found.size}/${scene.diffs.length} perbedaan · ` +
    `Bonus waktu +${state.lastTimeBonus} · Skor ${state.score}`;
  $('btn-next').textContent = state.levelIndex + 1 < state.sceneCount ? 'Lanjut (N)' : 'Lihat hasil (N)';
  showOverlay('overlay-clear');
}

export function showGameComplete(state) {
  $('complete-score').textContent = String(state.score);
  $('complete-best').textContent =
    state.score >= state.best && state.score > 0
      ? 'Skor terbaik baru!'
      : `Skor terbaik: ${state.best}`;
  $('complete-detail').textContent =
    `${state.totalFound} perbedaan ditemukan · ${state.totalMisses} klik salah · ` +
    `${state.totalHints} hint dipakai`;
  showOverlay('overlay-complete');
}

export function showTimeUp(state) {
  $('timeup-detail').textContent =
    `${state.scene.name}: ${state.found.size}/${state.scene.diffs.length} ditemukan · Skor ${state.score}`;
  showOverlay('overlay-timeup');
}

export function flashMessage(text) {
  const el = $('flash');
  el.textContent = text;
  el.classList.remove('show');
  void el.offsetWidth;
  el.classList.add('show');
}
