// scripts/lib/html.mjs — 公共 HTML/属性转义、模板替换与基础文本片段
export function esc(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function safeToken(s) {
  return String(s == null ? '' : s).replace(/[^a-zA-Z0-9_-]/g, '');
}

export function safeColor(s) {
  const v = String(s == null ? '' : s).trim();
  return /^#[0-9a-fA-F]{3,8}$/.test(v) ? v : 'transparent';
}

export function ic(name) {
  return '<svg class="ic"><use href="#ic-' + safeToken(name) + '"/></svg>';
}

export function hl(text, accent) {
  const str = String(text == null ? '' : text);
  if (!accent) return esc(str);
  const i = str.indexOf(accent);
  if (i < 0) return esc(str);
  return esc(str.slice(0, i)) + '<span class="acc">' + esc(accent) + '</span>' + esc(str.slice(i + accent.length));
}

export function titleHtml(t, accent) {
  if (Array.isArray(t)) return t.map((x) => hl(x, accent)).join('<br>');
  return hl(t, accent);
}

export function chip(t) {
  const s = String(t);
  if (s.charAt(0) === '*' || s.indexOf('★') === 0) {
    return '<span class="chip accent">' + ic('star') + esc(s.replace(/^[★*]\s*/, '')) + '</span>';
  }
  return '<span class="chip">' + esc(s) + '</span>';
}

export function chips(tags) {
  return '<div class="tags">' + (tags || []).map(chip).join('') + '</div>';
}

export function fillTemplate(tpl, map) {
  let out = tpl;
  Object.keys(map).forEach((k) => {
    out = out.split('{{' + k + '}}').join(map[k]);
  });
  return out;
}
