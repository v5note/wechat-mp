// scripts/lib/assets.mjs — 仓库根目录、素材路径解析与 Data URI 编码
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname, isAbsolute, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..');

let _assetBaseDir = ROOT;
export function setAssetBaseDir(dir) {
  _assetBaseDir = dir || ROOT;
}

export function resolveAssetPath(p, baseDir) {
  if (isAbsolute(p)) return p;
  const fromRoot = join(ROOT, p);
  if (existsSync(fromRoot)) return fromRoot;
  const base = baseDir || _assetBaseDir;
  if (base) {
    const fromBase = join(base, p);
    if (existsSync(fromBase)) return fromBase;
  }
  return fromRoot;
}

// 把本地图片读成 data URI，避免相对路径在渲染临时目录里失效（真实品牌截图用）
export function dataUri(p, baseDir) {
  const abs = resolveAssetPath(p, baseDir);
  const b = readFileSync(abs);
  const l = abs.toLowerCase();
  const mime = (l.endsWith('.jpg') || l.endsWith('.jpeg')) ? 'image/jpeg'
    : l.endsWith('.webp') ? 'image/webp'
    : l.endsWith('.svg') ? 'image/svg+xml' : 'image/png';
  return 'data:' + mime + ';base64,' + b.toString('base64');
}
