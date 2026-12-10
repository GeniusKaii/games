/* ============================================================
 * EVA 文字冒险 · 剧情总入口
 *
 * 序 + 第 1 集（使徒袭来）+ 第 2 集（明日香 + 水天使战）→ 结局
 * 后续剧情已冻结在 story/_frozen/，暂不接入。
 * ============================================================ */

import { NODES as ACT1 } from './story/ep00.js';
import { NODES as ACT2 } from './story/ep02-end.js';

export const NODES = {
  ...ACT1,
  ...ACT2,
};

/* 起始节点 */
export const START = 'start';

/* 三条倾向线在界面上的名字 */
export const AXES = {
  sync: '同行',
  nerv: '知情',
  self: '自持',
};
