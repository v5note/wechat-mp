// scripts/visuals.mjs — 卡片视觉组件库（纯字符串拼装，输出 HTML 片段）
// 所有组件遵守 references/image-design-system.md 的规范。
import { qrSvg } from './qr.mjs';
import { esc, safeToken, safeColor, ic, hl, titleHtml, chip, chips } from './lib/html.mjs';
import { ROOT, setAssetBaseDir, resolveAssetPath, dataUri } from './lib/assets.mjs';
import { phone, desktop, bento, flowchart, promoStage } from './lib/device-visuals.mjs';
import { COVER_LAYOUTS, hookClass, badgePill, coverThumbs, layoutEyebrow } from './lib/cover-layouts.mjs';

export {
  ROOT, setAssetBaseDir, resolveAssetPath, dataUri,
  esc, ic, hl, titleHtml, chip, chips,
  phone, desktop, bento, flowchart, promoStage,
};

// 测试钩子：prerender 时可让指定 URL 渲染成空心占位，用于验证「二维码内容与链接一致」
export const qrTestHooks = { onRender() { return null; } };

export function shotFrame(url, caption, src) {
  return '<div class="shotwrap"><div class="shot"><div class="sbar"><span class="bdot r"></span><span class="bdot y"></span><span class="bdot g"></span>' +
    '<span class="surl">' + esc(url || '') + '</span></div><img src="' + dataUri(src) + '"></div>' +
    (caption ? '<div class="shotcap">' + ic('search') + esc(caption) + '</div>' : '') + '</div>';
}

// ---------- frames ----------
export function browserFrame(url, inner) {
  return '<div class="browser"><div class="bbar"><span class="bdot r"></span><span class="bdot y"></span><span class="bdot g"></span>' +
    '<span class="burl">' + esc(url || 'app') + '</span></div><div class="bbody">' + inner + '</div></div>';
}

export function sidebar(n) {
  let s = '<div class="mside">';
  for (let i = 0; i < (n || 6); i++) s += '<div class="mnav' + (i === 0 ? ' on' : '') + '"></div>';
  return s + '</div>';
}

export function mockDashboard() {
  const card = (w) => '<div class="mcard"><div class="ml ' + w + '"></div><div class="ml w1"></div></div>';
  const heights = [42, 64, 50, 78, 58, 88, 70];
  const bars = heights.map((h) => '<div class="mbar" style="height:' + h + '%"></div>').join('');
  return '<div class="mock">' + sidebar(6) + '<div class="mmain">' +
    '<div class="mrow">' + card('w2') + card('w3') + card('w1') + '</div>' +
    '<div class="mchart">' + bars + '</div></div></div>';
}

export function mockList() {
  const row = (w) => '<div class="mcard" style="padding:14px;flex-direction:row;align-items:center;gap:14px">' +
    '<div class="mnav on" style="width:38px;height:38px;border-radius:10px"></div>' +
    '<div class="ml ' + w + '" style="height:12px"></div></div>';
  return '<div class="mock">' + sidebar(5) + '<div class="mmain" style="gap:12px">' +
    row('w2') + row('w3') + row('w1') + row('w2') + row('w3') + '</div></div>';
}

export function mockBoard() {
  const card = (w) => '<div class="mcard" style="min-height:74px"><div class="ml w1"></div><div class="ml ' + w + '"></div></div>';
  return '<div class="mock"><div class="mmain" style="flex-direction:row;gap:14px">' +
    '<div class="mmain" style="gap:12px">' + card('w2') + card('w3') + '</div>' +
    '<div class="mmain" style="gap:12px">' + card('w1') + card('w2') + card('w3') + '</div>' +
    '<div class="mmain" style="gap:12px">' + card('w2') + '</div>' +
    '</div></div>';
}

// ---------- code window ----------
export function codeWindow(file, lines) {
  const ls = lines || [];
  const big = ls.length <= 6;
  const body = ls.map((l, i) => {
    const cls = typeof l === 'object' && l && l.cls ? String(l.cls).split(/\s+/).map(safeToken).filter(Boolean).join(' ') : '';
    const text = typeof l === 'string' ? esc(l) : '<span class="' + cls + '">' + esc(l.text) + '</span>';
    return '<div class="cline"><span class="clno">' + (i + 1) + '</span><span class="cltx">' + text + '</span></div>';
  }).join('');
  return '<div class="code' + (big ? ' code-lg' : '') + '"><div class="cbar"><span class="bdot r"></span><span class="bdot y"></span><span class="bdot g"></span>' +
    '<span class="cname">' + esc(file || 'file') + '</span></div><div class="cbody">' + body + '</div></div>';
}

// ---------- flow / stack / tiles / ring / steps ----------
export function flow(nodes, vertical) {
  const parts = [];
  (nodes || []).forEach((n, i) => {
    parts.push('<div class="fnode">' + (n.num ? '<div class="fnum">' + esc(n.num) + '</div>' : '') +
      '<div class="ft">' + esc(n.t || '') + '</div>' + (n.d ? '<div class="fd">' + esc(n.d) + '</div>' : '') + '</div>');
    if (i < nodes.length - 1) parts.push('<div class="farrow">' + ic(vertical ? 'arrow-down' : 'arrow-right') + '</div>');
  });
  return '<div class="flow' + (vertical ? ' v' : '') + '">' + parts.join('') + '</div>';
}

export function stack(layers) {
  const rows = (layers || []).map((L, i) => {
    const layerChips = (L.items || []).map((x) => '<span class="schip">' + esc(x) + '</span>').join('');
    return '<div class="slayer' + (i === 0 ? ' a' : '') + '"><div class="sname">' + esc(L.name || '') + '</div><div class="schips">' + layerChips + '</div></div>';
  }).join('');
  return '<div class="stack">' + rows + '</div>';
}

export function tiles(items) {
  const t = (items || []).map((x) => '<div class="tile">' + ic(x.icon || 'cube') + '<div class="tl">' + esc(x.t || '') + '</div></div>').join('');
  return '<div class="tiles">' + t + '</div>';
}

export function ring(center, sides) {
  const s = (sides || []).map((x) => '<div class="tile" style="padding:16px">' + ic(x.icon || 'cube') + '<div class="tl">' + esc(x.t || '') + '</div></div>').join('');
  return '<div class="ring"><div class="center">' + ic(center || 'bolt') + '</div><div class="side" style="flex-direction:row;gap:14px">' + s + '</div></div>';
}

export function steps(items) {
  const parts = [];
  (items || []).forEach((n, i) => {
    parts.push('<div class="step"><div class="snum">' + esc(n.num != null ? n.num : (i + 1)) + '</div>' +
      '<div class="st">' + esc(n.t || '') + '</div>' + (n.d ? '<div class="sd">' + esc(n.d) + '</div>' : '') + '</div>');
    if (i < items.length - 1) parts.push('<div class="sarrow">' + ic('arrow-right') + '</div>');
  });
  return '<div class="steps">' + parts.join('') + '</div>';
}

// ---------- matrix / checklist / kv / stats / blist ----------
export function matrix(items, cols, compact) {
  const c = Number(cols) || (items && items.length >= 6 ? 3 : 2);
  const cards = (items || []).map((x) => {
    const rows = (x.fields || []).map((f) => '<div class="mxrow"><span>' + esc(f.k) + '</span><b>' + esc(f.v) + '</b></div>').join('');
    const tags = (x.tags || []).length ? '<div class="mxtags">' + x.tags.map((t) => '<span class="mxtag">' + esc(t) + '</span>').join('') + '</div>' : '';
    return '<div class="mxcard"><div class="mxhead">' + (x.num ? '<span class="mxnum">' + esc(x.num) + '</span>' : '') +
      '<span class="mxttl">' + esc(x.t || '') + '</span></div>' +
      (x.desc ? '<div class="mxdesc">' + esc(x.desc) + '</div>' : '') +
      (rows ? '<div class="mxfields">' + rows + '</div>' : '') + tags + '</div>';
  }).join('');
  return '<div class="matrix c' + c + (compact ? ' compact' : '') + '">' + cards + '</div>';
}

export function checklist(items) {
  const rows = (items || []).map((x) => {
    const txt = typeof x === 'string' ? esc(x) : (esc(x.t || '') + (x.b ? '<b>' + esc(x.b) + '</b>' : '') + (x.d ? esc(x.d) : ''));
    return '<div class="clrow"><div class="clbox">' + ic('check') + '</div><div class="cltxt">' + txt + '</div></div>';
  }).join('');
  return '<div class="checklist">' + rows + '</div>';
}

export function kv(rows) {
  const body = (rows || []).map((r) => '<div class="kvrow"><span class="kvk">' + esc(r.k) + '</span><span class="kvv">' + esc(r.v) + '</span></div>').join('');
  return '<div class="kv">' + body + '</div>';
}

export function stats(items) {
  const s = (items || []).map((x) => '<div class="stat"><div class="num">' + esc(x.num) + '</div><div class="lb">' + esc(x.label || '') + '</div></div>').join('');
  return '<div class="stats">' + s + '</div>';
}

export function blist(items) {
  const rows = (items || []).map((x, i) => {
    const head = x.icon ? '<div class="bico">' + ic(x.icon) + '</div>' : '<div class="bidx">' + esc(x.num != null ? x.num : (i + 1)) + '</div>';
    return '<div class="brow">' + head + '<div class="btxt"><div class="bt">' + esc(x.t || '') + '</div>' +
      (x.d ? '<div class="bd">' + esc(x.d) + '</div>' : '') + '</div></div>';
  }).join('');
  return '<div class="blist">' + rows + '</div>';
}

// ---------- compare & swatches ----------
function cmpCol(side, cls) {
  const li = ((side && side.items) || []).map((x) => (
    '<li class="' + (cls === 'new' ? 'yes' : 'non') + '">' + ic(cls === 'new' ? 'check' : 'x') + esc(x) + '</li>'
  )).join('');
  return '<div class="col ' + cls + '"><div class="chead">' + esc((side && side.title) || '') + '</div><ul>' + li + '</ul></div>';
}

export function compareBlock(left, right) {
  return '<div class="cmp">' + cmpCol(left, 'old') + cmpCol(right, 'new') + '</div>';
}

export function swatchRow(items) {
  const list = (items || []).slice(0, 4);
  if (!list.length) return '';
  return '<div class="hb-swatches">' + list.map((p) => (
    '<div class="sw"><div class="chip" style="background:' + safeColor(p.hex) + '"></div>' +
    '<div class="sn">' + esc(p.name || '') + '</div><div class="shex">' + esc(p.hex || '') + '</div></div>'
  )).join('') + '</div>';
}

// ---------- generic hero dispatcher ----------
const FIT_TYPES = new Set(['code', 'kv', 'checklist', 'blist', 'matrix', 'stats', 'steps', 'stack', 'flow', 'tiles', 'ring', 'compare', 'flowchart', 'swatches']);
export function fillWrap(heroHtml, heroObj) {
  return '<div class="fill' + (heroObj && FIT_TYPES.has(heroObj.type) ? ' fit' : '') + '">' + heroHtml + '</div>';
}

export function hero(h) {
  if (!h) return '';
  if (h.type === 'browser') return browserFrame(h.url, h.ui === 'list' ? mockList() : (h.ui === 'board' ? mockBoard() : mockDashboard()));
  if (h.type === 'code') return codeWindow(h.file, h.lines);
  if (h.type === 'flow') return flow(h.nodes, h.vertical);
  if (h.type === 'steps') return steps(h.nodes || h.items);
  if (h.type === 'stack') return stack(h.layers);
  if (h.type === 'tiles') return tiles(h.items);
  if (h.type === 'ring') return ring(h.center, h.sides);
  if (h.type === 'matrix') return matrix(h.items, h.cols, h.compact);
  if (h.type === 'checklist') return checklist(h.items);
  if (h.type === 'kv') return kv(h.rows);
  if (h.type === 'stats') return stats(h.items);
  if (h.type === 'blist') return blist(h.items);
  if (h.type === 'phone') return phone(h);
  if (h.type === 'desktop') return desktop(h);
  if (h.type === 'bento') return bento(h.items, h.cols, h.compact);
  if (h.type === 'flowchart') return flowchart(h);
  if (h.type === 'promo') return promoStage(h);
  if (h.type === 'swatches') return swatchRow(h.items);
  if (h.type === 'shot') return shotFrame(h.url, h.caption, h.src);
  if (h.type === 'coverthumb') return '<div class="coverthumb"><img src="' + dataUri(h.src) + '"></div>';
  return '';
}

// ---------- card builders ----------
export function buildPhone(c) {
  const heroObj = c.hero || { type: 'phone', screen: c.screen || 'chat', name: c.app, messages: c.messages, items: c.items };
  const heroHtml = hero(heroObj);
  const text = '<div class="sdtext">' +
    (c.kicker ? '<div class="sdkicker">' + esc(c.kicker) + '</div>' : '') +
    (c.title ? '<h2 class="headline">' + titleHtml(c.title, c.accent) + '</h2>' : '') +
    (c.sub ? '<div class="sdbody">' + esc(c.sub) + '</div>' : '') +
    ((c.points || []).length ? '<div class="sdpoints">' + c.points.map((p) => '<div class="sdpoint">' + ic('check') + esc(p) + '</div>').join('') + '</div>' : '') +
    '<div class="tags">' + (c.tags || []).map(chip).join('') + '</div></div>';
  if (c.layout === 'stack') {
    return (c.kicker ? '<div class="kicker">' + esc(c.kicker) + '</div>' : '') +
      (c.title ? '<h2 class="headline sm ' + (c.kicker ? 'mt-m' : '') + '">' + titleHtml(c.title, c.accent) + '</h2>' : '') +
      (c.sub ? '<div class="body mt-s">' + esc(c.sub) + '</div>' : '') +
      fillWrap(heroHtml, heroObj);
  }
  return '<div class="splitdevice phone-split">' + text + '<div class="sdvis">' + heroHtml + '</div></div>';
}

export function buildDesktop(c) {
  let out = '';
  if (c.kicker) out += '<div class="kicker">' + esc(c.kicker) + '</div>';
  if (c.title) out += '<h2 class="headline sm ' + (c.kicker ? 'mt-m' : '') + '">' + titleHtml(c.title, c.accent) + '</h2>';
  if (c.body) out += '<p class="body mt-s" style="max-width:940px">' + esc(c.body) + '</p>';
  out += fillWrap(hero(c.hero || { type: 'desktop', app: c.app, ui: c.ui }), c.hero || { type: 'desktop' });
  if (c.caption) out += '<div class="caption mt-s">' + esc(c.caption) + '</div>';
  return out;
}

export function buildBento(c) {
  let out = '';
  if (c.kicker) out += '<div class="kicker' + (c.kickerPill ? ' pill' : '') + '">' + esc(c.kicker) + '</div>';
  if (c.title) out += '<h2 class="headline sm ' + (c.kicker ? 'mt-m' : '') + '">' + titleHtml(c.title, c.accent) + '</h2>';
  if (c.body) out += '<p class="body mt-s" style="max-width:940px">' + esc(c.body) + '</p>';
  out += fillWrap(hero(c.hero || { type: 'bento', items: c.items, cols: c.cols }), c.hero || { type: 'bento' });
  if (c.caption) out += '<div class="caption mt-s">' + esc(c.caption) + '</div>';
  return out;
}

export function buildFlowchart(c) {
  let out = '';
  if (c.kicker) out += '<div class="kicker">' + esc(c.kicker) + '</div>';
  if (c.title) out += '<h2 class="headline sm ' + (c.kicker ? 'mt-m' : '') + '">' + titleHtml(c.title, c.accent) + '</h2>';
  out += fillWrap(hero(c.hero || { type: 'flowchart', start: c.start, steps: c.steps, decision: c.decision, end: c.end }), c.hero || { type: 'flowchart' });
  if (c.caption) out += '<div class="caption mt-s">' + esc(c.caption) + '</div>';
  return out;
}

export function buildPromo(c) {
  let out = '';
  if (c.promoBadge) out += '<div class="promobadge">' + (c.badgeIcon ? ic(c.badgeIcon) : '') + esc(c.promoBadge) + '</div>';
  if (c.title) out += '<h1 class="headline ' + (c.promoBadge ? 'mt-m' : '') + '">' + titleHtml(c.title, c.accent) + '</h1>';
  if (c.sub) out += '<div class="sub mt-s" style="max-width:820px">' + esc(c.sub) + '</div>';
  out += '<div class="promostage-wrap fill">' + hero(c.hero || { type: 'promo' }) + '</div>';
  if ((c.points || []).length || c.cta) {
    out += '<div class="promobar"><div class="promopoints">' +
      (c.points || []).map((p) => '<div class="pp">' + ic('check') + esc(p) + '</div>').join('') +
      '</div>' + (c.cta ? '<div class="promocta">' + esc(c.cta) + '</div>' : '') + '</div>';
  }
  const q = typeof c.qr === 'object' && c.qr ? c.qr : (typeof c.qr === 'string' ? { url: c.qr } : null);
  if (q && q.url) {
    out += '<div class="pqrcard"><div class="pqrbox">' + qrSvg(q.url, { logoText: q.logoText, fg: '#111111' }) + '</div>' +
      '<div class="pqrtxt"><div class="pqrb">' + esc(q.label || '扫码打开') + '</div>' +
      '<div class="pqru">' + esc(String(q.url).replace(/^https?:\/\//, '')) + '</div></div></div>';
  }
  return out;
}

export function buildHandbook(c) {
  let out = '';
  out += '<div class="hb-head"><span>' + esc(c.brand || '设计工具手册') + '</span><span class="hbr">' + esc(c.vol || 'DESIGN HANDBOOK') + '</span></div>';
  const noHtml = '<span class="no">' + esc(c.no || '01') + '</span><span class="no-sep">/</span>';
  let titleHtmlHb = '<span class="hb-title">' + titleHtml(c.title || '', c.accent) + '</span>';
  if (c.path) titleHtmlHb += '<div class="hb-path">' + esc(c.path) + '</div>';
  titleHtmlHb = '<div class="hb-notxt">' + titleHtmlHb + '</div>';
  const fitHtml = (c.fit && c.fit.length)
    ? '<div class="hb-fit"><span class="fb">适合做：</span>' + c.fit.map((f) => '<span>' + esc(f) + '</span>').join('') + '</div>'
    : '';
  out += '<div class="hb-no-row"><div class="hb-no">' + noHtml + titleHtmlHb + '</div>' + fitHtml + '</div>';
  if (c.hero) out += fillWrap(hero(c.hero), c.hero);
  if (c.palette && c.palette.length) out += swatchRow(c.palette);
  if (c.points && c.points.length) {
    out += '<div class="hb-points">' + c.points.slice(0, 4).map((p) => (
      '<div class="pill">' + ic('check') + '<span>' + hl(p, c.accent) + '</span></div>'
    )).join('') + '</div>';
  }
  return out;
}

export function buildCover(c) {
  const titleLines = Array.isArray(c.title) ? c.title : (c.title ? [c.title] : []);
  const title = titleLines.map((l) => hl(l, c.accent)).join('<br>');
  let out = '<div class="col covercard" style="gap:0">';
  if (c.eyebrow) out += layoutEyebrow(c);
  out += '<h1 class="' + hookClass(titleLines) + '" style="margin-top:' + (c.eyebrow ? '18px' : '0') + '">' + title + '</h1>';
  if (c.prize) out += '<div class="prize">' + esc(c.prize) + '</div>';
  if (c.sub) out += '<div class="sub mt-s">' + esc(c.sub) + '</div>';
  if (c.kicker) out += '<div class="kpay">' + (c.kickerPill === false ? '<div class="kicker">' + esc(c.kicker) + '</div>' : '<div class="kicker pill">' + esc(c.kicker) + '</div>') + '</div>';
  if (c.cue) out += '<div class="scrollcue"><i></i><span>' + esc(c.cue) + '</span></div>';
  const layoutFn = c.layout && COVER_LAYOUTS[c.layout];
  out += '<div class="vis">';
  if (layoutFn) out += layoutFn(c, hero);
  else if (c.hero) out += hero(c.hero);
  else if (c.thumbs) out += coverThumbs(c.thumbs);
  if (c.tags) out += '<div class="tags' + (c.hero || c.thumbs || c.layout ? ' mt-m' : '') + '">' + c.tags.map(badgePill).join('') + '</div>';
  out += '</div></div>';
  return out;
}

export function buildPoint(c) {
  let out = '';
  if (c.num) out += '<div class="ghost">' + esc(c.num) + '</div>';
  if (c.label) out += '<div class="chip accent" style="align-self:flex-start">' + (c.labelIcon ? ic(c.labelIcon) : '') + esc(c.label) + '</div>';
  if (c.title) out += '<h2 class="headline sm ' + (c.label ? 'mt-m' : '') + '">' + titleHtml(c.title, c.accent) + '</h2>';
  if (c.body) out += '<p class="body mt-m" style="max-width:900px">' + esc(c.body) + '</p>';
  if (c.hero) out += fillWrap(hero(c.hero), c.hero);
  return out;
}

export function buildDiagram(c) {
  let out = '';
  if (c.kicker) out += '<div class="kicker">' + esc(c.kicker) + '</div>';
  if (c.title) out += '<h2 class="headline sm ' + (c.kicker ? 'mt-m' : '') + '">' + titleHtml(c.title, c.accent) + '</h2>';
  if (c.body) out += '<p class="body mt-s" style="max-width:940px">' + esc(c.body) + '</p>';
  if (c.hero) out += fillWrap(hero(c.hero), c.hero);
  if (c.caption) out += '<div class="caption mt-m">' + esc(c.caption) + '</div>';
  return out;
}

export function buildCompare(c) {
  let out = '';
  if (c.title) out += '<h2 class="headline sm">' + titleHtml(c.title, c.accent) + '</h2>';
  out += '<div class="' + (c.title ? 'mt-l' : '') + '">' + compareBlock(c.left, c.right) + '</div>';
  if (c.caption) out += '<div class="caption mt-m">' + esc(c.caption) + '</div>';
  return out;
}

export function buildEnding(c) {
  let out = '';
  if (c.title) out += '<h2 class="headline sm">' + titleHtml(c.title, c.accent) + '</h2>';
  if (c.nexts && c.nexts.length) {
    out += '<div class="nexts mt-l"><div class="nexts-hd">下期预告</div>' + c.nexts.map((n) => (
      '<div class="next"><span class="nx">' + esc(n.num || '') + '</span><span class="nt">' + esc(n.t || '') + '</span>' + (n.d ? '<span class="nd">' + esc(n.d) + '</span>' : '') + '</div>'
    )).join('') + '</div>';
  }
  if (c.points && c.points.length) {
    const li = c.points.map((p) => '<div class="ri"><span class="ck">' + ic('check') + '</span>' + esc(p) + '</div>').join('');
    out += '<div class="recap mt-l">' + li + '</div>';
  }
  const qrTarget = typeof c.qr === 'object' && c.qr ? c.qr : (typeof c.qr === 'string' ? { url: c.qr } : null);
  let qrHtml = '';
  if (qrTarget && qrTarget.url) {
    const hollow = qrTestHooks.onRender(qrTarget.url);
    qrHtml = '<div class="qrcard' + (hollow ? ' hollow' : '') + '"><div class="qrsvgbox">' +
      (hollow ? '' : qrSvg(qrTarget.url, { logoText: qrTarget.logoText })) + '</div>' +
      '<div class="qrlabel">' + esc(qrTarget.label || '扫码打开') + '</div>' +
      (hollow ? '' : '<div class="qrurl">' + esc(String(qrTarget.url).replace(/^https?:\/\//, '')) + '</div>') + '</div>';
  } else if (c.qr === true) {
    qrHtml = '<div class="qrcard"><div class="qr placeholder"></div><div class="qrlabel">二维码占位</div></div>';
  }
  const rowStyle = 'display:flex;align-items:center;justify-content:space-between;gap:32px;margin-top:56px;padding-top:32px;border-top:1px solid var(--border)';
  out += '<div style="' + rowStyle + '"><div><div class="kicker">' + esc(c.ctaKicker || '') + '</div>' +
    '<div class="headline xs mt-s" style="font-size:40px">' + esc(c.cta || '') + '</div></div>' + qrHtml + '</div>';
  return out;
}

export function buildList(c) {
  let out = '';
  if (c.kicker) out += '<div class="kicker' + (c.kickerPill ? ' pill' : '') + '">' + esc(c.kicker) + '</div>';
  if (c.title) out += '<h2 class="headline sm ' + (c.kicker ? 'mt-m' : '') + '">' + titleHtml(c.title, c.accent) + '</h2>';
  if (c.body) out += '<p class="body mt-s" style="max-width:920px">' + esc(c.body) + '</p>';
  if (c.items || c.points) {
    const items = c.items || (c.points || []).map((p) => ({ t: p }));
    out += '<div class="mt-l">' + blist(items) + '</div>';
  }
  return out;
}

export function buildQuote(c) {
  let out = '<div class="qmark">“</div>';
  out += '<div class="bigquote">' + hl(c.quote || c.title || '', c.accent) + '</div>';
  if (c.author) out += '<div class="qauthor">— ' + esc(c.author) + '</div>';
  return out;
}

export function buildGrid(c) {
  let out = '';
  if (c.kicker) out += '<div class="kicker' + (c.kickerPill ? ' pill' : '') + '">' + esc(c.kicker) + '</div>';
  if (c.title) out += '<h2 class="headline sm ' + (c.kicker ? 'mt-m' : '') + '">' + titleHtml(c.title, c.accent) + '</h2>';
  if (c.hero) out += fillWrap(hero(c.hero), c.hero);
  else if (c.items) out += '<div class="mt-l">' + matrix(c.items, c.cols, c.compact) + '</div>';
  if (c.caption) out += '<div class="caption mt-s">' + esc(c.caption) + '</div>';
  return out;
}

export function buildStat(c) {
  let out = '';
  if (c.kicker) out += '<div class="kicker' + (c.kickerPill ? ' pill' : '') + '">' + esc(c.kicker) + '</div>';
  if (c.title) out += '<h2 class="headline sm ' + (c.kicker ? 'mt-m' : '') + '">' + titleHtml(c.title, c.accent) + '</h2>';
  if (c.body) out += '<p class="body mt-s">' + esc(c.body) + '</p>';
  if (c.stats) out += '<div class="mt-l">' + stats(c.stats) + '</div>';
  if (c.caption) out += '<div class="caption mt-m">' + esc(c.caption) + '</div>';
  return out;
}

export const CARD_VARIANTS = ['cover', 'point', 'diagram', 'compare', 'list', 'grid', 'stat', 'quote', 'ending', 'phone', 'desktop', 'bento', 'flowchart', 'promo', 'handbook'];

const CARD_BUILDERS = {
  cover: buildCover,
  point: buildPoint,
  diagram: buildDiagram,
  compare: buildCompare,
  ending: buildEnding,
  list: buildList,
  quote: buildQuote,
  grid: buildGrid,
  stat: buildStat,
  phone: buildPhone,
  desktop: buildDesktop,
  bento: buildBento,
  flowchart: buildFlowchart,
  promo: buildPromo,
  handbook: buildHandbook,
};

export function buildCard(c) {
  const fn = c && CARD_BUILDERS[c.variant];
  if (fn) return fn(c);
  return '<h2 class="headline sm">' + hl((c && c.title) || '', c && c.accent) + '</h2>';
}
