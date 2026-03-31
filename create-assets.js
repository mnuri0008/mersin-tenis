/**
 * create-assets.js
 * Expo için gerekli asset dosyalarını (icon, splash, vb.) oluşturur.
 * Kullanım: node create-assets.js
 * Harici paket gerekmez — pure Node.js ile minimal PNG üretir.
 */

const fs   = require('fs');
const path = require('path');
const zlib = require('zlib');

const ASSETS_DIR = path.join(__dirname, 'assets');
if (!fs.existsSync(ASSETS_DIR)) fs.mkdirSync(ASSETS_DIR);

// ── Minimal PNG encoder (sıkıştırmasız, düz renk) ──────────────────────────
function encodePNG(width, height, r, g, b, a = 255) {
  // Her satır: filtre baytı (0x00) + RGBA piksel verisi
  const rowSize  = 1 + width * 4;
  const rawData  = Buffer.alloc(height * rowSize);
  for (let y = 0; y < height; y++) {
    const base = y * rowSize;
    rawData[base] = 0; // filtre tipi: None
    for (let x = 0; x < width; x++) {
      const i = base + 1 + x * 4;
      rawData[i]     = r;
      rawData[i + 1] = g;
      rawData[i + 2] = b;
      rawData[i + 3] = a;
    }
  }

  const compressed = zlib.deflateSync(rawData);

  // PNG imzası
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

  // IHDR chunk
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width,  0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8]  = 8;  // bit depth
  ihdr[9]  = 6;  // color type: RGBA
  ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0;

  // IDAT chunk
  const idat = compressed;

  return Buffer.concat([
    sig,
    chunk('IHDR', ihdr),
    chunk('IDAT', idat),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeB = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.concat([typeB, data]);
  const crc = Buffer.alloc(4);
  crc.writeInt32BE(crc32(crcBuf), 0);
  return Buffer.concat([len, typeB, data, crc]);
}

function crc32(buf) {
  let crc = 0xFFFFFFFF;
  for (const b of buf) {
    crc ^= b;
    for (let i = 0; i < 8; i++)
      crc = (crc >>> 1) ^ (crc & 1 ? 0xEDB88320 : 0);
  }
  return (crc ^ 0xFFFFFFFF) | 0;
}
// ───────────────────────────────────────────────────────────────────────────

const GREEN = [26,  122, 26];   // #1a7a1a
const WHITE = [255, 255, 255];  // #ffffff
const DARK  = [15,  80,  15];   // koyu yeşil (splash arka plan)

const assets = [
  { file: 'icon.png',             w: 1024, h: 1024, color: GREEN },
  { file: 'adaptive-icon.png',    w: 1024, h: 1024, color: GREEN },
  { file: 'splash.png',           w: 1242, h: 2688, color: DARK  },
  { file: 'notification-icon.png',w: 96,   h: 96,   color: WHITE },
  { file: 'favicon.png',          w: 48,   h: 48,   color: GREEN },
];

for (const { file, w, h, color } of assets) {
  const dest = path.join(ASSETS_DIR, file);
  const png  = encodePNG(w, h, ...color);
  fs.writeFileSync(dest, png);
  console.log(`✅  ${file.padEnd(28)} ${w}x${h}`);
}

console.log('\n🎾 assets/ klasörü hazır! Artık build alabilirsiniz.');
