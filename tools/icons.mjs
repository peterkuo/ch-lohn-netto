// Custom minimalist Swiss payslip ledger icon for ch-lohn-netto (#f5f3ec ink on #2f5746 sage).
import { deflateSync, crc32 } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';

function number(n) {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(n);
  return b;
}

function chunk(type, data) {
  const input = Buffer.concat([Buffer.from(type), data]);
  return Buffer.concat([number(data.length), input, number(crc32(input))]);
}

function inRect(u, v, x1, y1, x2, y2) {
  return u >= x1 && u <= x2 && v >= y1 && v <= y2;
}

mkdirSync('icons', { recursive: true });
for (const n of [180, 192, 512]) {
  const data = Buffer.alloc((n * 3 + 1) * n);
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const u = (x + 0.5) / n;
      const v = (y + 0.5) / n;
      // Clean geometric Swiss cross badge top-left + stacked Brutto/Netto bars below
      const crossV = inRect(u, v, 0.25, 0.20, 0.33, 0.42);
      const crossH = inRect(u, v, 0.18, 0.27, 0.40, 0.35);
      const barTop = inRect(u, v, 0.46, 0.24, 0.82, 0.38);
      const barMid = inRect(u, v, 0.18, 0.49, 0.82, 0.61);
      const barBotNet = inRect(u, v, 0.18, 0.68, 0.66, 0.80);
      const barBotDed = inRect(u, v, 0.69, 0.68, 0.82, 0.80);
      const color = (crossV || crossH || barBotDed) ? 0xd9a441
        : (barTop || barMid || barBotNet) ? 0xf5f3ec
        : 0x2f5746;
      data.writeUIntBE(color, y * (n * 3 + 1) + 1 + x * 3, 3);
    }
  }
  const png = Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', Buffer.concat([number(n), number(n), Buffer.from([8, 2, 0, 0, 0])])),
    chunk('IDAT', deflateSync(data)),
    chunk('IEND', Buffer.alloc(0))
  ]);
  writeFileSync('icons/app-' + n + '.png', png);
}
