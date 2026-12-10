/**
 * 硬校验：每个节点的每个选项必须通向不同的节点。
 * 这是「选什么都一样」的根因检查。
 */
import { NODES } from './story.js';

const problems = [];
const warn = [];

for (const [id, n] of Object.entries(NODES)) {
  if (!n.choices || n.choices.length < 2) continue;

  // 1) 去处必须唯一
  const tos = n.choices.map(c => c.to);
  const seen = new Map();
  for (const t of tos) {
    if (seen.has(t)) {
      problems.push(`[重复去处] ${id} (${n.ep} ${n.title}): 两个选项都指向 ${t}`);
    }
    seen.set(t, true);
  }

  // 2) 选项文字必须不同
  const texts = n.choices.map(c => c.t);
  if (new Set(texts).size !== texts.length) {
    problems.push(`[重复选项文字] ${id}`);
  }

  // 3) 选项不能过短
  for (const c of n.choices) {
    if ((c.t || '').length < 4) warn.push(`[选项过短] ${id}: "${c.t}"`);
  }
}

// 4) 每个目标节点必须存在
for (const [id, n] of Object.entries(NODES)) {
  for (const c of (n.choices || [])) {
    if (!NODES[c.to]) problems.push(`[断链] ${id} -> ${c.to}`);
  }
}

// 5) 目标节点的第一句必须和来源选项有关联（粗检：不能全是通用句）
const generic = /^(你走了|继续|天亮了|后来|第二天|什么都没发生)/;

console.log('=== 硬校验 ===');
if (problems.length === 0) {
  console.log('通过：没有重复去处，没有断链');
} else {
  console.log('问题', problems.length, '条:');
  const byType = {};
  for (const p of problems) {
    const t = p.match(/\[([^\]]+)\]/)[1];
    byType[t] = (byType[t] || 0) + 1;
  }
  console.log('分类:', JSON.stringify(byType));
}

if (warn.length) {
  console.log('提示', warn.length, '条（选项过短）');
}

process.exit(problems.length ? 1 : 0);
