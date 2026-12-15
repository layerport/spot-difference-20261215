// scenes.js — the three hand-drawn scenes of Senja Spots.
// Each scene is drawn procedurally on a canvas, twice: once plain (left
// panel) and once with every difference applied (right panel). The `v`
// flag flips the differences. Nothing here is random, so both panels
// match pixel for pixel except at the listed difference spots.
//
// A difference entry: { id, x, y, r, label } in scene coordinates
// (560 x 420). Clicks are tested against these circles.

function skyGradient(ctx, stops) {
  const g = ctx.createLinearGradient(0, 0, 0, 420);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 560, 420);
}

function disc(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

function ellipse(ctx, x, y, rx, ry, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
}

function rect(ctx, x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

function cloud(ctx, x, y, scale, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, 16 * scale, 0, Math.PI * 2);
  ctx.arc(x + 18 * scale, y - 6 * scale, 13 * scale, 0, Math.PI * 2);
  ctx.arc(x + 36 * scale, y, 15 * scale, 0, Math.PI * 2);
  ctx.fill();
}

function bird(ctx, x, y, scale, color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.5 * scale;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 9 * scale, y);
  ctx.quadraticCurveTo(x - 3 * scale, y - 7 * scale, x, y);
  ctx.quadraticCurveTo(x + 3 * scale, y - 7 * scale, x + 9 * scale, y);
  ctx.stroke();
}

// ------------------------------------------------------------------
// Scene 1 — Taman Senja (Dusk Garden). 7 differences, 150 seconds.
// A quiet garden as the sun goes down: a pond, an apple tree, a bench
// with a cat, and a paper lantern glowing by the path.
// ------------------------------------------------------------------

export const GARDEN_DIFFS = [
  { id: 'sun-rays', x: 95, y: 75, r: 34, label: 'Sinar matahari' },
  { id: 'bird', x: 330, y: 70, r: 26, label: 'Burung di langit' },
  { id: 'apple', x: 205, y: 192, r: 18, label: 'Apel di pohon' },
  { id: 'tulip', x: 140, y: 375, r: 18, label: 'Warna tulip' },
  { id: 'lantern', x: 470, y: 150, r: 30, label: 'Lentera menyala' },
  { id: 'cat', x: 395, y: 262, r: 28, label: 'Kucing di bangku' },
  { id: 'frog', x: 480, y: 362, r: 22, label: 'Katak di kolam' },
];

export function drawGarden(ctx, v) {
  skyGradient(ctx, [[0, '#ff9a5c'], [0.55, '#c65f8e'], [1, '#5b3a7a']]);

  // Sun low over the hills. Left panel: rays. Right panel: bare disc.
  disc(ctx, 95, 75, 30, '#ffd76a');
  if (!v) {
    ctx.strokeStyle = '#ffd76a';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(95 + Math.cos(a) * 38, 75 + Math.sin(a) * 38);
      ctx.lineTo(95 + Math.cos(a) * 50, 75 + Math.sin(a) * 50);
      ctx.stroke();
    }
  }

  cloud(ctx, 250, 60, 1, 'rgba(255, 220, 200, 0.85)');
  cloud(ctx, 430, 105, 0.8, 'rgba(255, 205, 190, 0.7)');

  // Birds. Left panel: three. Right panel: the middle one is gone.
  bird(ctx, 300, 70, 1, '#3d2b4d');
  if (!v) bird(ctx, 330, 58, 1, '#3d2b4d');
  bird(ctx, 360, 74, 1, '#3d2b4d');

  // Rolling hills.
  ctx.fillStyle = '#4e6b4f';
  ctx.beginPath();
  ctx.moveTo(0, 250);
  ctx.quadraticCurveTo(140, 200, 300, 245);
  ctx.quadraticCurveTo(430, 280, 560, 235);
  ctx.lineTo(560, 420);
  ctx.lineTo(0, 420);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#5d7d55';
  ctx.beginPath();
  ctx.moveTo(0, 300);
  ctx.quadraticCurveTo(180, 260, 360, 300);
  ctx.quadraticCurveTo(470, 325, 560, 300);
  ctx.lineTo(560, 420);
  ctx.lineTo(0, 420);
  ctx.closePath();
  ctx.fill();

  // Pond, bottom right, with lily pads.
  ellipse(ctx, 470, 365, 85, 32, '#3f6d8e');
  ellipse(ctx, 470, 362, 78, 27, '#4d84a8');
  ellipse(ctx, 440, 355, 20, 8, '#4e7d4a');
  ellipse(ctx, 505, 372, 16, 7, '#4e7d4a');
  // Frog on a pad. Left panel only.
  if (!v) {
    disc(ctx, 480, 358, 9, '#69a84f');
    disc(ctx, 476, 350, 3.5, '#ffffff');
    disc(ctx, 484, 350, 3.5, '#ffffff');
    disc(ctx, 476, 350, 1.8, '#222222');
    disc(ctx, 484, 350, 1.8, '#222222');
  }

  // Apple tree, left side.
  rect(ctx, 168, 210, 16, 90, '#6b4a2f');
  disc(ctx, 176, 165, 62, '#3e7a3a');
  disc(ctx, 130, 190, 42, '#4a8a44');
  disc(ctx, 222, 190, 44, '#356b31');
  disc(ctx, 150, 150, 8, '#e05252');
  disc(ctx, 190, 135, 8, '#e05252');
  disc(ctx, 225, 165, 8, '#e05252');
  // One more apple, low on the right branch. Left panel only.
  if (!v) disc(ctx, 205, 192, 8, '#e05252');

  // Stone path.
  ctx.fillStyle = '#cbb59a';
  ctx.beginPath();
  ctx.moveTo(240, 420);
  ctx.lineTo(300, 300);
  ctx.lineTo(340, 300);
  ctx.lineTo(380, 420);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#a98f72';
  ctx.lineWidth = 2;
  for (const [x1, y1, x2, y2] of [[262, 380, 300, 380], [288, 340, 322, 340], [306, 312, 330, 312]]) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }

  // Bench with a cat. Left panel: the cat sits on it.
  rect(ctx, 350, 250, 110, 10, '#7a5230');
  rect(ctx, 350, 228, 110, 8, '#7a5230');
  rect(ctx, 358, 260, 8, 42, '#5d3d22');
  rect(ctx, 444, 260, 8, 42, '#5d3d22');
  rect(ctx, 352, 228, 6, 24, '#5d3d22');
  rect(ctx, 452, 228, 6, 24, '#5d3d22');
  if (!v) {
    ellipse(ctx, 395, 240, 16, 12, '#2f2a33');
    disc(ctx, 408, 226, 8, '#2f2a33');
    ctx.fillStyle = '#2f2a33';
    ctx.beginPath();
    ctx.moveTo(402, 220);
    ctx.lineTo(404, 210);
    ctx.lineTo(408, 219);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(410, 219);
    ctx.lineTo(414, 210);
    ctx.lineTo(416, 220);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#2f2a33';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(382, 244);
    ctx.quadraticCurveTo(372, 232, 380, 224);
    ctx.stroke();
  }

  // Paper lantern on its post. Left: lit warm. Right: dark.
  rect(ctx, 466, 180, 8, 120, '#4a3524');
  if (!v) {
    ctx.fillStyle = 'rgba(255, 190, 90, 0.25)';
    ctx.beginPath();
    ctx.arc(470, 150, 46, 0, Math.PI * 2);
    ctx.fill();
    disc(ctx, 470, 150, 20, '#ffd76a');
  } else {
    disc(ctx, 470, 150, 20, '#8a7a68');
  }
  ctx.strokeStyle = '#4a3524';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(470, 150, 20, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(470, 130);
  ctx.lineTo(470, 122);
  ctx.stroke();

  // Flower bed along the bottom.
  for (const [x, color] of [[60, '#e05252'], [100, '#ff8fb2'], [140, '#e05252'], [180, '#ffb347'], [520, '#ff8fb2']]) {
    ctx.strokeStyle = '#2f6b2f';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x, 405);
    ctx.lineTo(x, 378);
    ctx.stroke();
    // The tulip at x=140 is red on the left, yellow on the right.
    const petal = x === 140 && v ? '#ffd23e' : color;
    disc(ctx, x, 372, 8, petal);
  }
  disc(ctx, 40, 395, 6, '#ffffff');
  disc(ctx, 230, 400, 6, '#ffffff');
  disc(ctx, 545, 398, 6, '#ffffff');
}

// ------------------------------------------------------------------
// Scene 2 — Pelabuhan Pagi (Morning Harbor). 8 differences, 150s.
// A small fishing harbour at sunrise: lighthouse, moored boats,
// crates on the pier, gulls, and a fish jumping in the bay.
// ------------------------------------------------------------------

export const HARBOR_DIFFS = [
  { id: 'beam', x: 85, y: 120, r: 30, label: 'Sorot mercusuar' },
  { id: 'flag', x: 85, y: 52, r: 20, label: 'Warna bendera' },
  { id: 'sail', x: 330, y: 150, r: 26, label: 'Garis layar perahu' },
  { id: 'gull', x: 430, y: 80, r: 24, label: 'Burung camar' },
  { id: 'buoy', x: 490, y: 330, r: 22, label: 'Warna pelampung' },
  { id: 'crate', x: 250, y: 300, r: 24, label: 'Peti di dermaga' },
  { id: 'fish', x: 400, y: 288, r: 22, label: 'Ikan melompat' },
  { id: 'window', x: 85, y: 200, r: 18, label: 'Jendela mercusuar' },
];

function gull(ctx, x, y, scale) {
  bird(ctx, x, y, scale, '#33506b');
}

export function drawHarbor(ctx, v) {
  skyGradient(ctx, [[0, '#bfe3f2'], [0.5, '#e8f3ee'], [1, '#ffd9a0']]);

  // Rising sun, top right.
  disc(ctx, 480, 62, 26, '#ffcf5c');
  ctx.fillStyle = 'rgba(255, 207, 92, 0.3)';
  ctx.beginPath();
  ctx.arc(480, 62, 40, 0, Math.PI * 2);
  ctx.fill();

  cloud(ctx, 200, 55, 1, 'rgba(255, 255, 255, 0.9)');
  cloud(ctx, 360, 95, 0.7, 'rgba(255, 255, 255, 0.8)');

  // Gulls. Left panel: four. Right panel: three.
  gull(ctx, 380, 80, 1);
  gull(ctx, 405, 66, 0.9);
  if (!v) gull(ctx, 430, 82, 1);
  gull(ctx, 455, 68, 0.9);

  // Sea.
  rect(ctx, 0, 240, 560, 180, '#2f7ea8');
  ctx.fillStyle = '#3a90ba';
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.moveTo(20 + i * 110, 285 + (i % 2) * 28);
    ctx.quadraticCurveTo(50 + i * 110, 276 + (i % 2) * 28, 80 + i * 110, 285 + (i % 2) * 28);
    ctx.quadraticCurveTo(110 + i * 110, 294 + (i % 2) * 28, 140 + i * 110, 285 + (i % 2) * 28);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
    ctx.lineWidth = 3;
    ctx.stroke();
  }

  // Lighthouse on the rocks, left.
  ctx.fillStyle = '#5d6b73';
  ctx.beginPath();
  ctx.moveTo(45, 300);
  ctx.lineTo(125, 300);
  ctx.lineTo(115, 250);
  ctx.lineTo(55, 250);
  ctx.closePath();
  ctx.fill();
  rect(ctx, 66, 130, 38, 122, '#f2ede2');
  rect(ctx, 66, 158, 38, 14, '#d84a4a');
  rect(ctx, 66, 196, 38, 14, '#d84a4a');
  rect(ctx, 66, 234, 38, 14, '#d84a4a');
  // Lamp room window: lit on the left, dark on the right.
  rect(ctx, 62, 104, 46, 26, '#33506b');
  disc(ctx, 85, 117, 8, v ? '#33506b' : '#ffe27a');
  rect(ctx, 58, 98, 54, 6, '#33506b');
  // Light beam sweeping right. Left panel only.
  if (!v) {
    ctx.fillStyle = 'rgba(255, 226, 122, 0.28)';
    ctx.beginPath();
    ctx.moveTo(108, 112);
    ctx.lineTo(300, 78);
    ctx.lineTo(300, 138);
    ctx.lineTo(108, 124);
    ctx.closePath();
    ctx.fill();
  }
  // Flag on top: red on the left, blue on the right.
  ctx.strokeStyle = '#33506b';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(85, 98);
  ctx.lineTo(85, 44);
  ctx.stroke();
  ctx.fillStyle = v ? '#3a6fd8' : '#d84a4a';
  ctx.beginPath();
  ctx.moveTo(85, 44);
  ctx.lineTo(112, 51);
  ctx.lineTo(85, 60);
  ctx.closePath();
  ctx.fill();
  // Small round window on the tower: lit left, dark right.
  disc(ctx, 85, 178, 6, v ? '#33506b' : '#ffe27a');

  // Wooden pier across the middle.
  rect(ctx, 140, 268, 420, 14, '#8a6a44');
  rect(ctx, 140, 282, 420, 8, '#75572f');
  for (const x of [170, 240, 310, 380, 450, 520]) {
    rect(ctx, x, 282, 8, 26, '#6b4e2c');
  }

  // Crates stacked on the pier. Left panel: three. Right: two.
  rect(ctx, 220, 236, 32, 32, '#b98a4e');
  rect(ctx, 254, 236, 32, 32, '#a87a3e');
  if (!v) rect(ctx, 237, 204, 32, 32, '#c69a5e');
  ctx.strokeStyle = '#7a5a30';
  ctx.lineWidth = 2;
  ctx.strokeRect(220, 236, 32, 32);
  ctx.strokeRect(254, 236, 32, 32);
  if (!v) ctx.strokeRect(237, 204, 32, 32);

  // First boat, moored right of the pier.
  ctx.fillStyle = '#7a4a2f';
  ctx.beginPath();
  ctx.moveTo(300, 320);
  ctx.lineTo(380, 320);
  ctx.lineTo(365, 344);
  ctx.lineTo(315, 344);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#5d3a22';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(340, 320);
  ctx.lineTo(340, 200);
  ctx.stroke();
  // Sail: a red stripe on the left panel, plain white on the right.
  ctx.fillStyle = '#f7f2e6';
  ctx.beginPath();
  ctx.moveTo(340, 205);
  ctx.lineTo(340, 315);
  ctx.lineTo(285, 315);
  ctx.closePath();
  ctx.fill();
  if (!v) {
    ctx.fillStyle = '#d84a4a';
    ctx.beginPath();
    ctx.moveTo(340, 240);
    ctx.lineTo(340, 258);
    ctx.lineTo(308, 258);
    ctx.closePath();
    ctx.fill();
  }

  // Second boat, smaller, further out.
  ctx.fillStyle = '#3f6d8e';
  ctx.beginPath();
  ctx.moveTo(430, 330);
  ctx.lineTo(500, 330);
  ctx.lineTo(488, 350);
  ctx.lineTo(442, 350);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#2c4f68';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(465, 330);
  ctx.lineTo(465, 250);
  ctx.stroke();
  ctx.fillStyle = '#ffe27a';
  ctx.beginPath();
  ctx.moveTo(465, 255);
  ctx.lineTo(465, 325);
  ctx.lineTo(425, 325);
  ctx.closePath();
  ctx.fill();

  // Buoy bobbing in the bay: orange left, yellow right.
  disc(ctx, 490, 330, 12, v ? '#ffd23e' : '#e86a2c');
  rect(ctx, 486, 312, 8, 8, '#33506b');
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(490, 330, 7, 0.3, Math.PI - 0.3);
  ctx.stroke();

  // A fish jumping out of the water. Left panel only.
  if (!v) {
    ctx.fillStyle = '#e8eef2';
    ctx.beginPath();
    ctx.ellipse(400, 288, 14, 6, -0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(412, 284);
    ctx.lineTo(421, 279);
    ctx.lineTo(420, 290);
    ctx.closePath();
    ctx.fill();
    disc(ctx, 392, 286, 2, '#222222');
    ctx.strokeStyle = '#9fc6dd';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(400, 306, 10, Math.PI * 1.1, Math.PI * 1.9);
    ctx.stroke();
  }
}

// ------------------------------------------------------------------
// Scene 3 — Kafe Malam (Night Café). 10 differences, 180 seconds.
// A little street café after dark: warm windows, a striped awning,
// a bicycle by the door, and a cat asleep on the windowsill.
// ------------------------------------------------------------------

export const CAFE_DIFFS = [
  { id: 'moon', x: 480, y: 60, r: 28, label: 'Bentuk bulan' },
  { id: 'stars', x: 150, y: 55, r: 22, label: 'Bintang di langit' },
  { id: 'awning', x: 280, y: 150, r: 26, label: 'Warna awning' },
  { id: 'cups', x: 200, y: 330, r: 22, label: 'Cangkir di meja' },
  { id: 'cat', x: 350, y: 250, r: 24, label: 'Kucing di jendela' },
  { id: 'clock', x: 470, y: 140, r: 24, label: 'Jarum jam dinding' },
  { id: 'flower', x: 90, y: 330, r: 20, label: 'Bunga di pot' },
  { id: 'menu', x: 520, y: 220, r: 22, label: 'Menu di papan' },
  { id: 'lamp', x: 280, y: 90, r: 24, label: 'Lampu gantung' },
  { id: 'basket', x: 120, y: 360, r: 24, label: 'Keranjang sepeda' },
];

function star(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
    ctx.lineTo(x + Math.cos(a + 0.6) * r * 0.35, y + Math.sin(a + 0.6) * r * 0.35);
  }
  ctx.fill();
}

function cup(ctx, x, y, color) {
  rect(ctx, x, y, 16, 14, color);
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(x + 18, y + 7, 5, -Math.PI / 2, Math.PI / 2);
  ctx.stroke();
  ctx.strokeStyle = '#7a5a30';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x - 2, y + 14);
  ctx.lineTo(x + 18, y + 14);
  ctx.stroke();
}

export function drawCafe(ctx, v) {
  skyGradient(ctx, [[0, '#101736'], [0.6, '#1d2a55'], [1, '#3a2b5c']]);

  // Moon. Left: full. Right: crescent (a dark disc bites into it).
  disc(ctx, 480, 60, 24, '#f2ead0');
  if (v) disc(ctx, 490, 54, 20, '#1d2a55');
  disc(ctx, 470, 52, 3, '#d8cfae');
  disc(ctx, 488, 68, 2.5, '#d8cfae');

  // Stars. Left panel: an extra little cluster near the top left.
  star(ctx, 60, 45, 7, '#fff6c9');
  star(ctx, 110, 80, 5, '#ffffff');
  star(ctx, 210, 40, 6, '#ffffff');
  star(ctx, 320, 70, 5, '#fff6c9');
  star(ctx, 400, 40, 6, '#ffffff');
  if (!v) {
    star(ctx, 145, 50, 6, '#fff6c9');
    star(ctx, 162, 62, 4, '#ffffff');
  }

  // Café building: warm brick facade.
  rect(ctx, 60, 110, 440, 250, '#8a4a3a');
  rect(ctx, 60, 110, 440, 10, '#6e382c');
  // Big front window, warm inside.
  rect(ctx, 90, 140, 180, 130, '#2c2118');
  rect(ctx, 98, 148, 164, 114, '#ffca7a');
  // Shelf and jars inside the window.
  rect(ctx, 98, 200, 164, 6, '#a87a3e');
  rect(ctx, 115, 178, 16, 22, '#c65f5f');
  rect(ctx, 145, 174, 16, 26, '#5f8a4a');
  rect(ctx, 175, 180, 16, 20, '#4a7a9e');
  rect(ctx, 205, 176, 16, 24, '#c69a4a');
  // Cat asleep on the windowsill. Left panel only.
  if (!v) {
    ellipse(ctx, 350, 258, 20, 10, '#3a3230');
    disc(ctx, 366, 250, 8, '#3a3230');
    ctx.fillStyle = '#3a3230';
    ctx.beginPath();
    ctx.moveTo(360, 244);
    ctx.lineTo(362, 236);
    ctx.lineTo(366, 243);
    ctx.closePath();
    ctx.fill();
  }
  // Window frame cross.
  rect(ctx, 176, 148, 6, 114, '#2c2118');
  rect(ctx, 98, 200, 164, 6, '#2c2118');
  // Second window, narrower.
  rect(ctx, 300, 140, 90, 130, '#2c2118');
  rect(ctx, 308, 148, 74, 114, '#ffca7a');
  rect(ctx, 342, 148, 6, 114, '#2c2118');

  // Door on the right with a round window.
  rect(ctx, 420, 170, 60, 100, '#5d3d22');
  disc(ctx, 450, 200, 12, '#ffca7a');
  disc(ctx, 438, 228, 3, '#ffd76a');

  // Striped awning over the window. Stripe colour flips with `v`.
  const stripe = v ? '#3ec6a7' : '#d84a4a';
  for (let i = 0; i < 8; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#f2ead0' : stripe;
    ctx.beginPath();
    ctx.moveTo(80 + i * 25, 128);
    ctx.lineTo(105 + i * 25, 128);
    ctx.lineTo(100 + i * 25, 148);
    ctx.lineTo(75 + i * 25, 148);
    ctx.closePath();
    ctx.fill();
  }
  rect(ctx, 78, 124, 204, 6, '#5d3d22');

  // Hanging lamp above the door. Left: lit. Right: dark.
  ctx.strokeStyle = '#2c2118';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(280, 110);
  ctx.lineTo(280, 82);
  ctx.stroke();
  if (!v) {
    ctx.fillStyle = 'rgba(255, 210, 110, 0.22)';
    ctx.beginPath();
    ctx.arc(280, 92, 34, 0, Math.PI * 2);
    ctx.fill();
    disc(ctx, 280, 92, 10, '#ffd76a');
  } else {
    disc(ctx, 280, 92, 10, '#6b6258');
  }
  ctx.beginPath();
  ctx.moveTo(268, 82);
  ctx.lineTo(292, 82);
  ctx.lineTo(286, 96);
  ctx.lineTo(274, 96);
  ctx.closePath();
  ctx.fillStyle = '#2c2118';
  ctx.fill();

  // Wall clock beside the door. Hands differ between panels.
  disc(ctx, 470, 140, 20, '#f2ead0');
  ctx.strokeStyle = '#2c2118';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(470, 140, 20, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(470, 140);
  ctx.lineTo(470, 128);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(470, 140);
  ctx.lineTo(v ? 480 : 482, v ? 146 : 140);
  ctx.stroke();

  // Menu board by the door. Left: three chalk lines. Right: two.
  rect(ctx, 500, 190, 44, 62, '#2c2118');
  ctx.strokeStyle = '#f2ead0';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(508, 204);
  ctx.lineTo(536, 204);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(508, 218);
  ctx.lineTo(530, 218);
  ctx.stroke();
  if (!v) {
    ctx.beginPath();
    ctx.moveTo(508, 232);
    ctx.lineTo(534, 232);
    ctx.stroke();
  }

  // Cobblestone street.
  rect(ctx, 0, 360, 560, 60, '#3d3a4a');
  ctx.strokeStyle = '#4d4a5e';
  ctx.lineWidth = 2;
  for (let y = 372; y < 420; y += 14) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(560, y);
    ctx.stroke();
  }

  // Outdoor table with cups. Left panel: three cups. Right: two.
  rect(ctx, 190, 318, 70, 8, '#6e4a2c');
  rect(ctx, 222, 326, 6, 34, '#5d3d22');
  cup(ctx, 198, 300, '#f2ead0');
  cup(ctx, 222, 300, '#c65f5f');
  if (!v) cup(ctx, 242, 300, '#5f8a4a');

  // Potted plant by the table. Left: it blooms. Right: leaves only.
  rect(ctx, 76, 330, 28, 26, '#b0563a');
  ctx.strokeStyle = '#3e7a3a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(90, 330);
  ctx.lineTo(90, 306);
  ctx.stroke();
  ellipse(ctx, 82, 314, 10, 5, '#4a8a44');
  ellipse(ctx, 98, 310, 10, 5, '#4a8a44');
  if (!v) disc(ctx, 90, 300, 6, '#ff8fb2');

  // Bicycle leaning by the wall, with a basket. Left panel only.
  ctx.strokeStyle = '#c9c9c9';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(140, 372, 16, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(200, 372, 16, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(140, 372);
  ctx.lineTo(168, 340);
  ctx.lineTo(200, 372);
  ctx.moveTo(168, 340);
  ctx.lineTo(186, 340);
  ctx.lineTo(200, 372);
  ctx.moveTo(186, 340);
  ctx.lineTo(196, 326);
  ctx.stroke();
  if (!v) {
    ctx.strokeStyle = '#8a6a44';
    ctx.lineWidth = 2;
    ctx.strokeRect(104, 344, 20, 16);
    ctx.beginPath();
    ctx.moveTo(108, 344);
    ctx.lineTo(108, 336);
    ctx.lineTo(120, 336);
    ctx.lineTo(120, 344);
    ctx.stroke();
  }
}

// ------------------------------------------------------------------
// The level list, in play order: easy to hard, more differences and
// a longer clock as the scenes get busier.
// ------------------------------------------------------------------

export const SCENES = [
  {
    id: 'garden',
    name: 'Taman Senja',
    subtitle: 'Dusk garden — find 7 differences',
    timeLimit: 150,
    diffs: GARDEN_DIFFS,
    draw: drawGarden,
  },
  {
    id: 'harbor',
    name: 'Pelabuhan Pagi',
    subtitle: 'Morning harbor — find 8 differences',
    timeLimit: 150,
    diffs: HARBOR_DIFFS,
    draw: drawHarbor,
  },
  {
    id: 'cafe',
    name: 'Kafe Malam',
    subtitle: 'Night café — find 10 differences',
    timeLimit: 180,
    diffs: CAFE_DIFFS,
    draw: drawCafe,
  },
];
