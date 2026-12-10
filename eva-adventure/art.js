/* ============================================================
 * EVA 文字冒险 · 场景插图
 *
 * C4：不使用原作角色图像。这里全部是抽象图形——
 * 城市剖面、倒三角、地平线、雪原、走廊、驾驶舱内部、月亮。
 *
 * 用法：节点上加 `art: '名字'`，渲染时在正文上方插一张 SVG。
 * ============================================================ */

const ART = {
  /* 城市：第三新东京市，地面上的高楼与山 */
  city: `<svg viewBox="0 0 640 240" xmlns="http://www.w3.org/2000/svg" class="art-svg">
    <defs>
      <linearGradient id="citySky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#12101a"/><stop offset="100%" stop-color="#0b0a10"/>
      </linearGradient>
    </defs>
    <rect width="640" height="240" fill="url(#citySky)"/>
    <path d="M0 150 L90 60 L170 105 L250 45 L340 110 L430 70 L520 120 L640 85 L640 240 L0 240 Z"
          fill="#1a1522" stroke="#2a2238" stroke-width="1"/>
    <g fill="#241c30" stroke="#3a2f4d" stroke-width="0.8">
      <rect x="120" y="168" width="26" height="72"/>
      <rect x="176" y="150" width="20" height="90"/>
      <rect x="236" y="176" width="34" height="64"/>
      <rect x="300" y="158" width="22" height="82"/>
      <rect x="356" y="184" width="40" height="56"/>
      <rect x="424" y="162" width="24" height="78"/>
      <rect x="486" y="172" width="30" height="68"/>
    </g>
    <g fill="#e0653a" opacity="0.5">
      <rect x="126" y="176" width="4" height="4"/><rect x="136" y="186" width="4" height="4"/>
      <rect x="182" y="160" width="4" height="4"/><rect x="242" y="186" width="4" height="4"/>
      <rect x="306" y="168" width="4" height="4"/><rect x="430" y="172" width="4" height="4"/>
    </g>
  </svg>`,

  /* 倒三角：NERV 的形状 */
  nerv: `<svg viewBox="0 0 640 240" xmlns="http://www.w3.org/2000/svg" class="art-svg">
    <rect width="640" height="240" fill="#0b0a10"/>
    <g opacity="0.28" stroke="#a98cf0" fill="none" stroke-width="1">
      <path d="M320 40 L470 210 L170 210 Z"/>
      <path d="M320 62 L446 200 L194 200 Z"/>
      <path d="M320 84 L422 190 L218 190 Z"/>
    </g>
    <path d="M320 40 L470 210 L170 210 Z" fill="none" stroke="#a98cf0" stroke-width="2"/>
    <path d="M320 118 L262 210" stroke="#e0653a" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="320" cy="118" r="3" fill="#e0653a"/>
  </svg>`,

  /* 走廊：学校走廊，透视 */
  hall: `<svg viewBox="0 0 640 240" xmlns="http://www.w3.org/2000/svg" class="art-svg">
    <rect width="640" height="240" fill="#0d0b13"/>
    <g stroke="#231c30" stroke-width="1" fill="none">
      <path d="M0 30 L300 100 M640 30 L340 100 M0 210 L300 140 M640 210 L340 140"/>
      <path d="M60 240 L300 140 M580 240 L340 140"/>
      <rect x="300" y="100" width="40" height="40"/>
    </g>
    <g fill="#1a1424" stroke="#2a2238" stroke-width="0.8">
      <rect x="80" y="70" width="60" height="90"/>
      <rect x="180" y="88" width="50" height="72"/>
      <rect x="410" y="88" width="50" height="72"/>
      <rect x="500" y="70" width="60" height="90"/>
    </g>
    <rect x="300" y="100" width="40" height="40" fill="#3a2f4d" opacity="0.5"/>
  </svg>`,

  /* 地平线：空旷的郊外/废墟 */
  plain: `<svg viewBox="0 0 640 240" xmlns="http://www.w3.org/2000/svg" class="art-svg">
    <rect width="640" height="240" fill="#0b0a10"/>
    <line x1="0" y1="150" x2="640" y2="150" stroke="#2a2238" stroke-width="1"/>
    <path d="M0 150 L640 150 L640 240 L0 240 Z" fill="#0f0c15"/>
    <g stroke="#1e1830" stroke-width="1">
      <path d="M120 150 L100 118"/><path d="M240 150 L228 112"/><path d="M420 150 L436 120"/>
    </g>
    <circle cx="500" cy="70" r="26" fill="#1a1424" stroke="#3a2f4d" stroke-width="1"/>
  </svg>`,

  /* 驾驶舱内部：圆形的座舱轮廓 */
  entry: `<svg viewBox="0 0 640 240" xmlns="http://www.w3.org/2000/svg" class="art-svg">
    <rect width="640" height="240" fill="#0b0a10"/>
    <ellipse cx="320" cy="120" rx="150" ry="105" fill="none" stroke="#2a2238" stroke-width="2"/>
    <ellipse cx="320" cy="120" rx="120" ry="84" fill="#0f0c15" stroke="#3a2f4d" stroke-width="1"/>
    <g stroke="#7a5cc4" stroke-width="1" opacity="0.55">
      <line x1="200" y1="120" x2="256" y2="120"/><line x1="384" y1="120" x2="440" y2="120"/>
      <line x1="320" y1="36" x2="320" y2="66"/><line x1="320" y1="174" x2="320" y2="204"/>
    </g>
    <circle cx="320" cy="120" r="5" fill="#e0653a"/>
    <g stroke="#e0653a" stroke-width="1.5" opacity="0.7">
      <path d="M290 120 L305 120"/><path d="M335 120 L350 120"/>
    </g>
  </svg>`,

  /* 雪原：南极/荒原 */
  snow: `<svg viewBox="0 0 640 240" xmlns="http://www.w3.org/2000/svg" class="art-svg">
    <rect width="640" height="240" fill="#0e0d14"/>
    <path d="M0 170 L160 130 L280 158 L420 128 L560 165 L640 148 L640 240 L0 240 Z" fill="#181622"/>
    <path d="M0 170 L160 130 L280 158 L420 128 L560 165 L640 148" stroke="#3a3850" stroke-width="1" fill="none"/>
    <g fill="#2a2838" opacity="0.7">
      <circle cx="120" cy="60" r="1.5"/><circle cx="260" cy="90" r="1.2"/>
      <circle cx="420" cy="52" r="1.6"/><circle cx="540" cy="96" r="1.3"/>
    </g>
  </svg>`,

  /* 教室：课桌与窗 */
  class: `<svg viewBox="0 0 640 240" xmlns="http://www.w3.org/2000/svg" class="art-svg">
    <rect width="640" height="240" fill="#0d0b13"/>
    <rect x="400" y="30" width="200" height="120" fill="#121622" stroke="#2a2238" stroke-width="2"/>
    <line x1="500" y1="30" x2="500" y2="150" stroke="#2a2238" stroke-width="2"/>
    <line x1="400" y1="90" x2="600" y2="90" stroke="#2a2238" stroke-width="1.5"/>
    <g fill="#15111d" stroke="#241c30" stroke-width="1">
      <rect x="60" y="150" width="90" height="12"/>
      <rect x="70" y="162" width="8" height="46"/><rect x="132" y="162" width="8" height="46"/>
      <rect x="190" y="150" width="90" height="12"/>
      <rect x="200" y="162" width="8" height="46"/><rect x="262" y="162" width="8" height="46"/>
      <rect x="320" y="150" width="90" height="12"/>
      <rect x="330" y="162" width="8" height="46"/><rect x="392" y="162" width="8" height="46"/>
    </g>
  </svg>`,

  /* 月亮：夜与月 */
  moon: `<svg viewBox="0 0 640 240" xmlns="http://www.w3.org/2000/svg" class="art-svg">
    <rect width="640" height="240" fill="#08070c"/>
    <circle cx="430" cy="86" r="46" fill="#1c1a26" stroke="#3a3850" stroke-width="1"/>
    <circle cx="430" cy="86" r="46" fill="none" stroke="#e0653a" stroke-width="0.6" opacity="0.4"/>
    <line x1="0" y1="200" x2="640" y2="200" stroke="#1a1724" stroke-width="1"/>
    <path d="M0 200 L640 200 L640 240 L0 240 Z" fill="#0c0a11"/>
  </svg>`,

  /* 红海：红色水面 */
  red: `<svg viewBox="0 0 640 240" xmlns="http://www.w3.org/2000/svg" class="art-svg">
    <rect width="640" height="240" fill="#0b0a10"/>
    <path d="M0 150 Q160 130 320 150 T640 145 L640 240 L0 240 Z" fill="#241016"/>
    <path d="M0 150 Q160 130 320 150 T640 145" stroke="#e0653a" stroke-width="1.5" fill="none" opacity="0.7"/>
    <path d="M0 176 Q160 158 320 176 T640 170" stroke="#7a2a1a" stroke-width="1" fill="none" opacity="0.5"/>
  </svg>`,
};

export function artSvg(name) {
  return ART[name] || '';
}

export const ART_NAMES = Object.keys(ART);
