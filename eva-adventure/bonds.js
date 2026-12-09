/* ============================================================
 * EVA 文字冒险 · 角色亲近度
 *
 * 和三条倾向（sync/nerv/self）并列，但专门记录对具体人物的关系。
 * 早期选择推高某个人的亲近度，后面那几集里会出现只有亲近才有的场景。
 *
 * 初始都是 0，范围大致 -3 ~ +8。
 * ============================================================ */

export const BONDS = {
  shinji: '碇真嗣',
  rei: '绫波丽',
  asuka: '明日香',
  touji: '铃原冬二',
  kensuke: '相田剑介',
  misato: '葛城美里',
  kaworu: '渚薰',
};

/* 选项里的 e 可以是 sync/nerv/self，也可以是用 "b:" 前缀的人物亲近度，例如 { 'b:asuka': 2 } */
export function applyEffect(axes, bonds, e) {
  if (!e) return;
  for (const k in e) {
    if (k.startsWith('b:')) {
      const who = k.slice(2);
      if (who in bonds) bonds[who] += e[k];
    } else if (k in axes) {
      axes[k] += e[k];
    }
  }
}

/* 判断某条支线要不要出现：条件形如 { 'b:asuka': 3 } 表示亲近度 >= 3 */
export function meetBond(bonds, need) {
  if (!need) return true;
  for (const k in need) {
    if ((bonds[k.slice(2)] || 0) < need[k]) return false;
  }
  return true;
}
