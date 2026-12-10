/* ============================================================
 * EVA 文字冒险 · 分集剧情（第 11-15 集）
 *
 * 每个 node 是一场戏：
 *   id / ep / title / place / who / text[] / choices[]
 *   选项 e = { sync, nerv, self } 三条倾向增量
 *
 * C3：所有选择只影响这三条线，不改变主线事件。
 * C4：不写角色外貌，只靠对话、动作、气氛。
 * ============================================================ */

export const NODES = {

  /* ================= 第 11 集 ================= */
  ep11_start: {
    ep: '第 11 集', title: '静止した闇の中で', place: '第三新东京市 · 教室（夜）', who: '铃原冬二 / 相田剑介', art: 'class',
    text: [
      '那天晚上，学校有补习。',
      '「停电？」「不可能吧。」「手机也没信号。」',
      '窗外的山，一点轮廓都没有了。',
    ],
    choices: [
      { t: '留在教室里，等老师来', to: 'black_corridor', e: { self: 1 } },
      { t: '摸到窗边，看外面还剩多少光', to: 'black_window', e: { nerv: 2 } },
      { t: '先摸到碇真嗣的位置', to: 'black_find_shinji', e: { sync: 2 } },
    ],
  },

  black_corridor: {
    ep: '第 11 集', title: '备用电', place: '第三新东京市 · 校舍走廊（夜）', who: '铃原冬二 / 班主任', art: 'hall',
    text: [
      '班主任举着手机，用屏幕那一点光照路。',
      '「停电的时候，学校有备用电。」他说，「备用电也没了，才叫停电。」',
      '「现在叫别的东西。」',
    ],
    choices: [
      { t: '「别的东西是什么？」', to: 'black_ground', e: { nerv: 2 } },
      { t: '跟着队伍往楼下走', to: 'black_shelter', e: { self: 1 } },
    ],
  },

  black_window: {
    ep: '第 11 集', title: '还剩一点光', place: '第三新东京市 · 教室窗边（夜）', who: '', art: 'class',
    text: [
      '你摸到窗边，把手贴在玻璃上。',
      '山那边有一小块地方亮着。很暗，但一直在。',
      '现在你看见了。',
    ],
    choices: [
      { t: '把那个亮着的位置记住', to: 'black_ground', e: { nerv: 3 } },
      { t: '离开窗边，去找人群', to: 'black_shelter', e: { self: 1 } },
    ],
  },

  black_find_shinji: {
    ep: '第 11 集', title: '空位置', place: '第三新东京市 · 教室（夜）', who: '铃原冬二', art: 'class',
    text: [
      '你摸回座位，一排一排往碇真嗣那边挪。',
      '「别找了。」冬二在黑暗里说。',
      '「灯灭之前。」他顿了一下，「灯灭之前，车就在门口等着了。」',
    ],
    choices: [
      { t: '「等着？他们知道会停电？」', to: 'black_ground', e: { nerv: 3 } },
      { t: '把便当收进抽屉，跟着走', to: 'black_shelter', e: { sync: 2 } },
    ],
  },

  black_ground: {
    ep: '第 11 集', title: '坡道上', place: '第三新东京市 · 校门外的坡道（夜）', who: '相田剑介', art: 'moon',
    text: [
      '「这个拍不下来，」他说，「太黑了。」',
      '「那边是 NERV，」剑介说，「我爸今晚没回来。」',
      '「不。今天是第一次连电话都打不通。」',
    ],
    choices: [
      { t: '「你带收音机了吗？」', to: 'black_voice', e: { nerv: 2 } },
      { t: '拍拍他，一起往避难所走', to: 'black_shelter', e: { sync: 2 } },
    ],
  },

  black_shelter: {
    ep: '第 11 集', title: '七十二小时', place: '第三新东京市 · 地下避难所', who: '铃原冬二 / 相田剑介', art: 'nerv',
    text: [
      '避难所在学校下面很深的地方。',
      '「这灯是应急的，」冬二说，「能用七十二小时。」',
      '「试试。」',
    ],
    choices: [
      { t: '凑过去听', to: 'black_voice', e: { nerv: 2 } },
      { t: '靠墙坐下，闭上眼睛', to: 'black_dawn', e: { self: 2 } },
    ],
  },

  black_voice: {
    ep: '第 11 集', title: '没有照明', place: '第三新东京市 · 地下避难所', who: '相田剑介', art: 'nerv',
    text: [
      '「……外部电源全部切断。」',
      '「没有照明。重复，没有照明。」',
      '声音断了。剑介没有再转。',
    ],
    choices: [
      { t: '「再找找，也许还有。」', to: 'black_dawn', e: { nerv: 3 } },
      { t: '「关掉吧。」', to: 'black_dawn', e: { self: 2 } },
    ],
  },

  black_dawn: {
    ep: '第 11 集', title: '天亮', place: '第三新东京市 · 学校操场', who: '铃原冬二 / 相田剑介',
    text: [
      '操场上有人在说话：「解决了。」',
      '「两个驾驶员，在没有灯的情况下，把它打掉了。」',
      '「……就这样？」',
    ],
    choices: [
      { t: '「哪两个？」', to: 'ep12_start', e: { nerv: 2 } },
      { t: '去找剑介，问他爸回来了没有', to: 'ep12_start', e: { sync: 2 } },
      { t: '什么也不问，回家睡觉', to: 'ep12_start', e: { self: 3 } },
    ],
  },

  /* ================= 第 12 集 ================= */
  ep12_start: {
    ep: '第 12 集', title: '奇跡の価値は', place: '第三新东京市 · 教室', who: '相田剑介', art: 'class',
    text: [
      '「它在掉东西，」剑介说。',
      '「全体学生，立即进入地下避难设施。」',
      '「重复。这不是演习。」',
    ],
    choices: [
      { t: '上最后一次天台，看清楚', to: 'sky_watch', e: { nerv: 3 } },
      { t: '跟着队伍下去', to: 'sky_evacuate', e: { self: 1 } },
      { t: '先去找冬二和他妹妹', to: 'sky_find_touji', e: { sync: 3 } },
    ],
  },

  sky_watch: {
    ep: '第 12 集', title: '它在量', place: '第三新东京市 · 天台', who: '', art: 'plain',
    text: [
      '你上去的时候风很大，天还是那种一丝云都没有的蓝。',
      '它每隔一段时间，往下面扔一个东西。',
      '它在量。',
    ],
    choices: [
      { t: '再看一会儿', to: 'sky_nerv_car', e: { nerv: 3 } },
      { t: '下楼，去避难所', to: 'sky_evacuate', e: { nerv: 1 } },
    ],
  },

  sky_find_touji: {
    ep: '第 12 集', title: '这一次不会了', place: '第三新东京市 · 校舍', who: '铃原冬二', art: 'hall',
    text: [
      '「她自己走不快。」他说。看见你，也没多解释。',
      '「上次那种时候，她就是在楼梯上被踩的。」',
      '他没回话，但抓得更紧了。',
    ],
    choices: [
      { t: '一起下到避难所', to: 'sky_evacuate', e: { sync: 3 } },
      { t: '让他们先走，你去看一眼外面', to: 'sky_nerv_car', e: { nerv: 2 } },
    ],
  },

  sky_evacuate: {
    ep: '第 12 集', title: '落点', place: '第三新东京市 · 地下避难所', who: '铃原冬二 / 相田剑介', art: 'nerv',
    text: [
      '这一次的避难所比上次满得多。',
      '「它在改，」冬二说，「它一直在改。」',
      '地板在震。不是一次，是连续的，很轻的震。',
    ],
    choices: [
      { t: '去后门看看外面的车', to: 'sky_nerv_car', e: { nerv: 3 } },
      { t: '留在原地，等', to: 'sky_hours', e: { self: 2 } },
    ],
  },

  sky_nerv_car: {
    ep: '第 12 集', title: '三辆车', place: '第三新东京市 · 学校后门', who: '',
    text: [
      '后门那边有一条路，直接通到山里。',
      '不是那种黑色的车。是很大、很长的车，用履带走。',
      '车队往山上开。山上那点亮着的地方，今晚特别亮。',
    ],
    choices: [
      { t: '找个能看见山的位置待着', to: 'sky_catch', e: { nerv: 3 } },
      { t: '回避难所去', to: 'sky_hours', e: { nerv: 2 } },
    ],
  },

  sky_hours: {
    ep: '第 12 集', title: '不要抬头', place: '第三新东京市 · 地下避难所', who: '相田剑介', art: 'nerv',
    text: [
      '一个小时。两个小时。',
      '避难所里没人说话，只有上面偶尔传来的闷响。',
      '「所有人员，保持位置。」',
      '这句话说了两遍，然后连广播也停了。',
    ],
    choices: [
      { t: '抬起头', to: 'sky_catch', e: { nerv: 3 } },
      { t: '低下头，捂住耳朵', to: 'sky_catch', e: { self: 2 } },
    ],
  },

  sky_catch: {
    ep: '第 12 集', title: '十秒', place: '第三新东京市 · 地下避难所', who: '', art: 'nerv',
    text: [
      '光从天花板和墙的接缝里透进来，白得让整个房间没有影子。',
      '不是爆炸的声音。是很长、很低的一声，像有东西被按在了地上。',
      '「目标，停止活动。」',
    ],
    choices: [
      { t: '「怎么停的？」', to: 'sky_after', e: { nerv: 2 } },
      { t: '什么也不问，先坐下', to: 'sky_after', e: { self: 2 } },
    ],
  },

  sky_after: {
    ep: '第 12 集', title: '有点烫', place: '第三新东京市 · 教室（第二天）', who: '碇真嗣', art: 'class',
    text: [
      '「你的手怎么了？」',
      '「嗯。」他把手往袖子里收了收，「接住的时候，有点烫。」',
      '这是他说过的、最像普通同学的一句话。',
    ],
    choices: [
      { t: '把本子推过去：「抄吧。」', to: 'ep13_start', e: { sync: 3 } },
      { t: '「你们三个人接的？」', to: 'ep13_start', e: { nerv: 2 } },
    ],
  },

  /* ================= 第 13 集 ================= */
  ep13_start: {
    ep: '第 13 集', title: '使徒、侵入', place: '第三新东京市 · 教室', who: '相田剑介', art: 'class',
    text: [
      '通知上写的是「设施检修」。',
      '「嗯。今天早上我妈让我送衣服过去。」他停了一下，「我一个人不太想去。」',
      '但他一直没有走。',
    ],
    choices: [
      { t: '「我陪你去。」', to: 'net_go', e: { sync: 3 } },
      { t: '「那边现在能让家属进吗？」', to: 'net_ask', e: { nerv: 2 } },
      { t: '「我今天有事。」', to: 'net_stay', e: { self: 3 } },
    ],
  },

  net_ask: {
    ep: '第 13 集', title: '别来', place: '第三新东京市 · 教室', who: '相田剑介', art: 'class',
    text: [
      '「不知道，」剑介说，「以前可以，去前厅登记就行。」',
      '「以前我爸还会带我去食堂。」',
      '「因为他说的是『别来』，不是『别担心』。」',
    ],
    choices: [
      { t: '「走吧，我陪你去。」', to: 'net_go', e: { sync: 3 } },
      { t: '「我陪你去。」（其实你想看看里面）', to: 'net_go', e: { nerv: 2 } },
    ],
  },

  net_stay: {
    ep: '第 13 集', title: '电话', place: '第三新东京市 · 你家', who: '相田剑介',
    text: [
      '「没进去。前厅封了，只能把衣服放在柜台上。」',
      '「没有。但是有人出来拿衣服。是个女的，走得特别快。」',
      '「明天我还去。」',
    ],
    choices: [
      { t: '「那明天我陪你。」', to: 'net_go', e: { sync: 2 } },
      { t: '「明天我还陪你。」（你想再看一眼那道门）', to: 'net_go', e: { nerv: 2 } },
    ],
  },

  net_go: {
    ep: '第 13 集', title: '三道卡口', place: '第三新东京市 · 通往 NERV 的车', who: '相田剑介', art: 'nerv',
    text: [
      '车是往山里开的。',
      '「这个是我爸的备用卡，」他说，「他说过，万一。」',
      '这让你想起那天晚上的黑。',
    ],
    choices: [
      { t: '「你爸是什么时候开始不回家的？」', to: 'net_lobby', e: { sync: 2 } },
      { t: '什么也不说，看着窗外', to: 'net_lobby', e: { self: 1 } },
    ],
  },

  net_lobby: {
    ep: '第 13 集', title: '前厅', place: '第三新东京市 · NERV 前厅', who: '相田剑介', art: 'nerv',
    text: [
      '「今天不能进。」他说。',
      '「我把衣服放这儿就行。」剑介说。',
      '她没有看你们，只在经过的时候说了一句：「东西放下，人别进来。」',
    ],
    choices: [
      { t: '看她往哪边走', to: 'net_fragment', e: { nerv: 3 } },
      { t: '把衣服放在柜台上，等在原地', to: 'net_wait', e: { self: 2 } },
    ],
  },

  net_fragment: {
    ep: '第 13 集', title: '门没关严', place: '第三新东京市 · NERV 走廊', who: '相田剑介', art: 'hall',
    text: [
      '有人叫了一个名字：「赤木博士。」',
      '「MAGI 的隔离还剩多少时间？」',
      '「我知道不够。」',
    ],
    choices: [
      { t: '再听一会儿', to: 'net_wait', e: { nerv: 3 } },
      { t: '退回等候区', to: 'net_wait', e: { self: 1 } },
    ],
  },

  net_wait: {
    ep: '第 13 集', title: '没有人跑', place: '第三新东京市 · NERV 家属等候区', who: '相田剑介', art: 'nerv',
    text: [
      '等候区有六把椅子，一台自动贩卖机，一盏一直没灭的灯。',
      '剑介把书包抱着，睡着了，头一点一点。',
      '你盯着它看了很久，忽然觉得很累。',
    ],
    choices: [
      { t: '叫醒剑介，一起去问前台', to: 'net_father', e: { sync: 2 } },
      { t: '让他睡，你自己过去', to: 'net_father', e: { nerv: 2 } },
    ],
  },

  net_father: {
    ep: '第 13 集', title: '结束了', place: '第三新东京市 · NERV 前厅', who: '相田剑介 / 剑介的父亲', art: 'nerv',
    text: [
      '剑介的父亲是凌晨出来的。',
      '「爸爸。」剑介站起来。',
      '「结束了。」他说，「回去睡吧。」',
    ],
    choices: [
      { t: '跟他们一起走', to: 'ep13_end', e: { sync: 2 } },
      { t: '回头看一眼那道关上的门', to: 'ep13_end', e: { nerv: 3 } },
    ],
  },

  ep13_end: {
    ep: '第 13 集', title: '退不出来', place: '第三新东京市 · 回程的车', who: '相田剑介',
    text: [
      '「那个东西钻进了他们的机器里。」',
      '「三台。他说那三台会互相商量，像三个人一样。」',
      '「后来赤木博士说，让它再往里走一点。走进去，就退不出来了。」',
    ],
    choices: [
      { t: '「赤木博士是谁？」', to: 'ep14_start', e: { nerv: 3 } },
      { t: '不再问，看着窗外', to: 'ep14_start', e: { self: 2 } },
    ],
  },

  /* ================= 第 14 集 ================= */
  ep14_start: {
    ep: '第 14 集', title: 'ゼーレ、魂の座', place: '第三新东京市 · 你的房间（夜）', who: '', art: 'moon',
    text: [
      '那天晚上你没有睡。',
      '一张地图，上面画了很多圈。',
      '它们不是一个故事。是一堆碎片。',
    ],
    choices: [
      { t: '先看录像', to: 'mem_first', e: { nerv: 3 } },
      { t: '先翻笔记，看自己写过的字', to: 'mem_people', e: { sync: 3 } },
      { t: '先什么都不看，靠在椅子上想', to: 'mem_place', e: { self: 3 } },
    ],
  },

  mem_first: {
    ep: '第 14 集', title: '没有影子', place: '第三新东京市 · 你的房间（夜）', who: '', art: 'moon',
    text: [
      '录像一开始是抖的，画面里只有半边天。',
      '「我怕得要死。」画面外的声音说。',
      '你把这段倒回去，听了三遍。',
      '第三天你又听了一遍。',
    ],
    choices: [
      { t: '继续看下去', to: 'mem_news', e: { nerv: 2 } },
      { t: '关掉', to: 'mem_news', e: { self: 2 } },
    ],
  },

  mem_people: {
    ep: '第 14 集', title: '记下来的都是别人', place: '第三新东京市 · 你的房间（夜）', who: '', art: 'moon',
    text: [
      '「天台。他说这里没有云。」',
      '「车站。她说她可能不会活很久。」',
      '写完看了看，又划掉了。',
    ],
    choices: [
      { t: '把那一页撕下来', to: 'mem_news', e: { self: 3 } },
      { t: '合上笔记', to: 'mem_news', e: { sync: 2 } },
    ],
  },

  mem_place: {
    ep: '第 14 集', title: '自己判断', place: '第三新东京市 · 你的房间（夜）', who: '', art: 'moon',
    text: [
      '是那天晚上收音机里的那句话。',
      '「没有照明。重复，没有照明。」',
      '这件事，比他们打掉了那个东西更让你睡不着。',
    ],
    choices: [
      { t: '睁开眼睛，把灯关掉', to: 'mem_news', e: { self: 3 } },
      { t: '把灯开着', to: 'mem_news', e: { nerv: 2 } },
    ],
  },

  mem_news: {
    ep: '第 14 集', title: '只拍到他们的手', place: '第三新东京市 · 你的房间（夜）', who: '', art: 'moon',
    text: [
      '电视开着，声音很小。',
      '「人类补完委员会」。',
      '写完发现，你没有地方可以去问它是什么意思。',
    ],
    choices: [
      { t: '把电视关掉', to: 'mem_quiet', e: { self: 2 } },
      { t: '记下来，明天问剑介', to: 'mem_quiet', e: { nerv: 3 } },
    ],
  },

  mem_quiet: {
    ep: '第 14 集', title: '没有人要求你保密', place: '第三新东京市 · 你的房间（夜）', who: '', art: 'moon',
    text: [
      '你把东西全部收进抽屉。',
      '收完又打开，把录像带拿出来，塞到更里面的地方。',
      '是你自己没说。',
    ],
    choices: [
      { t: '就这样睡着', to: 'ep14_end', e: { self: 3 } },
      { t: '想着这件事睡着', to: 'ep14_end', e: { nerv: 2 } },
    ],
  },

  ep14_end: {
    ep: '第 14 集', title: '谁不睡觉', place: '第三新东京市 · 教室（第二天）', who: '铃原冬二 / 相田剑介 / 碇真嗣 / 绫波丽', art: 'class',
    text: [
      '第二天你起晚了，跑着去学校。',
      '冬二在讲昨天电视里的比赛。',
      '这个发现让你有点高兴，也有点不舒服。',
    ],
    choices: [
      { t: '开始留意更多', to: 'ep15_start', e: { nerv: 3 } },
      { t: '把注意力放回课本', to: 'ep15_start', e: { self: 2 } },
    ],
  },

  /* ================= 第 15 集 ================= */
  ep15_start: {
    ep: '第 15 集', title: '嘘と沈黙', place: '第三新东京市 · 郊外的墓地', who: '',
    text: [
      '那天是扫墓的日子。',
      '墓地在山上，风比城里大。',
      '另一个你不用看清也知道是谁——他们站的方式一样，都把手背在后面，都不看对方。',
    ],
    choices: [
      { t: '多看一会儿', to: 'grave_see', e: { nerv: 3 } },
      { t: '先做自己的事，不打扰', to: 'grave_wait', e: { self: 2 } },
      { t: '假装没看见，但一直留意着', to: 'grave_see', e: { sync: 1 } },
    ],
  },

  grave_see: {
    ep: '第 15 集', title: '三步', place: '第三新东京市 · 郊外的墓地', who: '碇真嗣 / 碇源堂',
    text: [
      '碇真嗣穿着校服，站得很直。',
      '他看的不是碑，是山下的城市。',
      '从这个位置，你看不见他们的脸了，只看得见那三步的距离。',
    ],
    choices: [
      { t: '继续看', to: 'grave_distance', e: { nerv: 3 } },
      { t: '走开', to: 'grave_distance', e: { self: 2 } },
    ],
  },

  grave_wait: {
    ep: '第 15 集', title: '水很凉', place: '第三新东京市 · 郊外的墓地', who: '',
    text: [
      '你低头继续擦碑。',
      '你听见那边有声音，很轻，听不清。',
      '还是隔着那三步。',
    ],
    choices: [
      { t: '慢慢走近一点', to: 'grave_distance', e: { nerv: 2 } },
      { t: '站在原地，等他们先走', to: 'grave_distance', e: { self: 3 } },
    ],
  },

  grave_distance: {
    ep: '第 15 集', title: '三句话', place: '第三新东京市 · 郊外的墓地', who: '碇真嗣 / 碇源堂',
    text: [
      '你听见碇真嗣说了一句话。',
      '「我最近……还行。」',
      '「走吧。」',
    ],
    choices: [
      { t: '看他们怎么走', to: 'grave_after', e: { nerv: 3 } },
      { t: '等碇一个人留下', to: 'grave_after', e: { sync: 2 } },
    ],
  },

  grave_after: {
    ep: '第 15 集', title: '车站', place: '第三新东京市 · 回程的车站', who: '碇真嗣', art: 'city',
    text: [
      '「你也来这边？」',
      '「刚才那个，是我父亲。」',
      '「嗯。」',
    ],
    choices: [
      { t: '「你们不一起走吗？」', to: 'grave_answer', e: { sync: 2 } },
      { t: '「那块碑是谁的？」', to: 'grave_answer', e: { nerv: 3 } },
    ],
  },

  grave_answer: {
    ep: '第 15 集', title: '没见过她', place: '第三新东京市 · 车站', who: '碇真嗣', art: 'city',
    text: [
      '「我母亲的。」他说。',
      '「不用，」他说，「我没见过她。」',
      '车来了。',
    ],
    choices: [
      { t: '跟他一起上车', to: 'ritsu_hear', e: { sync: 3 } },
      { t: '让他先走，你想一个人待会儿', to: 'ritsu_hear', e: { self: 2 } },
    ],
  },

  ritsu_hear: {
    ep: '第 15 集', title: '很早就放心', place: '第三新东京市 · 车站旁的便利店', who: '', art: 'city',
    text: [
      '走廊上门没关严，你听见里面有人在说话。',
      '「赤木博士今天又没走。」',
      '「听说她母亲当年也是这样。」',
      '「司令对她很放心。从很早以前就放心。」',
    ],
    choices: [
      { t: '把水放回去，走开', to: 'rei_lift', e: { self: 2 } },
      { t: '记住「司令」这个词', to: 'rei_lift', e: { nerv: 3 } },
    ],
  },

  rei_lift: {
    ep: '第 15 集', title: '羁绊', place: '第三新东京市 · 医院大堂', who: '绫波丽 / 碇真嗣',
    text: [
      '「你们说什么了？」',
      '「我问她，为什么驾驶。」',
      '「她说，因为有羁绊。」他停了一下，「我不太懂，但她说的时候不像在撒谎。」',
    ],
    choices: [
      { t: '「你信吗？」', to: 'ep15_end', e: { sync: 3 } },
      { t: '什么也不问，陪他走出医院', to: 'ep15_end', e: { self: 2 } },
    ],
  },

  ep15_end: {
    ep: '第 15 集', title: '你为什么要记住这些', place: '第三新东京市 · 回家的路', who: '',
    text: [
      '回家的路上，天已经黑了。',
      '还有一个人，说自己是因为「羁绊」才坐进那个东西里面的。',
      '你在想，如果有一天有人问你，你为什么要记住这些。',
    ],
    choices: [
      { t: '「因为我在场。」', to: 'ep16_start', e: { self: 3 } },
      { t: '「因为总得有人记住。」', to: 'ep16_start', e: { nerv: 2 } },
      { t: '「不知道。」', to: 'ep16_start', e: { sync: 2 } },
    ],
  },

};
