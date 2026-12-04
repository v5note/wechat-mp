// scripts/lib/png.mjs — 轻量 PNG 尺寸头解析（零依赖）
import { readFileSync } from 'node:fs';

export function pngSize(p) {
  const b = readFileSync(p);
  if (b.length > 24 && b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) {
    return { w: b.readUInt32BE(16), h: b.readUInt32BE(20) };
  }
  return null;
}
