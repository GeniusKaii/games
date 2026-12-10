/* ============================================================
 * EVA 文字冒险 · 剧情总入口
 *
 * 目前开放到水天使战斗结束（第 1 集 + 第 2 集）。
 * 之后的剧情已冻结，文件保留但不再接入。
 * ============================================================ */

import { NODES as EP00 } from './story/ep00.js';
import { NODES as EP01 } from './story/ep01.js';
import { NODES as EP02_END } from './story/ep02-end.js';

export const NODES = {
  ...EP00,
  ...EP01,
  ...EP02_END,
};

/* 起始节点 */
export const START = 'start';

/* 三条倾向线在界面上的名字 */
export const AXES = {
  sync: '同行',
  nerv: '知情',
  self: '自持',
};
