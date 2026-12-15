// render.js — draws the two panels and every mark on them.
// One clear job: given a scene and the game state, paint both canvases.
// It never owns state; main.js tells it what to show each frame.

import { PANEL_WIDTH, PANEL_HEIGHT } from './config.js';

export function createParticles() {
  return [];
}

export function spawnFoundBurst(particles, x, y) {
  for (let i = 0; i < 14; i++) {
    const angle = (i / 14) * Math.PI * 2;
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * (40 + (i % 5) * 18),
      vy: Math.sin(angle) * (40 + (i % 5) * 18) - 30,
      life: 0.7,
      maxLife: 0.7,
      size: 3 + (i % 3),
      color: ['#ffd76a', '#ff8fb2', '#7ae0c3'][i % 3],
    });
  }
}

export function updateParticles(particles, dt) {
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.life -= dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vy += 140 * dt;
    if (p.life <= 0) particles.splice(i, 1);
  }
}

function drawFoundRing(ctx, diff, age, duration) {
  const t = Math.min(1, age / duration);
  const radius = diff.r * (0.7 + 0.45 * t);
  const alpha = 1 - t * 0.55;
  ctx.save();
  // A soft golden halo behind the ring, so the mark reads even on busy art.
  ctx.globalAlpha = alpha * 0.22;
  ctx.fillStyle = '#ffd76a';
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, radius + 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = '#ffd76a';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, radius, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, radius - 4, 0, Math.PI * 2);
  ctx.stroke();
  // A small check mark inside the ring once it settles.
  if (t > 0.45) {
    ctx.strokeStyle = '#ffd76a';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(diff.x - 8, diff.y);
    ctx.lineTo(diff.x - 2, diff.y + 6);
    ctx.lineTo(diff.x + 9, diff.y - 6);
    ctx.stroke();
  }
  ctx.restore();
}

function drawHintPulse(ctx, diff, now) {
  const pulse = 0.5 + 0.5 * Math.sin(now * 6);
  const radius = diff.r + 4 + pulse * 7;
  ctx.save();
  ctx.globalAlpha = 0.55 + pulse * 0.4;
  ctx.strokeStyle = '#7ae0c3';
  ctx.lineWidth = 4;
  ctx.setLineDash([10, 7]);
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, radius, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function drawMissMark(ctx, x, y, age, duration) {
  const t = Math.min(1, age / duration);
  ctx.save();
  ctx.globalAlpha = 1 - t;
  ctx.strokeStyle = '#ff5a4e';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  const s = 11;
  ctx.beginPath();
  ctx.moveTo(x - s, y - s);
  ctx.lineTo(x + s, y + s);
  ctx.moveTo(x + s, y - s);
  ctx.lineTo(x - s, y + s);
  ctx.stroke();
  ctx.restore();
}

function drawParticles(ctx, particles) {
  for (const p of particles) {
    ctx.save();
    ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

// Paint one panel: the scene (plain or variant), then the found rings,
// the hint pulse, miss flashes and sparkles, in that order.
export function renderPanel(ctx, scene, variant, state, now) {
  ctx.clearRect(0, 0, PANEL_WIDTH, PANEL_HEIGHT);
  scene.draw(ctx, variant);

  for (const diff of scene.diffs) {
    const found = state.found.get(diff.id);
    if (found) drawFoundRing(ctx, diff, now - found.at, state.foundRingSeconds);
  }

  if (state.hint && state.hint.sceneId === scene.id) {
    const age = now - state.hint.at;
    if (age < state.hintShowSeconds) drawHintPulse(ctx, state.hint.diff, now);
  }

  for (const miss of state.misses) {
    const age = now - miss.at;
    if (age < state.missFlashSeconds) drawMissMark(ctx, miss.x, miss.y, age, state.missFlashSeconds);
  }

  drawParticles(ctx, state.particles);
}
