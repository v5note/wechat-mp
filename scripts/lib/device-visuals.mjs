// scripts/lib/device-visuals.mjs — 画面风格组件（手机 / 电脑 / Bento 卡片墙 / 流程图 / 产品宣传台）
import { esc, ic, safeToken } from './html.mjs';
import { dataUri } from './assets.mjs';

let _uid = 0;
function uid(prefix) {
  _uid += 1;
  return prefix + '-' + _uid;
}

// ---------- phone mockup ----------
function phoneStatus(o) {
  return '<div class="pstatus"><span class="ptime">' + esc(o.time || '9:41') + '</span>' +
    '<span class="pstat"><i class="pbar b1"></i><i class="pbar b2"></i><i class="pbar b3"></i><i class="pbatt"></i></span></div>';
}

function phoneChat(o) {
  const msgs = o.messages || [
    { from: 'them', text: '把仓库地址发我，我帮你画一张架构图' },
    { from: 'me', text: 'https://github.com/acme/atlas' },
    { from: 'them', text: '解析完成：42 个模块，3 处循环依赖', card: { t: '架构图已生成', s: 'PNG / SVG / 链接' } },
  ];
  const body = msgs.map((m) => {
    const cls = m.from === 'me' ? ' me' : '';
    const card = m.card ? '<div class="pmcard"><div class="pic"></div><div><div class="pt">' + esc(m.card.t || '') +
      '</div><div class="ps">' + esc(m.card.s || '') + '</div></div></div>' : '';
    return '<div class="pmsg' + cls + '">' + esc(m.text || '') + card + '</div>';
  }).join('');
  return '<div class="pchathead"><span class="pback">‹</span><span class="pav">' + esc(o.avatar || (o.name || 'A').charAt(0)) + '</span>' +
    '<span class="pname">' + esc(o.name || 'Atlas 助手') + '</span><span class="pdots">···</span></div>' +
    '<div class="pmsgs"><div class="pday">' + esc(o.day || '今天 09:41') + '</div>' + body + '</div>' +
    '<div class="pinput"><span class="pplus">+</span><span class="pfield">' + esc(o.input || '发消息…') + '</span></div>';
}

function phoneFeed(o) {
  const items = o.items || [
    { t: '一张图看懂整个项目', d: '架构 / 调用 / 依赖' },
    { t: '新人接手，先看这三张图', d: '入口 / 模块 / 数据' },
    { t: '循环依赖，怎么拆', d: '识别 / 解耦 / 验证' },
  ];
  const first = items[0] || {};
  const rows = items.slice(1).map((x) => (
    '<div class="plistrow"><div class="pdot"></div><div class="pl"><b>' + esc(x.t || '') + '</b><span>' + esc(x.d || '') + '</span></div></div>'
  )).join('');
  return '<div class="pfeedhead"><b>' + esc(o.title || '发现') + '</b><span class="psearch">' + ic('search') + ' 搜索</span></div>' +
    '<div class="pfeature"><div class="pthumb"></div><div class="pftxt"><b>' + esc(first.t || '') + '</b><span>' + esc(first.d || '') + '</span></div></div>' +
    rows +
    '<div class="ptabbar"><span class="ptab on">' + ic('spark') + '精选</span><span class="ptab">' + ic('grid') + '专题</span>' +
    '<span class="ptab">' + ic('users') + '关注</span><span class="ptab">' + ic('cube') + '我的</span></div>';
}

function phoneApp(o) {
  const stats = o.stats || [{ num: '42', label: '模块' }, { num: '3', label: '循环依赖' }, { num: '8', label: '入口' }];
  const rows = o.items || [
    { icon: 'layers', t: '架构图已更新', d: '2 分钟前 · 42 个模块' },
    { icon: 'branch', t: '发现 3 处循环依赖', d: '建议先解耦 core 与 api' },
    { icon: 'share', t: '导出 PNG / SVG', d: '可直接放进评审文档' },
  ];
  const statHtml = stats.map((s) => '<div class="pstatbox"><b>' + esc(s.num) + '</b><span>' + esc(s.label) + '</span></div>').join('');
  const rowHtml = rows.map((x) => (
    '<div class="papprow"><div class="pic">' + ic(x.icon || 'cube') + '</div><div class="ptxt"><b>' + esc(x.t || '') +
    '</b><span>' + esc(x.d || '') + '</span></div><span class="pgo">›</span></div>'
  )).join('');
  const heights = [38, 62, 48, 76, 54, 88, 66];
  const bars = heights.map((h) => '<i style="height:' + h + '%"></i>').join('');
  return '<div class="papphead"><b>' + esc(o.title || '工作台') + '</b><span class="pav">' + esc(o.avatar || 'A') + '</span></div>' +
    '<div class="pstatrow">' + statHtml + '</div>' +
    '<div class="papphero"><div class="pht">' + esc(o.chartTitle || '本周结构变化') + '</div><div class="phb">' + bars + '</div></div>' +
    '<div class="papplist">' + rowHtml + '</div>' +
    '<div class="ptabbar"><span class="ptab on">' + ic('grid') + '概览</span><span class="ptab">' + ic('layers') + '项目</span>' +
    '<span class="ptab">' + ic('chart') + '报表</span><span class="ptab">' + ic('users') + '我的</span></div>';
}

export function phone(o = {}) {
  const screen = o.screen || 'chat';
  const inner = screen === 'feed' ? phoneFeed(o) : (screen === 'app' ? phoneApp(o) : phoneChat(o));
  return '<div class="phonewrap"><div class="phone">' +
    '<span class="pside vol"></span><span class="pside vol2"></span><span class="pside pwr"></span>' +
    '<div class="pscreen">' + phoneStatus(o) + '<div class="pbody">' + inner + '</div></div>' +
    '<div class="pnotch"></div><div class="phome"></div>' +
    '</div></div>';
}

// ---------- desktop / mac window ----------
function deskContent(o) {
  const ui = o.ui || 'dashboard';
  if (ui === 'editor') {
    const lines = (o.lines || [
      'import { parse } from "./core"',
      'import { render } from "./view"',
      '',
      'const repo = parse(input);',
      'const graph = build(repo);',
      'render(graph, { theme: "dark" });',
    ]).map((l, i) => '<span class="' + (i === 3 ? 'ck' : (i === 4 ? 'cs' : '')) + '">' + esc(l) + '</span>').join('\n');
    return '<div class="dcode">' + lines + '</div>';
  }
  if (ui === 'list') {
    const lines = (o.list || ['五步出稿清单', '2 版本 × 2 格式', '视频号三件套']).map((t, i) => (
      '<div class="lrow' + (i === 0 ? ' on' : '') + '"><span class="lno">' + (i + 1) + '</span><span>' + esc(t) + '</span></div>'
    )).join('');
    return '<div class="llist">' + lines + '</div>';
  }
  if (ui === 'board') {
    const col = (n) => {
      let s = '<div class="mcard" style="flex:1;gap:8px">';
      for (let i = 0; i < n; i++) s += '<div class="ml ' + (i % 2 ? 'w2' : 'w3') + '"></div>';
      return s + '</div>';
    };
    return '<div class="drow" style="flex:1">' + col(3) + col(4) + col(2) + '</div>';
  }
  const stats = o.stats || [{ num: '42', label: '模块' }, { num: '128', label: '依赖' }, { num: '3', label: '待处理' }];
  const statHtml = stats.map((s) => {
    const big = s.num != null ? s.num : s.v;
    const lb = s.label != null ? s.label : s.k;
    return '<div class="dstat"><b>' + esc(big) + '</b><span>' + esc(lb) + '</span></div>';
  }).join('');
  const heights = [42, 66, 52, 78, 58, 88, 70, 62];
  const bars = heights.map((h) => '<i class="mbar" style="height:' + h + '%"></i>').join('');
  return '<div class="dstatrow">' + statHtml + '</div>' +
    '<div class="dchart">' + bars + '</div>' +
    '<div class="drow"><div class="mcard"><div class="ml w2"></div><div class="ml w1"></div></div>' +
    '<div class="mcard"><div class="ml w3"></div><div class="ml w2"></div></div></div>';
}

export function desktop(o = {}) {
  let winStyle = '';
  if (o.size === 'sm' || o.viewH) {
    winStyle = '--winbody:' + (Number(o.viewH) || 270) + 'px;--winhead:' + (o.size === 'sm' ? 40 : 50) + 'px';
  }
  const nav = o.nav || [
    { icon: 'grid', t: '概览' }, { icon: 'layers', t: '项目' }, { icon: 'branch', t: '架构图' },
    { icon: 'chart', t: '调用链' }, { icon: 'cube', t: '设置' },
  ];
  const navHtml = nav.map((n, i) => '<div class="wnav' + (i === 0 ? ' on' : '') + '">' + ic(n.icon || 'cube') + esc(n.t || '') + '</div>').join('');
  const tabs = (o.tabs || ['概览', '结构', '导出']).map((t, i) => '<span class="wintab' + (i === 0 ? ' on' : '') + '">' + esc(t) + '</span>').join('');
  const dock = o.dock === false ? '' : '<div class="ddock"><i class="on"></i><i></i><i></i><i></i><i></i></div>';
  return '<div class="desktop' + (o.size === 'sm' ? ' sm' : '') + '"' + (winStyle ? ' style="' + winStyle + '"' : '') + '>' +
    '<div class="menubar"><span class="mblogo">◆</span><span class="mbmenu">文件</span><span class="mbmenu">编辑</span>' +
    '<span class="mbmenu">视图</span><span class="mbmenu">窗口</span><span class="mbmenu">帮助</span>' +
    '<span class="mbright">' + esc(o.time || '9:41') + '</span></div>' +
    '<div class="deskwin"><div class="winbar"><span class="bdot r"></span><span class="bdot y"></span><span class="bdot g"></span>' +
    '<span class="wintitle">' + esc(o.app || 'Atlas Studio') + '</span><span class="wintabs">' + tabs + '</span></div>' +
    '<div class="winbody"><div class="winside">' + navHtml + '</div><div class="winc">' + deskContent(o) + '</div></div></div>' +
    dock + '</div>';
}

// ---------- bento / card wall ----------
export function bento(items, cols) {
  const c = Number(cols) || (items && items.length >= 6 ? 3 : 2);
  const cells = (items || []).map((x) => {
    const span = x.span ? ' span' + safeToken(x.span) : '';
    const tone = x.tone === 'ink' ? ' ink solid' : (x.tone ? ' ' + safeToken(x.tone) : '');
    const cls = 'bcell' + span + (x.tall ? ' tall' : '') + tone;
    const head = x.icon ? '<div class="bico">' + ic(x.icon) + '</div>' : '';
    const num = x.num != null ? '<div class="bignum">' + esc(x.num) + '</div>' : '';
    const tags = (x.tags || []).length ? '<div class="btags">' + x.tags.map((t) => '<span class="btag">' + esc(t) + '</span>').join('') + '</div>' : '';
    return '<div class="' + cls + '" style="color:' + (x.tone ? '#fff' : 'var(--text)') + '">' + head + '<div class="bt">' + esc(x.t || '') + '</div>' +
      (x.d ? '<div class="bd">' + esc(x.d) + '</div>' : '') + num + tags +
      (x.ghost ? '<div class="bnum">' + esc(x.ghost) + '</div>' : '') + '</div>';
  }).join('');
  return '<div class="bento c' + c + '">' + cells + '</div>';
}

// ---------- flowchart (HTML nodes + SVG connectors) ----------
export function flowchart(o = {}) {
  const W = 936;
  const cx = W / 2;
  const nodes = [];
  const edges = [];
  const labels = [];
  let y = 0;
  const start = { kind: 'start', x: cx - 190, y: 0, w: 380, h: 76, t: o.start || '开始' };
  nodes.push(start);
  y = 76 + 52;
  const steps = o.steps || [];
  steps.forEach((s, i) => {
    nodes.push({ kind: 'step', x: cx - 280, y: y, w: 560, h: 88, t: s.t || '', d: s.d || '', num: s.num || (i + 1) });
    y += 88 + 44;
  });
  const dec = o.decision ? { kind: 'decision', x: cx - 180, y: y, w: 360, h: 168, t: o.decision.q || '' } : null;
  if (dec) {
    nodes.push(dec);
    y += 168 + 42;
  }
  let yes = null;
  let no = null;
  if (dec) {
    const bw = 356;
    const bh = 124;
    yes = { kind: 'branch', x: 20, y: y, w: bw, h: bh, t: (o.decision.yes || {}).t || '是', d: (o.decision.yes || {}).d || '', tag: o.yesLabel || '是' };
    no = { kind: 'branch', x: W - 20 - bw, y: y, w: bw, h: bh, t: (o.decision.no || {}).t || '否', d: (o.decision.no || {}).d || '', tag: o.noLabel || '否' };
    nodes.push(yes, no);
    y += bh + 44;
  }
  const end = { kind: 'end', x: cx - 190, y: y, w: 380, h: 76, t: o.end || '结束' };
  nodes.push(end);
  const H = y + 76;

  const chain = [start].concat(steps.map((_, i) => nodes[1 + i]));
  if (dec) chain.push(dec);
  for (let i = 0; i < chain.length - 1; i++) {
    const a = chain[i];
    const b = chain[i + 1];
    edges.push({ d: 'M ' + cx + ' ' + (a.y + a.h) + ' L ' + cx + ' ' + b.y });
  }
  if (!dec) {
    const last = steps.length ? nodes[steps.length] : start;
    edges.push({ d: 'M ' + cx + ' ' + (last.y + last.h) + ' L ' + cx + ' ' + end.y });
  } else {
    const dcy = dec.y + dec.h / 2;
    const ycx = yes.x + yes.w / 2;
    const ncx = no.x + no.w / 2;
    edges.push({ d: 'M ' + dec.x + ' ' + dcy + ' L ' + ycx + ' ' + dcy + ' L ' + ycx + ' ' + yes.y });
    edges.push({ d: 'M ' + (dec.x + dec.w) + ' ' + dcy + ' L ' + ncx + ' ' + dcy + ' L ' + ncx + ' ' + no.y });
    labels.push({ x: (dec.x + ycx) / 2 - 14, y: dcy - 34, t: o.yesLabel || '是' });
    labels.push({ x: (dec.x + ncx) / 2 - 14, y: dcy - 34, t: o.noLabel || '否' });
    const mergeY = yes.y + yes.h + 22;
    edges.push({ d: 'M ' + ycx + ' ' + (yes.y + yes.h) + ' L ' + ycx + ' ' + mergeY + ' L ' + cx + ' ' + mergeY + ' L ' + cx + ' ' + end.y });
    edges.push({ d: 'M ' + ncx + ' ' + (no.y + no.h) + ' L ' + ncx + ' ' + mergeY + ' L ' + cx + ' ' + mergeY + ' L ' + cx + ' ' + end.y });
  }

  const mid = uid('fc');
  const nodeHtml = nodes.map((n) => {
    const style = 'left:' + n.x + 'px;top:' + n.y + 'px;width:' + n.w + 'px;height:' + n.h + 'px';
    if (n.kind === 'decision') {
      return '<div class="fcdecision" style="' + style + '"><svg viewBox="0 0 ' + n.w + ' ' + n.h + '" preserveAspectRatio="none">' +
        '<polygon points="' + (n.w / 2) + ',2 ' + (n.w - 2) + ',' + (n.h / 2) + ' ' + (n.w / 2) + ',' + (n.h - 2) + ' 2,' + (n.h / 2) + '"></polygon></svg>' +
        '<div class="fdtext">' + esc(n.t) + '</div></div>';
    }
    const cls = 'fcnode ' + n.kind;
    return '<div class="' + cls + '" style="' + style + '">' +
      (n.num != null ? '<div class="fcnum">' + esc(n.num) + '</div>' : '') +
      (n.tag ? '<div class="fctag">' + esc(n.tag) + '</div>' : '') +
      '<div class="fct">' + esc(n.t) + '</div>' + (n.d ? '<div class="fcd">' + esc(n.d) + '</div>' : '') + '</div>';
  }).join('');

  const edgeHtml = edges.map((e) => '<path class="fcedge" d="' + e.d + '" marker-end="url(#' + mid + ')"></path>').join('');
  const labelHtml = labels.map((l) => '<div class="fclabel" style="left:' + l.x + 'px;top:' + l.y + 'px">' + esc(l.t) + '</div>').join('');

  return '<div class="flowchartwrap"><div class="fchart" style="width:' + W + 'px;height:' + H + 'px">' +
    '<svg class="fclines" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '">' +
    '<defs><marker id="' + mid + '" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">' +
    '<path class="fcarrow" d="M0,0 L10,5 L0,10 z"></path></marker></defs>' + edgeHtml + '</svg>' +
    nodeHtml + labelHtml + '</div></div>';
}

// ---------- product promo stage ----------
export function promoStage(o = {}) {
  let device;
  if (o.src) {
    device = '<div class="pdev pdev-shot"><div class="shot"><img src="' + dataUri(o.src) + '"></div></div>';
  } else if (o.device === 'desktop') {
    device = '<div class="pdev pdev-desk">' + desktop({ app: o.app || 'Atlas Studio', ui: o.ui || 'dashboard', dock: false }) + '</div>';
  } else {
    device = '<div class="pdev pdev-phone">' + phone({ screen: o.screen || 'app', name: o.app || 'Atlas', items: o.items }) + '</div>';
  }
  const tags = (o.tags || ['一句话出图', '四种视图', '随仓库更新']).slice(0, 3);
  const floats = tags.map((t, i) => '<div class="pfloat f' + (i + 1) + '">' + ic('check') + esc(t) + '</div>').join('');
  const price = o.price ? '<div class="pprice"><b>' + esc(o.price) + '</b>' + (o.priceNote ? '<span>' + esc(o.priceNote) + '</span>' : '') + '</div>' : '';
  return '<div class="pstage"><div class="pglow"></div><div class="pring"></div>' + device + floats + price + '</div>';
}
