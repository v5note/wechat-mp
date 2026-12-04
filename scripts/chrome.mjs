// scripts/chrome.mjs — 无头 Chrome 渲染 + 资源注入（供 render.mjs / build.mjs / preview.mjs 共用）
import { readFileSync, writeFileSync, existsSync, rmSync, mkdirSync, mkdtempSync, accessSync, constants } from 'node:fs';
import { execFile, execFileSync } from 'node:child_process';
import { promisify } from 'node:util';
import { dirname, join, resolve, delimiter } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { tmpdir, cpus } from 'node:os';

const execFileAsync = promisify(execFile);

const __dirname = dirname(fileURLToPath(import.meta.url));
export const ROOT = resolve(__dirname, '..');

const CANDIDATES = [
  process.env.CHROME_BIN,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/Applications/Google Chrome Canary.app/Contents/MacOS/Google Chrome Canary',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  'google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser', 'msedge',
];

function findInPath(bin) {
  const dirs = String(process.env.PATH || '').split(delimiter).filter(Boolean);
  const exts = process.platform === 'win32' ? ['', '.exe', '.cmd', '.bat'] : [''];
  for (const d of dirs) {
    for (const ext of exts) {
      const p = join(d, bin + ext);
      try {
        accessSync(p, process.platform === 'win32' ? constants.F_OK : constants.X_OK);
        return p;
      } catch { /* keep looking */ }
    }
  }
  return null;
}

let _cachedChrome = null;
export function chromePath() {
  if (_cachedChrome && existsSync(_cachedChrome)) return _cachedChrome;
  for (const c of CANDIDATES) {
    if (!c) continue;
    if (c.includes('/') || c.includes('\\')) {
      if (existsSync(c)) { _cachedChrome = c; return c; }
      continue;
    }
    const found = findInPath(c);
    if (found) { _cachedChrome = found; return found; }
  }
  throw new Error('找不到 Chrome/Chromium/Edge。请安装浏览器，或用 CHROME_BIN=/path/to/chrome 指定。');
}

let _cachedTokens = null;
let _cachedSprite = null;
export function injectAssets(html, extraCss = '') {
  if (_cachedTokens == null) _cachedTokens = readFileSync(join(ROOT, 'assets/tokens.css'), 'utf8');
  if (_cachedSprite == null) _cachedSprite = readFileSync(join(ROOT, 'assets/icons.svg'), 'utf8');
  return html
    .split('{{BASE_CSS}}').join(_cachedTokens + (extraCss ? '\n' + extraCss : ''))
    .split('{{ICON_SPRITE}}').join(_cachedSprite)
    .split('<!--ICON_SPRITE-->').join(_cachedSprite);
}

function extraFlags() {
  return String(process.env.CHROME_FLAGS || '').split(/\s+/).filter(Boolean);
}

function baseArgs(width, height, outAbs, tmp) {
  return [
    '--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run',
    '--force-device-scale-factor=1', '--disable-extensions',
    '--window-size=' + width + ',' + height,
    '--screenshot=' + outAbs,
    '--virtual-time-budget=1500',
    ...extraFlags(),
    pathToFileURL(tmp).href,
  ];
}

// Render an HTML string to a PNG. Relative <img> files resolve because the
// temp HTML is written next to outPath.
//
// Some sandboxed/CI environments reject the default profile/sandbox. If the
// first attempt fails we retry once with --no-sandbox and a fresh writable
// --user-data-dir, so build.mjs works without the caller configuring flags.
let forceFallback = false;

export function renderHtml(html, outPath, width, height, extraCss = '') {
  const bin = chromePath();
  const outAbs = resolve(outPath);
  mkdirSync(dirname(outAbs), { recursive: true });
  const tmp = join(dirname(outAbs), '.render-' + process.pid + '-' + Math.random().toString(36).slice(2) + '.html');
  writeFileSync(tmp, injectAssets(html, extraCss), 'utf8');

  let lastErr = null;
  for (let attempt = forceFallback ? 1 : 0; attempt < 2; attempt++) {
    let profileDir = null;
    let args = baseArgs(width, height, outAbs, tmp);
    if (attempt === 1) {
      profileDir = mkdtempSync(join(tmpdir(), 'wechat-mp-chrome-'));
      args = args.concat(['--no-sandbox', '--disable-crash-reporter', '--disable-breakpad', '--user-data-dir=' + profileDir]);
    }
    try {
      rmSync(outAbs, { force: true });
      execFileSync(bin, args, { stdio: ['ignore', 'ignore', 'pipe'] });
      if (existsSync(outAbs)) {
        rmSync(tmp, { force: true });
        if (profileDir) rmSync(profileDir, { recursive: true, force: true });
        return outAbs;
      }
    } catch (e) {
      lastErr = e;
      if (attempt === 0) forceFallback = true;
      // 有些环境 Chrome 写完截图后 teardown/crashpad 仍以非零码退出，文件已经生成即算成功
      if (existsSync(outAbs)) {
        rmSync(tmp, { force: true });
        return outAbs;
      }
      if (e && e.stderr) {
        const tail = String(e.stderr).trim().split('\n').slice(-2).join(' | ');
        if (tail) process.stderr.write('[chrome] ' + tail + '\n');
      }
    } finally {
      if (profileDir) { try { rmSync(profileDir, { recursive: true, force: true }); } catch {} }
    }
  }
  rmSync(tmp, { force: true });
  const detail = lastErr && lastErr.stderr ? String(lastErr.stderr).trim().slice(-800) : '';
  throw new Error('渲染失败，未生成: ' + outAbs + (detail ? '\n' + detail : '') +
    '\n提示：可设置 CHROME_BIN 指定浏览器，或设置 CHROME_FLAGS（例如 --no-sandbox --user-data-dir=/tmp/chrome-profile）。');
}

export async function renderHtmlAsync(html, outPath, width, height, extraCss = '') {
  const bin = chromePath();
  const outAbs = resolve(outPath);
  mkdirSync(dirname(outAbs), { recursive: true });
  const tmp = join(dirname(outAbs), '.render-' + process.pid + '-' + Math.random().toString(36).slice(2) + '.html');
  writeFileSync(tmp, injectAssets(html, extraCss), 'utf8');

  let lastErr = null;
  for (let attempt = forceFallback ? 1 : 0; attempt < 2; attempt++) {
    let profileDir = null;
    let args = baseArgs(width, height, outAbs, tmp);
    if (attempt === 1) {
      profileDir = mkdtempSync(join(tmpdir(), 'wechat-mp-chrome-'));
      args = args.concat(['--no-sandbox', '--disable-crash-reporter', '--disable-breakpad', '--user-data-dir=' + profileDir]);
    }
    try {
      rmSync(outAbs, { force: true });
      await execFileAsync(bin, args, { maxBuffer: 10 * 1024 * 1024 });
      if (existsSync(outAbs)) {
        rmSync(tmp, { force: true });
        return outAbs;
      }
    } catch (e) {
      lastErr = e;
      if (attempt === 0) forceFallback = true;
      if (existsSync(outAbs)) {
        rmSync(tmp, { force: true });
        return outAbs;
      }
      if (e && e.stderr) {
        const tail = String(e.stderr).trim().split('\n').slice(-2).join(' | ');
        if (tail) process.stderr.write('[chrome] ' + tail + '\n');
      }
    } finally {
      if (profileDir) { try { rmSync(profileDir, { recursive: true, force: true }); } catch {} }
    }
  }
  rmSync(tmp, { force: true });
  const detail = lastErr && lastErr.stderr ? String(lastErr.stderr).trim().slice(-800) : '';
  throw new Error('渲染失败，未生成: ' + outAbs + (detail ? '\n' + detail : '') +
    '\n提示：可设置 CHROME_BIN 指定浏览器，或设置 CHROME_FLAGS（例如 --no-sandbox --user-data-dir=/tmp/chrome-profile）。');
}

export async function runPool(tasks, concurrency) {
  const envLimit = Number(process.env.CHROME_CONCURRENCY);
  const limit = Math.max(1, concurrency || (Number.isFinite(envLimit) && envLimit > 0 ? envLimit : Math.min(4, cpus().length || 2)));
  const results = new Array(tasks.length);
  let cursor = 0;
  async function worker() {
    while (cursor < tasks.length) {
      const i = cursor++;
      results[i] = await tasks[i]();
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, tasks.length) }, worker));
  return results;
}

export function renderFile(inPath, outPath, width, height, extraCss = '') {
  return renderHtml(readFileSync(inPath, 'utf8'), outPath, width, height, extraCss);
}
