/* ============================================================
 * EVA 文字冒险 · 玩家自己的进程
 *
 * 分叉改变的不是主线，而是「你」现在处在什么位置。
 * 四样东西，都直接影响后面能选什么、NPC 怎么对你：
 *
 *   standing  你在这群人里的名声：-3 被排斥 … +3 被接受
 *   exposure  你被卷进 NERV 的程度：0 什么都不知道 … 5 已经在里面
 *   carries   你身上带着的东西（钥匙、别人的东西、一张纸…）
 *   known     别人知道关于你的事（说谎过、见过、参加过…）
 *
 * 这些不是数值好看用的，后面节点的 need 可以直接要求它们。
 * ============================================================ */

export function freshSelf() {
  return {
    standing: 0,
    exposure: 0,
    carries: [],   // 字符串数组，如 'lighter'
    known: [],     // 字符串数组，如 'lied'
  };
}

/* 选项的 e 里可以用这些键：
 *   'p:standing'  'p:exposure'   数值增减
 *   'carry:xxx'                  拿到东西
 *   'drop:xxx'                   失去东西
 *   'known:xxx'                  某件事被人知道
 */
export function applySelf(self, e) {
  if (!e) return;
  for (const k in e) {
    if (k === 'p:standing' || k === 'p:exposure') {
      const key = k.slice(2);
      self[key] += e[k];
    } else if (k.startsWith('carry:')) {
      const item = k.slice(6);
      if (!self.carries.includes(item)) self.carries.push(item);
    } else if (k.startsWith('drop:')) {
      const item = k.slice(5);
      self.carries = self.carries.filter(x => x !== item);
    } else if (k.startsWith('known:')) {
      const tag = k.slice(6);
      if (!self.known.includes(tag)) self.known.push(tag);
    }
  }
}

/* 选项门槛：need 可以是亲近度（'b:' 前缀）或自身状态 */
export function canTake(self, bonds, need) {
  if (!need) return true;
  for (const k in need) {
    const v = need[k];
    if (k.startsWith('b:')) {
      if ((bonds[k.slice(2)] || 0) < v) return false;
    } else if (k === 'p:standing') {
      if (self.standing < v) return false;
    } else if (k === 'p:exposure') {
      if (self.exposure < v) return false;
    } else if (k.startsWith('carry:')) {
      if (!self.carries.includes(k.slice(6))) return false;
    } else if (k.startsWith('known:')) {
      if (!self.known.includes(k.slice(6))) return false;
    }
  }
  return true;
}

/* 东西在界面上的名字 */
export const ITEM_NAMES = {
  lighter: '一只打火机',
  note: '一张写了字的纸',
  key: '一把不属于你的钥匙',
  badge: '一张门禁卡',
  photo: '一张照片',
  bandage: '一卷绷带',
  coin: '一枚硬币',
  tape: '一盘磁带',
};
