/* ============================================================
 * EVA 文字冒险 · 主逻辑
 * ============================================================ */
import { NODES, START, AXES } from './story.js';
import { BONDS, applyEffect } from './bonds.js';
import { artSvg } from './art.js';
import { freshSelf, applySelf, canTake, ITEM_NAMES } from './self.js';
import { pickEnding } from './endings.js';
import { saveShot } from './shot.js';

const SAVE_KEY = 'eva-adventure-v2'; // C5：进度存在浏览器本地

const $ = id => document.getElementById(id);

function freshBonds() {
  const b = {};
  for (const k in BONDS) b[k] = 0;
  return b;
}

const state = {
  node: START,
  player: '',
  axes: { sync: 0, nerv: 0, self: 0 },
  bonds: freshBonds(),
  self: freshSelf(),
  log: [],
};

/* ---------------- 存档 C5 ---------------- */
function save() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify({
      node: state.node, player: state.player,
      axes: state.axes, bonds: state.bonds, self: state.self,
      log: state.log.slice(-200),
    }));
  } catch (e) {}
}

function load() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const d = JSON.parse(raw);
    if (!d || typeof d.node !== 'string' || !NODES[d.node]) return null;
    return d;
  } catch (e) { return null; }
}

function clearSave() {
  try { localStorage.removeItem(SAVE_KEY); } catch (e) {}
}

/* ---------------- 界面切换 ---------------- */
function show(id) {
  document.querySelectorAll('.view').forEach(v => v.classList.remove('on'));
  $(id).classList.add('on');
  window.scrollTo(0, 0);
}

function parseEp(ep) {
  if (!ep) return 0;
  const m = String(ep).match(/(\d+)/);
  return m ? parseInt(m[1], 10) : 0;
}

/* ---------------- 开场 ---------------- */
function begin(playerName) {
  state.player = playerName || '同学';
  state.node = START;
  state.axes = { sync: 0, nerv: 0, self: 0 };
  state.bonds = freshBonds();
  state.self = freshSelf();
  state.log = [];
  render();
  show('v-game');
}

/* ---------------- 渲染 ---------------- */
function render() {
  const n = NODES[state.node];
  if (!n) { console.error('missing node', state.node); return; }

  const epNum = parseEp(n.ep);
  // 目前开放到水天使战，共三段：序 / 第 1 集 / 第 2 集
  const pct = n.ending ? 100 : (epNum ? Math.min(96, Math.round(epNum / 3 * 100)) : 2);
  $('progFill').style.width = pct + '%';

  $('epTag').textContent = n.ep || '';
  $('scTitle').textContent = n.title || '';
  $('scPlace').textContent = n.place || '';
  $('scWho').textContent = n.who ? '出场：' + n.who : '';

  // 插图
  const artBox = $('scArt');
  const svg = n.art ? artSvg(n.art) : '';
  if (svg) {
    artBox.innerHTML = svg;
    artBox.hidden = false;
  } else {
    artBox.innerHTML = '';
    artBox.hidden = true;
  }

  // 正文
  const body = $('scText');
  body.innerHTML = '';
  n.text.forEach((line, i) => {
    const p = document.createElement('p');
    p.className = 'line';
    p.textContent = line;
    p.style.animationDelay = Math.min(i * 90, 900) + 'ms';
    body.appendChild(p);
  });

  // 选项：过滤门槛
  const box = $('scChoices');
  box.innerHTML = '';

  if (n.ending) {
    renderEnding(n, box);
  } else {
    const usable = n.choices.filter(c => canTake(state.self, state.bonds, c.need));
    usable.forEach((c, i) => {
      const b = document.createElement('button');
      b.className = 'choice';
      b.style.animationDelay = (Math.min(n.text.length * 90, 900) + 120 + i * 110) + 'ms';
      b.innerHTML = '<span class="ck">' + 'ABCD'[i] + '</span><span class="ct"></span>';
      b.querySelector('.ct').textContent = c.t;
      b.addEventListener('click', () => pick(c));
      box.appendChild(b);
    });
  }

  renderStatus();
  save();
}

function pick(c) {
  applyEffect(state.axes, state.bonds, c.e);
  applySelf(state.self, c.e);

  // 记下这次陪了谁（结局要用）
  if (c.e) {
    for (const k in c.e) {
      if (k.startsWith('b:') && c.e[k] > 0) {
        state.self.lastWith = k.slice(2);
      }
    }
  }

  state.log.push(state.node);
  state.node = c.to;
  render();
}

/* ---------------- 状态栏 ---------------- */
function renderStatus() {
  const box = $('axes');
  box.innerHTML = '';

  // 三条倾向
  const max = 40;
  for (const k in AXES) {
    const v = state.axes[k] || 0;
    const w = Math.max(0, Math.min(100, v / max * 100));
    const row = document.createElement('div');
    row.className = 'axis';
    row.innerHTML =
      '<span class="ax-name">' + AXES[k] + '</span>' +
      '<span class="ax-bar"><i style="width:' + w.toFixed(0) + '%"></i></span>';
    box.appendChild(row);
  }

  // 最亲近的人
  let top = null, topV = 0;
  for (const k in state.bonds) {
    if (state.bonds[k] > topV) { topV = state.bonds[k]; top = k; }
  }
  if (top) {
    const row = document.createElement('div');
    row.className = 'axis axis-bond';
    row.innerHTML = '<span class="ax-name">最近</span><span class="ax-who">' + BONDS[top] + '</span>';
    box.appendChild(row);
  }

  // 名声
  const st = state.self.standing;
  if (st !== 0) {
    const row = document.createElement('div');
    row.className = 'axis axis-bond';
    const label = st >= 2 ? '被接纳' : st <= -2 ? '被排斥' : '说不清';
    row.innerHTML = '<span class="ax-name">风评</span><span class="ax-who">' + label + '</span>';
    box.appendChild(row);
  }

  // 身上带着的东西
  if (state.self.carries.length) {
    const row = document.createElement('div');
    row.className = 'axis axis-items';
    const names = state.self.carries.map(k => ITEM_NAMES[k] || k);
    row.innerHTML = '<span class="ax-name">身上</span><span class="ax-who">' + names.join('、') + '</span>';
    box.appendChild(row);
  }
}

/* ---------------- 结局 ---------------- */
function renderEnding(n, box) {
  const s = state.axes;
  const note = $('endNote');
  note.hidden = false;

  // 按羁绊挑结局
  const end = pickEnding(state.bonds, state.self);
  state.endKey = end.key;

  // 结局标题 + 副标题
  note.innerHTML =
    '<p class="end-title">' + escapeHtml(end.title) + '</p>' +
    '<p class="end-sub">' + escapeHtml(end.sub) + '</p>';

  // 结局正文
  const body = $('scText');
  body.innerHTML = '';
  end.text.forEach((line, i) => {
    const p = document.createElement('p');
    p.className = 'line';
    p.textContent = line;
    p.style.animationDelay = Math.min(i * 70, 1200) + 'ms';
    body.appendChild(p);
  });

  // 落幕那一句
  const close = document.createElement('p');
  close.className = 'end-closing';
  close.textContent = end.closing;
  body.appendChild(close);

  const b1 = document.createElement('button');
  b1.className = 'choice';
  b1.innerHTML = '<span class="ck">A</span><span class="ct"></span>';
  b1.querySelector('.ct').textContent = '保存这张成绩图';
  b1.addEventListener('click', () => saveShot(end, state));

  const b2 = document.createElement('button');
  b2.className = 'choice';
  b2.innerHTML = '<span class="ck">B</span><span class="ct"></span>';
  b2.querySelector('.ct').textContent = '从头再玩一次（这次走另一条线）';
  b2.addEventListener('click', () => {
    clearSave();
    state.node = START;
    state.axes = { sync: 0, nerv: 0, self: 0 };
    state.bonds = freshBonds();
    state.self = freshSelf();
    state.log = [];
    render();
  });

  const b3 = document.createElement('button');
  b3.className = 'choice';
  b3.innerHTML = '<span class="ck">C</span><span class="ct"></span>';
  b3.querySelector('.ct').textContent = '回到标题';
  b3.addEventListener('click', () => show('v-title'));

  box.appendChild(b1);
  box.appendChild(b2);
  box.appendChild(b3);
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, m =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
}

/* ---------------- 事件 ---------------- */
$('btnStart').addEventListener('click', () => {
  const v = ($('nameIn').value || '').trim();
  begin(v || '同学');
});

$('nameIn').addEventListener('keydown', e => {
  if (e.key === 'Enter') $('btnStart').click();
});

$('btnTitle').addEventListener('click', () => show('v-title'));

/* 读档 C5 */
const saved = load();
if (saved) {
  const box = $('resumeBox');
  box.hidden = false;
  $('resumeInfo').textContent =
    (saved.player || '同学') + ' · ' + (NODES[saved.node] ? (NODES[saved.node].ep + ' ' + NODES[saved.node].title) : '进度');
  $('btnResume').addEventListener('click', () => {
    state.node = saved.node;
    state.player = saved.player || '同学';
    state.axes = saved.axes || { sync: 0, nerv: 0, self: 0 };
    state.bonds = saved.bonds || freshBonds();
    state.self = saved.self || freshSelf();
    state.log = saved.log || [];
    render();
    show('v-game');
  });
}
