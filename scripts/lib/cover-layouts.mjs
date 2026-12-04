// scripts/lib/cover-layouts.mjs — 封面首图版面骨架与缩略图组件
import { esc, hl } from './html.mjs';
import { dataUri } from './assets.mjs';

export function hookClass(title) {
  const maxLen = Math.max(...(title || ['']).map((l) => String(l).length));
  if (maxLen <= 7) return 'headline hook';
  if (maxLen <= 10) return 'headline hook2';
  return 'headline hook3';
}

export function badgePill(t) {
  const on = /^★/.test(String(t));
  return '<span class="chip' + (on ? ' accent' : '') + '">' + esc(String(t).replace(/^★\s*/, on ? '★ ' : '')) + '</span>';
}

export function coverThumbs(items) {
  if (!items || !items.length) return '';
  const cells = items.map((it) => {
    if (it.variant === 'ending') {
      return '<div class="thumb ending"><div class="tb tb-k">结尾</div><div class="tb tb-t">' + hl(it.title || '关注', '') + '</div><div class="tb-qr"></div></div>';
    }
    const big = it.big ? '<div class="tb tb-a"></div>' : '<div class="tb tb-c"></div><div class="tb tb-b"></div>';
    return '<div class="thumb"><div class="tb tb-k">' + esc(it.kicker || '') + '</div><div class="tb tb-t">' + hl(it.t || '', it.accent || '') + '</div>' + big + '</div>';
  }).join('');
  const more = items.more ? '<div class="thumb rm"><div class="tb-more">+' + esc(items.more) + ' 张</div></div>' : '';
  return '<div class="thumbs"><div class="thumbs-hd">往下<br>还有</div>' + cells + more + '</div>';
}

export function layoutEyebrow(o) {
  return o.eyebrow ? '<div class="hband">' + esc(o.eyebrow) + '</div>' : '';
}

function layoutStrip(o) {
  return o.strip ? '<div class="bandline">' + esc(o.strip) + '</div>' : '';
}

function coverAnnotated(o, renderHero) {
  let out = '';
  if (o.accentBg) out += '<div class="hband">' + esc(o.accentBg) + '</div>';
  if (o.note) out += '<div class="note">' + esc(o.note) + '</div>';
  if (o.hero) out += renderHero(o.hero);
  if (o.tiles && o.tiles.length) {
    out += '<div class="board">' + o.tiles.slice(0, 6).map((t) => (
      '<div class="tilelogo"><span class="nm">' + esc(t.badge || (t.name || '?').slice(0, 1)) + '</span><span>' + esc(t.name || t.t) + '</span></div>'
    )).join('') + '</div>';
  }
  return out;
}

function coverToolBrief(o, renderHero) {
  let out = '';
  if (o.hero) out += renderHero(o.hero);
  if (o.note) out += '<div class="tbn">' + esc(o.note) + '</div>';
  if (o.pills && o.pills.length) {
    out += '<div class="tbpills">' + o.pills.map((p, i) => (
      '<div class="tbp' + (i === 0 ? ' solid' : '') + '"><b>' + esc(p.t) + '</b>' + (p.d ? '<span>' + esc(p.d) + '</span>' : '') + '</div>'
    )).join('') + '</div>';
  }
  return out;
}

function coverDevDark(o, renderHero) {
  const pts = (o.points || []).slice(0, 4).map((p) => (
    '<div class="hcell"><b>' + esc(p.t) + '</b>' + esc(p.d || '') + '</div>'
  )).join('');
  let out = '';
  if (o.hero) out += renderHero(o.hero);
  out += '<div class="hgrid">' + pts + '</div>';
  if (o.strip) out += '<div class="ddnote"><b>先了解：</b>' + esc(o.strip.replace(/^先了解[:：]\s*/, '')) + '</div>';
  return out;
}

function coverColorGrid(o) {
  const cells = (o.cells || []).slice(0, 6).map((c, i) => (
    '<div class="hcell" style="border-top:5px solid var(--accent)"><b>' + esc(String(i + 1).padStart(2, '0') + '  ' + c.t) + '</b>' + esc(c.d || '') + '</div>'
  )).join('');
  const bar = o.formula ? '<div class="bandline">' + esc(o.formula) + '</div>' : '';
  return bar + '<div class="hgrid">' + cells + '</div>' + layoutStrip(o);
}

function coverBentoStack(o, renderHero) {
  return (o.hero ? renderHero(o.hero) : '') + (o.declare ? '<div class="bandline">' + esc(o.declare) + '</div>' : '');
}

function coverLayoutSample(o) {
  if (!o.samples || !o.samples.length) return '';
  return '<div class="thumb4">' + o.samples.slice(0, 4).map((s) => (
    '<div><div class="s">' + (s.src ? '<img src="' + dataUri(s.src) + '">' : '') + '</div><div class="cap">' + esc(s.t || '') + '</div></div>'
  )).join('') + '</div>' + layoutStrip(o);
}

function coverDiagramPoster(o, renderHero) {
  return (o.hero ? renderHero(o.hero) : '') + (o.summary ? '<div class="note">' + esc(o.summary) + '</div>' : '');
}

function coverPinRed(o) {
  let out = '';
  if (o.tiles && o.tiles.length) {
    out += '<div class="hgrid" style="grid-template-columns:repeat(4,1fr);gap:10px">' + o.tiles.slice(0, 4).map((t) => (
      '<div class="hcell" style="text-align:center;padding:14px 8px"><b style="font-size:22px">' + esc(t.t) + '</b>' + esc(t.d || '') + '</div>'
    )).join('') + '</div>';
  }
  if (o.points) out += o.points.map((p) => '<div class="note">' + esc(p) + '</div>').join('');
  return out;
}

export const COVER_LAYOUTS = {
  'annotated-illu': coverAnnotated,
  'tool-brief': coverToolBrief,
  'dev-dark': coverDevDark,
  'color-grid': coverColorGrid,
  'bento-stack': coverBentoStack,
  'layout-sample': coverLayoutSample,
  'diagram-poster': coverDiagramPoster,
  'pin-red': coverPinRed,
};
