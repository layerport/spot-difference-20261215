// config.js — every tunable number for Senja Spots lives here.
// One clear job: constants only. No logic, no drawing, no state.

export const PANEL_WIDTH = 560;
export const PANEL_HEIGHT = 420;

// A click counts when it lands within this many scene pixels of a
// difference centre. Generous on purpose: the hunt, not the aim, is hard.
export const FIND_RADIUS = 36;

export const FIND_BASE_POINTS = 100;
export const COMBO_STEP = 0.1;
export const COMBO_MAX = 2.0;
export const MISS_POINT_PENALTY = 25;
export const MISS_TIME_PENALTY_SECONDS = 5;
export const CLEAR_TIME_BONUS_PER_SECOND = 5;

export const HINTS_PER_LEVEL = 3;
export const HINT_COOLDOWN_SECONDS = 8;
export const HINT_SHOW_SECONDS = 3;

export const MISS_FLASH_SECONDS = 0.7;
export const FOUND_RING_SECONDS = 0.9;

export const BEST_SCORE_KEY = 'senja-spots-best-score';

// Demo states (for screenshots only) freeze the clock at this time so
// every capture of the same state looks the same.
export const DEMO_FROZEN_SECONDS = 134;
