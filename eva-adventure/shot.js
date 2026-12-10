/* ============================================================
 * 成绩图：canvas 画一张可分享的总结图
 * ============================================================ */

import { ITEM_NAMES } from './self.js';

/* 29x29 二维码（Version 3，纠错 M），指向本游戏 */
const QR_PATTERN = [
  '11111110010101111111101111111',
  '10000010011001110010101000001',
  '10111010011000100101001011101',
  '10111010011001010011101011101',
  '10111010011100111010001011101',
  '10000010111110010011001000001',
  '11111110101010101010101111111',
  '00000000000101001110100000000',
  '10010110101010100000010100000',
  '10011000101001001110111101001',
  '10011110010011101101011111110',
  '01110100110101011001011010110',
  '00111011100000100101111001011',
  '11100101010101100101110000000',
  '11001010001001101110111011111',
  '11000100001110011111011111010',
  '01110011001011001111110000010',
  '01101101101101101100001101001',
  '10000010101010101000011110011',
  '00101101001000100111101100011',
  '10010110011110011000111110100',
  '00000000111010101101100010111',
  '11111110000010001010101010010',
  '10000010101000111010100011100',
  '10111010010110001100111110011',
  '10111010101000000101101111110',
  '10111010001000101101100011101',
  '10000010000110101101101010010',
  '11111110110000101101101001010',
];

const W = 900;
const H = 1240;
const PAD = 60;

const C = {
  bg: '#0b0a10',
  ink: '#e6e2ea',
  dim: '#9a93a6',
  faint: '#5f5869',
  purple: '#a98cf0',
  orange: '#e0653a',
  green: '#3ddc97',
  line: '#241f30',
};

function font(size, weight) {
  return (weight || '400') + ' ' + size + 'px -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif';
}

function drawQR(ctx, x, y, size) {
  const n = QR_PATTERN.length;
  const quiet = 4;
  const total = n + quiet * 2;
  const cell = size / total;

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(x, y, size, size);

  ctx.fillStyle = '#0b0a10';
  const ox = x + quiet * cell;
  const oy = y + quiet * cell;
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (QR_PATTERN[r][c] === '1') {
        const px = Math.round(ox + c * cell);
        const py = Math.round(oy + r * cell);
        const px2 = Math.round(ox + (c + 1) * cell);
        const py2 = Math.round(oy + (r + 1) * cell);
        ctx.fillRect(px, py, px2 - px, py2 - py);
      }
    }
  }
}

/** 自动换行，返回下一行的 y */
function wrap(ctx, text, x, y, maxW, lineH) {
  const chars = String(text).split('');
  let line = '';
  for (const ch of chars) {
    const test = line + ch;
    if (ctx.measureText(test).width > maxW && line) {
      ctx.fillText(line, x, y);
      y += lineH;
      line = ch;
    } else {
      line = test;
    }
  }
  if (line) { ctx.fillText(line, x, y); y += lineH; }
  return y;
}

export function drawShot(end, state) {
  const cv = document.createElement('canvas');
  cv.width = W;
  cv.height = H;
  const ctx = cv.getContext('2d');

  // 背景
  ctx.fillStyle = C.bg;
  ctx.fillRect(0, 0, W, H);

  // 顶部两色条
  ctx.fillStyle = C.purple;
  ctx.fillRect(0, 0, W / 2, 6);
  ctx.fillStyle = C.orange;
  ctx.fillRect(W / 2, 0, W / 2, 6);

  let y = 88;

  // 品牌
  ctx.fillStyle = C.purple;
  ctx.font = font(32, '700');
  ctx.fillText('第三新东京市', PAD, y);
  y += 38;
  ctx.fillStyle = C.faint;
  ctx.font = font(20, '400');
  ctx.fillText('一个普通同学', PAD, y);
  y += 64;

  // 玩家名（单独一行，不和标题挤）
  ctx.fillStyle = C.dim;
  ctx.font = font(24, '400');
  ctx.fillText(state.player || '同学', PAD, y);
  y += 52;

  // 结局标题
  ctx.fillStyle = C.ink;
  ctx.font = font(46, '800');
  const titleClean = String(end.title).replace('结局 · ', '');
  ctx.fillText(titleClean, PAD, y);
  y += 44;

  // 副标题
  ctx.fillStyle = C.dim;
  ctx.font = font(22, '400');
  y = wrap(ctx, end.sub, PAD, y, W - PAD * 2, 34);
  y += 24;

  // 落幕句
  ctx.fillStyle = C.purple;
  ctx.font = font(23, '600');
  y = wrap(ctx, end.closing, PAD, y, W - PAD * 2, 36);
  y += 40;

  // 分隔线
  ctx.strokeStyle = C.line;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(PAD, y);
  ctx.lineTo(W - PAD, y);
  ctx.stroke();
  y += 44;

  // 羁绊
  ctx.fillStyle = C.faint;
  ctx.font = font(19, '400');
  ctx.fillText('羁绊', PAD, y);
  y += 14;

  const rows = [
    ['碇真嗣', state.bonds.shinji || 0, C.purple],
    ['绫波丽', state.bonds.rei || 0, '#7a5cc4'],
    ['明日香', state.bonds.asuka || 0, C.orange],
  ];
  const maxV = 20;
  const barX = PAD + 110;
  const barW = W - PAD * 2 - 110;

  rows.forEach(([name, v, color]) => {
    y += 34;
    ctx.fillStyle = C.dim;
    ctx.font = font(21, '400');
    ctx.fillText(name, PAD, y);
    ctx.fillStyle = C.line;
    ctx.fillRect(barX, y - 11, barW, 6);
    ctx.fillStyle = color;
    ctx.fillRect(barX, y - 11, Math.min(barW, barW * Math.min(1, v / maxV)), 6);
    y += 2;
  });
  y += 44;

  // 三条倾向
  ctx.fillStyle = C.faint;
  ctx.font = font(19, '400');
  ctx.fillText('这一路', PAD, y);
  y += 38;

  const axes = [
    ['同行', state.axes.sync || 0],
    ['知情', state.axes.nerv || 0],
    ['自持', state.axes.self || 0],
  ];
  let ax = PAD;
  axes.forEach(([name, v]) => {
    ctx.fillStyle = C.dim;
    ctx.font = font(20, '400');
    ctx.fillText(name, ax, y);
    ctx.fillStyle = C.ink;
    ctx.font = font(28, '700');
    ctx.fillText(String(v), ax + 68, y);
    ax += 168;
  });
  y += 42;

  // 身上带着
  if (state.self.carries && state.self.carries.length) {
    ctx.fillStyle = C.faint;
    ctx.font = font(19, '400');
    ctx.fillText('身上还带着', PAD, y);
    y += 32;
    ctx.fillStyle = C.dim;
    ctx.font = font(21, '400');
    const names = state.self.carries.map(k => ITEM_NAMES[k] || k).join('、');
    y = wrap(ctx, names, PAD, y, W - PAD * 2 - 250, 32);
  }

  // 底部：二维码在右，文案在左
  const qrSize = 190;
  const qrX = W - PAD - qrSize;
  const qrY = H - PAD - qrSize - 24;
  drawQR(ctx, qrX, qrY, qrSize);

  ctx.fillStyle = C.ink;
  ctx.font = font(25, '700');
  ctx.fillText('你也来玩', PAD, qrY + 54);
  ctx.fillStyle = C.faint;
  ctx.font = font(19, '400');
  ctx.fillText('扫码或打开', PAD, qrY + 92);
  ctx.fillStyle = C.purple;
  ctx.font = font(19, '400');
  ctx.fillText('kaii.fun/games/eva-adventure', PAD, qrY + 122);

  ctx.fillStyle = C.faint;
  ctx.font = font(18, '400');
  ctx.fillText('同人二次创作 · 共 ' + (state.log ? state.log.length : 0) + ' 个选择', PAD, H - 26);

  return cv;
}

export function saveShot(end, state) {
  const cv = drawShot(end, state);
  const a = document.createElement('a');
  a.download = '一个普通同学-' + end.key + '.png';
  a.href = cv.toDataURL('image/png');
  a.click();
}
