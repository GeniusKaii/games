/* ============================================================
 * EVA 文字冒险 · 剧情总入口
 *
 * 各集分文件写，这里合并成一张图。
 * ============================================================ */

import { NODES as EP01_05 } from './story/ep01-05.js';
import { NODES as EP06_10 } from './story/ep06-10.js';
import { NODES as EP11_15 } from './story/ep11-15.js';
import { NODES as EP16_20 } from './story/ep16-20.js';
import { NODES as EP21_26 } from './story/ep21-26.js';
import { NODES as EPILOGUE } from './story/epilogue.js';

export const NODES = {
  ...EP01_05,
  ...EP06_10,
  ...EP11_15,
  ...EP16_20,
  ...EP21_26,
  ...EPILOGUE,
};

/* 起始节点 */
export const START = 'start';

/* 三条倾向线在界面上的名字 */
export const AXES = {
  sync: '同行',
  nerv: '知情',
  self: '自持',
};
