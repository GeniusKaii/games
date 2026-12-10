( () => {
  'use strict';
  const $ = s => document.querySelector(s);
  const ui={board:$('#board'),tray:$('#tray'),welcome:$('#welcome'),result:$('#result'),start:$('#startBtn'),next:$('#nextBtn'),retry:$('#retryBtn'),home:$('#homeBtn'),sound:$('#soundBtn'),progress:$('#progressBar'),left:$('#leftText'),level:$('#levelText'),toast:$('#toast'),undo:$('#undoBtn'),shuffle:$('#shuffleBtn'),remove:$('#removeBtn'),undoCount:$('#undoCount'),shuffleCount:$('#shuffleCount'),removeCount:$('#removeCount'),resultIcon:$('#resultIcon'),resultLabel:$('#resultLabel'),resultTitle:$('#resultTitle'),resultDesc:$('#resultDesc')};

  const icons=['🌷','🍓','🧁','🍋','🌼','🍄','🍒','🦋','🍀','🐝','🍑','🌻',
               '🍇','🥝','🍬','🌵','🐞','🪻','🍩','🎀','🍉','🐳','🪷','🍭'];

  /* ------------------------------------------------------------
   * 关卡难度
   *   槽位统一 9 格：3 格用于三消，6 个备用位
   *   难度靠「图案种类」和「牌堆密度」给
   *   L2 = 原第 4 关的密度，之后逐关加塔
   * ---------------------------------------------------------- */
  const LEVELS = [
    /* 51 张：只有底牌 + 一层浮牌，用来熟悉规则 */
    { kinds: 8,  tray: 9, wing1:false, wing2:false, towerA:false, towerB:false, towerC:false, towerD:false, towerE:false,
      tools: { undo:3, shuffle:2, remove:1 } },
    /* 72 张：原第 4 关的密度，约 13% 通过 */
    { kinds: 20, tray: 9, wing1:true,  wing2:true,  towerA:true,  towerB:true,  towerC:true,  towerD:false, towerE:false,
      tools: { undo:2, shuffle:2, remove:1 } },
    /* 78 张：再叠一层塔 */
    { kinds: 20, tray: 9, wing1:true,  wing2:true,  towerA:true,  towerB:true,  towerC:true,  towerD:true,  towerE:false,
      tools: { undo:1, shuffle:2, remove:1 } },
    /* 84 张：顶部再压七张 */
    { kinds: 21, tray: 9, wing1:true,  wing2:true,  towerA:true,  towerB:true,  towerC:true,  towerD:true,  towerE:true,
      tools: { undo:1, shuffle:1, remove:1 } },
  ];

  let tiles=[],tray=[],history=[],level=1,total=0,locked=false,audio=null,muted=false,tools={undo:3,shuffle:2,remove:1};
  let cfg = LEVELS[0];

  const shuffle=a=>{for(let i=a.length-1;i;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
  function tone(freq=500,duration=.08){if(muted)return;try{audio=audio||new(window.AudioContext||window.webkitAudioContext)();audio.resume();const o=audio.createOscillator(),g=audio.createGain();o.connect(g);g.connect(audio.destination);o.type='sine';o.frequency.setValueAtTime(freq,audio.currentTime);o.frequency.exponentialRampToValueAtTime(freq*1.35,audio.currentTime+duration);g.gain.setValueAtTime(.07,audio.currentTime);g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+duration);o.start();o.stop(audio.currentTime+duration)}catch{}}

  /* 底牌：6x6 满铺 */
  function slotsForLevel(){
    const slots=[];
    for(let r=0;r<6;r++)for(let c=0;c<6;c++)slots.push({x:c,y:r,z:0});

    /* 第一层浮牌：3 行 4 列，压在底牌缝上，卡住下面 4 张 */
    for(let r=0;r<3;r++)for(let c=0;c<4;c++)slots.push({x:c+1,y:r+1.35,z:1});

    /* 第二层：3 张 */
    [{x:1.5,y:2.1},{x:2.5,y:2.1},{x:3.5,y:2.1}].forEach(p=>slots.push({...p,z:2}));

    /* 上下两排浮牌（L2 起） */
    if(cfg.wing1){for(let i=0;i<3;i++)slots.push({x:1.5+i,y:3.25,z:1})}
    if(cfg.wing2){for(let i=0;i<3;i++)slots.push({x:1.5+i,y:.35,z:1})}

    /* 塔 A/B：两侧 4 层高塔（L2 起） */
    if(cfg.towerA){
      [{x:0.9,y:1.2},{x:4.1,y:1.2}].forEach(base=>{
        slots.push({x:base.x,y:base.y,z:1});
        slots.push({x:base.x,y:base.y,z:2});
        slots.push({x:base.x,y:base.y,z:3});
        slots.push({x:base.x,y:base.y,z:4});
      });
    }
    /* 孤立压牌两张（L2 起） */
    if(cfg.towerB){
      slots.push({x:2.5,y:4.6,z:1});
      slots.push({x:2.5,y:0.4,z:1});
    }
    /* 中央三层塔（L2 起） */
    if(cfg.towerC){
      slots.push({x:2.5,y:4.6,z:2});
      slots.push({x:2.5,y:4.6,z:3});
      slots.push({x:2.5,y:4.6,z:0});
    }
    /* L3 起再叠一层 */
    if(cfg.towerD){
      [{x:0.9,y:1.2},{x:4.1,y:1.2}].forEach(base=>{
        slots.push({x:base.x,y:base.y,z:5});
      });
      /* 再补 4 张，拉开和 L2 的差距 */
      [{x:1.0,y:3.6},{x:4.0,y:3.6}].forEach(b=>{
        slots.push({x:b.x,y:b.y,z:1});
        slots.push({x:b.x,y:b.y,z:2});
      });
    }
    /* L4 起顶部再压七张 */
    if(cfg.towerE){
      [{x:2.5,y:0.4},{x:2.5,y:4.6},{x:2.5,y:2.1}].forEach(p=>{
        slots.push({x:p.x,y:p.y,z:6});
        slots.push({x:p.x,y:p.y,z:7});
      });
      slots.push({x:1.0,y:3.6,z:3});
    }

    /* 保证总数是 3 的倍数 */
    const rem = slots.length % 3;
    if(rem !== 0){
      const extras = [
        {x:0.4,y:0.4,z:0},{x:4.6,y:0.4,z:0},{x:0.4,y:4.6,z:0},
      ];
      for(let i=0;i<3-rem && i<extras.length;i++) slots.push(extras[i]);
    }

    return slots;
  }

  function build(){
    cfg = LEVELS[Math.min(level,LEVELS.length)-1];
    locked=false;tray=[];history=[];tools={...cfg.tools};

    const slots=slotsForLevel();

    /* 保证总数是 3 的倍数：不足就补边角空位，多了就裁掉 */
    const rem = slots.length % 3;
    if(rem !== 0){
      const need = 3 - rem;
      const extras = [
        {x:0.4,y:0.4,z:0},{x:4.6,y:0.4,z:0},{x:0.4,y:4.6,z:0},{x:4.6,y:4.6,z:0},
        {x:2.5,y:0.3,z:0},{x:2.5,y:4.7,z:0},
      ];
      for(let i=0;i<need && i<extras.length;i++) slots.push(extras[i]);
    }

    const kinds=Math.min(cfg.kinds,icons.length);
    const types=icons.slice(0,kinds);

    const values=[];
    const triples=Math.floor(slots.length/3);
    for(let i=0;i<triples;i++){
      const icon=types[i%types.length];
      values.push(icon,icon,icon);
    }
    shuffle(values);

    tiles=slots.map((s,i)=>({
      ...s,
      id:`${Date.now()}-${i}`,
      icon:values[i],
      removed:false,
    }));
    total=tiles.length;

    ui.level.textContent=`第 ${level} 关`;
    applyLevelChrome();
    render();updateTools();
  }

  /* 按关卡调整收集槽容量等界面 */
  function applyLevelChrome(){
    ui.tray.style.gridTemplateColumns=`repeat(${cfg.tray},1fr)`;
    ui.tray.dataset.cap=String(cfg.tray);
  }

  function metrics(){const mobile=innerWidth<=600,tw=mobile?48:58,th=mobile?55:66;const bw=ui.board.clientWidth,bh=ui.board.clientHeight;const gx=Math.min(tw*.86,(bw-tw)/5),gy=Math.min(th*.70,(bh-th)/5.35);return{tw,th,gx,gy,ox:(bw-(gx*5+tw))/2,oy:Math.max(8,(bh-(gy*5.35+th))/2)}}
  function isFree(tile){return !tiles.some(t=>!t.removed&&t.z>tile.z&&Math.abs(t.x-tile.x)<.82&&Math.abs(t.y-tile.y)<.82)}

  function render(){
    const m=metrics();ui.board.innerHTML='';
    tiles.filter(t=>!t.removed).sort((a,b)=>a.z-b.z).forEach(t=>{
      const b=document.createElement('button');
      const free=isFree(t);
      b.className=`tile ${free?'free':'blocked'}`;
      b.textContent=t.icon;
      b.style.left=`${m.ox+t.x*m.gx}px`;
      b.style.top=`${m.oy+t.y*m.gy-t.z*3}px`;
      b.style.zIndex=String(2+t.z);
      b.dataset.id=t.id;b.disabled=!free;
      b.addEventListener('click',()=>pick(t));
      ui.board.appendChild(b);
    });
    renderTray();
    const left=tiles.filter(t=>!t.removed).length;
    ui.left.textContent=`剩余 ${left}`;
    ui.progress.style.width=`${(total-left)/total*100}%`;
  }

  function renderTray(pop=false){
    ui.tray.innerHTML='';
    for(let i=0;i<cfg.tray;i++){
      const s=document.createElement('div');
      s.className='tray-slot'+(pop&&i===tray.length-1?' pop':'');
      s.textContent=tray[i]?.icon||'';
      ui.tray.appendChild(s);
    }
  }

  function pick(tile){
    if(locked||tile.removed||!isFree(tile))return;
    tone(520);

    history.push(tile.id);tile.removed=true;
    const sameEnd=tray.map(t=>t.icon).lastIndexOf(tile.icon);
    tray.splice(sameEnd<0?tray.length:sameEnd+1,0,tile);
    render();renderTray(true);
    const same=tray.filter(t=>t.icon===tile.icon);
    if(same.length===3){
      locked=true;
      setTimeout(()=>{
        tone(880,.16);
        tray=tray.filter(t=>t.icon!==tile.icon);
        renderTray();locked=false;checkEnd();
      },230);
    } else checkEnd();
  }

  function checkEnd(){
    if(!tiles.some(t=>!t.removed)&&tray.length===0)return finish(true);
    if(tray.length>=cfg.tray)return finish(false);
    const free=tiles.filter(t=>!t.removed&&isFree(t));
    const possible=free.some(t=>tray.some(q=>q.icon===t.icon));
    if(!possible&&tray.length>cfg.tray-3)hint();
  }

  function finish(win){
    locked=true;
    setTimeout(()=>{
      ui.resultIcon.textContent=win?'🎉':'🥺';
      ui.resultLabel.textContent=win?'GARDEN CLEARED':'TRAY IS FULL';
      ui.resultTitle.textContent=win?(level>=2?'你居然过了':'花园清空啦！'):'差一点点';
      ui.resultDesc.textContent=win
        ? (level>=2?'这关不是给普通人准备的':'眼力和运气都很棒')
        : (level>=2?'槽满了。这关确实难。':'收集槽满了，再试一次吧');
      ui.next.style.display=win?'inline-block':'none';
      ui.result.classList.add('show');
      tone(win?1040:180,.3);
    },300);
  }

  function toast(msg){ui.toast.textContent=msg;ui.toast.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>ui.toast.classList.remove('show'),1400)}
  function updateTools(){ui.undoCount.textContent=tools.undo;ui.shuffleCount.textContent=tools.shuffle;ui.removeCount.textContent=tools.remove;ui.undo.disabled=!tools.undo;ui.shuffle.disabled=!tools.shuffle;ui.remove.disabled=!tools.remove}
  function hint(){const free=tiles.filter(t=>!t.removed&&isFree(t));const target=free.find(t=>tray.some(q=>q.icon===t.icon))||free[0];if(target)setTimeout(()=>ui.board.querySelector(`[data-id="${target.id}"]`)?.classList.add('hint'),100)}

  ui.undo.addEventListener('click',()=>{if(!tools.undo||!history.length)return toast('还没有可以撤回的牌');const id=history.pop(),index=tray.findIndex(t=>t.id===id);if(index<0)return toast('已消除的牌不能撤回');tray.splice(index,1);tiles.find(t=>t.id===id).removed=false;tools.undo--;tone(350);render();updateTools()});
  ui.shuffle.addEventListener('click',()=>{if(!tools.shuffle)return;const active=tiles.filter(t=>!t.removed),vals=shuffle(active.map(t=>t.icon));active.forEach((t,i)=>t.icon=vals[i]);tools.shuffle--;tone(650,.14);render();updateTools();toast('花园重新排列啦')});
  ui.remove.addEventListener('click',()=>{if(!tools.remove||!tray.length)return toast('收集槽还是空的');const moved=tray.splice(0,Math.min(3,tray.length));moved.forEach(t=>{t.x=Math.random()*5;t.y=5.2;t.z=-1;t.removed=false});tools.remove--;tone(720,.15);render();updateTools();toast(`移出了 ${moved.length} 张牌`)});

  ui.start.addEventListener('click',()=>{tone(660,.15);ui.welcome.classList.remove('show');build()});
  ui.retry.addEventListener('click',()=>{ui.result.classList.remove('show');build()});
  ui.next.addEventListener('click',()=>{level++;ui.result.classList.remove('show');build()});
  ui.home.addEventListener('click',()=>location.href='../index.html');
  ui.sound.addEventListener('click',()=>{muted=!muted;ui.sound.textContent=muted?'♩':'♪';if(!muted)tone(700)});
  addEventListener('resize',()=>render());
  build();
})();
