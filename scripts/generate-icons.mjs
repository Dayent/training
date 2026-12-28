#!/usr/bin/env node
/**
 * Génère les icônes PNG de la PWA sans dépendance externe.
 * Dessin : carré indigo dégradé, bulle de parole dorée, deux lignes indigo.
 *
 * Usage : npm run icons
 */
import { deflateSync } from 'node:zlib';
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = resolve(__dirname, '..', 'public');

/* ---------- Encodage PNG minimal (RGBA 8 bits) ---------- */

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(buffer) {
  let crc = 0xffffffff;
  for (const byte of buffer) crc = CRC_TABLE[(crc ^ byte) & 0xff] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length);
  const typeBuf = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])));
  return Buffer.concat([length, typeBuf, data, crcBuf]);
}

function encodePng(width, height, rgba) {
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // profondeur
  ihdr[9] = 6; // RGBA
  const stride = width * 4;
  const raw = Buffer.alloc((stride + 1) * height);
  for (let y = 0; y < height; y++) {
    raw[y * (stride + 1)] = 0; // filtre aucun
    rgba.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride);
  }
  return Buffer.concat([
    signature,
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

/* ---------- Formes (SDF) en coordonnées normalisées [0, 1] ---------- */

function sdRoundRect(px, py, cx, cy, hw, hh, r) {
  const dx = Math.abs(px - cx) - (hw - r);
  const dy = Math.abs(py - cy) - (hh - r);
  const outside = Math.hypot(Math.max(dx, 0), Math.max(dy, 0));
  return outside + Math.min(Math.max(dx, dy), 0) - r;
}

function sdCircle(px, py, cx, cy, r) {
  return Math.hypot(px - cx, py - cy) - r;
}

/** Triangle défini par 3 points, signé (négatif à l'intérieur). */
function sdTriangle(px, py, a, b, c) {
  const edges = [
    [a, b],
    [b, c],
    [c, a],
  ];
  let inside = true;
  let distance = Infinity;
  const sign = (p, q) => (px - q[0]) * (p[1] - q[1]) - (p[0] - q[0]) * (py - q[1]);
  const orientation = sign(b, a);
  for (const [p, q] of edges) {
    const s = sign(q, p);
    if (s * orientation < 0) inside = false;
    // distance au segment
    const vx = q[0] - p[0];
    const vy = q[1] - p[1];
    const t = Math.max(0, Math.min(1, ((px - p[0]) * vx + (py - p[1]) * vy) / (vx * vx + vy * vy)));
    distance = Math.min(distance, Math.hypot(px - (p[0] + t * vx), py - (p[1] + t * vy)));
  }
  return inside ? -distance : distance;
}

const COLORS = {
  indigoTop: [36, 53, 127],
  indigoBottom: [19, 29, 79],
  goldTop: [245, 197, 111],
  goldBottom: [224, 161, 46],
  green: [31, 138, 99],
  white: [255, 255, 255],
};

function mix(a, b, t) {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
}

/** Couleur et opacité d'un point (x, y) dans [0, 1]. */
function sample(x, y, { rounded, padding }) {
  // Fond
  let color = mix(COLORS.indigoTop, COLORS.indigoBottom, y);
  let alpha = 1;

  if (rounded) {
    const d = sdRoundRect(x, y, 0.5, 0.5, 0.5, 0.5, 0.2);
    if (d > 0) {
      alpha = 0;
      return { color, alpha };
    }
  }

  // Zone utile : on réduit le dessin pour les icônes maskable (padding plus grand).
  const s = 1 - padding * 2;
  const u = (x - padding) / s;
  const v = (y - padding) / s;
  if (u < 0 || u > 1 || v < 0 || v > 1) return { color, alpha };

  // Ombre douce sous la bulle
  const shadow = sdRoundRect(u, v - 0.025, 0.5, 0.43, 0.32, 0.235, 0.1);
  if (shadow < 0.03) {
    const k = Math.max(0, 1 - Math.max(shadow, 0) / 0.03);
    color = mix(color, [10, 16, 48], 0.28 * k);
  }

  // Bulle de parole dorée
  const bubble = sdRoundRect(u, v, 0.5, 0.42, 0.31, 0.225, 0.1);
  const tail = sdTriangle(u, v, [0.33, 0.6], [0.33, 0.81], [0.52, 0.62]);
  const dGold = Math.min(bubble, tail);
  if (dGold < 0) {
    color = mix(COLORS.goldTop, COLORS.goldBottom, Math.min(1, Math.max(0, (v - 0.2) / 0.55)));
  }

  // Deux lignes indigo dans la bulle
  const line1 = sdRoundRect(u, v, 0.5, 0.35, 0.185, 0.025, 0.025);
  const line2 = sdRoundRect(u, v, 0.43, 0.465, 0.115, 0.025, 0.025);
  if (Math.min(line1, line2) < 0) {
    color = mix(COLORS.indigoTop, COLORS.indigoBottom, 0.5);
  }

  // Petit point vert (clin d'œil au drapeau et à l'Afrique de l'Ouest)
  const dot = sdCircle(u, v, 0.77, 0.74, 0.055);
  if (dot < 0) color = COLORS.green;

  return { color, alpha };
}

/** Rend une icône avec anticrénelage par suréchantillonnage 3×3. */
function renderIcon(size, options) {
  const rgba = Buffer.alloc(size * size * 4);
  const samples = 3;
  for (let py = 0; py < size; py++) {
    for (let px = 0; px < size; px++) {
      let r = 0;
      let g = 0;
      let b = 0;
      let a = 0;
      for (let sy = 0; sy < samples; sy++) {
        for (let sx = 0; sx < samples; sx++) {
          const x = (px + (sx + 0.5) / samples) / size;
          const y = (py + (sy + 0.5) / samples) / size;
          const s = sample(x, y, options);
          r += s.color[0] * s.alpha;
          g += s.color[1] * s.alpha;
          b += s.color[2] * s.alpha;
          a += s.alpha;
        }
      }
      const total = samples * samples;
      const offset = (py * size + px) * 4;
      const alpha = a / total;
      rgba[offset] = alpha > 0 ? Math.round(r / a) : 0;
      rgba[offset + 1] = alpha > 0 ? Math.round(g / a) : 0;
      rgba[offset + 2] = alpha > 0 ? Math.round(b / a) : 0;
      rgba[offset + 3] = Math.round(alpha * 255);
    }
  }
  return encodePng(size, size, rgba);
}

mkdirSync(PUBLIC_DIR, { recursive: true });

const outputs = [
  { file: 'pwa-192x192.png', size: 192, options: { rounded: true, padding: 0.06 } },
  { file: 'pwa-512x512.png', size: 512, options: { rounded: true, padding: 0.06 } },
  { file: 'pwa-maskable-512x512.png', size: 512, options: { rounded: false, padding: 0.16 } },
  { file: 'apple-touch-icon.png', size: 180, options: { rounded: false, padding: 0.1 } },
];

for (const { file, size, options } of outputs) {
  const png = renderIcon(size, options);
  writeFileSync(resolve(PUBLIC_DIR, file), png);
  console.log(`✔ public/${file} (${size}×${size}, ${(png.length / 1024).toFixed(1)} Ko)`);
}
