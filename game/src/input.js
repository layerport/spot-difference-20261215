// input.js — mouse and keyboard for Senja Spots.
// One clear job: turn raw events into game actions (click a spot, use a
// hint, restart, next level, pick a level, go back). It never owns the
// game state; it calls back into main.js.

import { PANEL_WIDTH, PANEL_HEIGHT } from './config.js';

// Convert a pointer event on a panel canvas into scene coordinates.
export function eventToScenePoint(event, canvas) {
  const rect = canvas.getBoundingClientRect();
  const scaleX = PANEL_WIDTH / rect.width;
  const scaleY = PANEL_HEIGHT / rect.height;
  return {
    x: (event.clientX - rect.left) * scaleX,
    y: (event.clientY - rect.top) * scaleY,
  };
}

export function bindPointer(canvas, onSpotClick) {
  canvas.addEventListener('pointerdown', (event) => {
    event.preventDefault();
    onSpotClick(eventToScenePoint(event, canvas), canvas);
  });
}

export function bindButtons(buttons, actions) {
  for (const [id, handler] of Object.entries(actions)) {
    const el = buttons[id];
    if (el) el.addEventListener('click', handler);
  }
}

// Let a focusable element (level cards) also fire on Enter / Space,
// so keyboard-only players can pick a level without a mouse.
export function bindEnterToClick(el, handler) {
  el.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handler();
    }
  });
}

// Keys: H hint, R restart level, N next level, 1-3 pick a level,
// Esc back to the start screen, M mute, Enter start / continue.
export function bindKeyboard(onKey) {
  window.addEventListener('keydown', (event) => {
    if (event.repeat) return;
    const key = event.key.toLowerCase();
    if (key === 'h') onKey('hint');
    else if (key === 'r') onKey('restart');
    else if (key === 'n') onKey('next');
    else if (key === 'escape') onKey('back');
    else if (key === 'm') onKey('mute');
    else if (key === 'enter') onKey('confirm');
    else if (key === '1' || key === '2' || key === '3') onKey('level', Number(key) - 1);
  });
}
