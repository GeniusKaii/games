/* ============================================================
 * EVA 文字冒险 · 主逻辑
 * ============================================================ */
import { NODES, START, AXES } from './story.js';

const SAVE_KEY = 'eva-adventure-v1'; // C5：进度存在浏览器本地

const $ = id => document.getElementById(id);

const state = {
  node: START,
  player: '',
  axes: { sync: 0, nerv: 0, self: 0 },
  log: [],            // 走过的节点 id
};

/* ---------------- 存档 C5 ---------------- */
function save() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify({
      node: state.node, player: state.player,
      axes: state.axes, log: state.log.slice(-200),
    }));
  } catch (e) { /* 隐私模式下写不进去，忽略 */ }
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

/* 从 "第 12 集" / "序" / "尾声" 里取集数 */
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
  state.log = [];
  render();
  show('v-game');
}

/* ---------------- 渲染一场戏 ---------------- */
function render() {
  const n = NODES[state.node];
  if (!n) { console.error('missing node', state.node); return; }

  // 进度：按「第几集 / 共 26 集」算，比按节点数直观
  const epNum = parseEp(n.ep);
  // 尾声没有集号，按满进度显示
  const pct = n.ep === '尾声' ? 100 : (epNum ? Math.min(97, Math.round(epNum / 26 * 100)) : 2);
  $('progFill').style.width = pct + '%';

  // 集数 / 标题 / 地点
  $('epTag').textContent = n.ep || '';
  $('scTitle').textContent = n.title || '';
  $('scPlace').textContent = n.place || '';
  $('scWho').textContent = n.who ? '出场：' + n.who : '';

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

  // 选项
  const box = $('scChoices');
  box.innerHTML = '';

  if (n.ending) {
    renderEnding(n, box);
  } else {
    n.choices.forEach((c, i) => {
      const b = document.createElement('button');
      b.className = 'choice';
      b.style.animationDelay = (Math.min(n.text.length * 90, 900) + 120 + i * 110) + 'ms';
      b.innerHTML = '<span class="ck">' + 'ABCD'[i] + '</span><span class="ct"></span>';
      b.querySelector('.ct').textContent = c.t;
      b.addEventListener('click', () => pick(c));
      box.appendChild(b);
    });
  }

  // 三条倾向线
  renderAxes();
  save(); // C5
}

function pick(c) {
  // 记录倾向
  if (c.e) {
    for (const k in c.e) {
      if (k in state.axes) state.axes[k] += c.e[k];
    }
  }
  state.log.push(state.node);
  state.node = c.to;
  render();
}

/* ---------------- 倾向展示 ---------------- */
function renderAxes() {
  const box = $('axes');
  box.innerHTML = '';
  const max = 40; // 只用于条的长度，不是上限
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
}

/* ---------------- 结局 ---------------- */
function renderEnding(n, box) {
  const s = state.axes;

  // 结局摘要：三条倾向里最高的那条
  let main = 'self';
  if (s.sync >= s.nerv && s.sync >= s.self) main = 'sync';
  else if (s.nerv >= s.sync && s.nerv >= s.self) main = 'nerv';

  const note = $('endNote');
  note.hidden = false;
  note.innerHTML =
    '<p class="end-line">' + escapeHtml(state.player) + '，你走到了这里。</p>' +
    '<p class="end-sub">你与他们的距离：' + s.sync + '　你在故事里的知情：' + s.nerv + '　你守住自己：' + s.self + '</p>';

  const b1 = document.createElement('button');
  b1.className = 'choice';
  b1.innerHTML = '<span class="ck">A</span><span class="ct"></span>';
  b1.querySelector('.ct').textContent = '从头再玩一次';
  b1.addEventListener('click', () => {
    clearSave();
    state.node = START;
    state.axes = { sync: 0, nerv: 0, self: 0 };
    state.log = [];
    render();
  });

  const b2 = document.createElement('button');
  b2.className = 'choice';
  b2.innerHTML = '<span class="ck">B</span><span class="ct"></span>';
  b2.querySelector('.ct').textContent = '回到标题';
  b2.addEventListener('click', () => {
    show('v-title');
  });

  box.appendChild(b1);
  box.appendChild(b2);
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
    state.log = saved.log || [];
    render();
    show('v-game');
  });
}
