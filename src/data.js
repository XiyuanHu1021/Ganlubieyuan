// 所有内容数据集中在这里，改文案、加空间、加课程只需要改这个文件。
const img = (n) => `${import.meta.env.BASE_URL}img/${n}`

export const spaces = [
  {
    id: 'xuanfochang',
    access: '预约', // 公开：随时可进；预约：仅预约访问
    name: '选佛场',
    intro: '取「选心成佛」之意，屋宇开阔沉静，木构与光影自然过渡，引导来访者放下日常喧嚣。',
    img: img('chanxiu.jpg'),
    pos: { x: 120, y: 120 },
  },
  {
    id: 'langqiao',
    access: '公开', // 公开：随时可进；预约：仅预约访问
    name: '廊桥',
    intro: '连接前后院的长廊，临水而建，是饮茶、观景、静坐的过渡空间。',
    img: img('chacha.jpg'),
    pos: { x: 250, y: 190 },
  },
  {
    id: 'sijianfang',
    access: '预约', // 公开：随时可进；预约：仅预约访问
    name: '四间房',
    intro: '四间并列的小屋，温暖安静，适合小规模的生活练习。',
    img: img('kafei.jpg'),
    pos: { x: 90, y: 270 },
  },
  {
    id: 'chaojingshi',
    access: '预约', // 公开：随时可进；预约：仅预约访问
    name: '抄经室',
    intro: '临窗的书写空间，一笔一画之间回到当下。',
    img: img('shuxie.jpg'),
    pos: { x: 270, y: 320 },
  },
  {
    id: 'beilou',
    access: '公开', // 公开：随时可进；预约：仅预约访问
    name: '北楼平台',
    intro: '开放的阅读平台，自助入场，不占个人预约额度。',
    img: img('hero.jpg'),
    pos: { x: 180, y: 40 },
  },
  {
    id: 'qianyuan',
    access: '公开', // 公开：随时可进；预约：仅预约访问
    name: '前院',
    intro: '铺满细砂的开阔庭院，清晨有光，适合舒展身体、缓慢行动。',
    img: img('hero.jpg'),
    pos: { x: 110, y: 350 },
  },
  {
    id: 'huashi',
    access: '预约', // 公开：随时可进；预约：仅预约访问
    name: '花室',
    intro: '朝北的小室，光线柔和稳定，四季的花材在这里被安静地看见。',
    img: img('shuxie.jpg'),
    pos: { x: 295, y: 100 },
  },
  {
    id: 'zhaitang',
    access: '预约', // 公开：随时可进；预约：仅预约访问
    name: '斋堂',
    intro: '长桌与木凳，清晨一同用斋，食不言，细嚼慢咽。',
    img: img('kafei.jpg'),
    pos: { x: 55, y: 195 },
  },
]

export const courses = [
  {
    id: 'chanxiu',
    name: '正念禅修',
    space: 'xuanfochang',
    mode: '场次制',
    img: img('chanxiu.jpg'),
    hero: img('detail.jpg'),
    rule: '仅限本人实名预约；开场前 2 小时可自助取消；未到场将记录爽约一次（一期不限约）。',
    now: '由现场主事与义工引导 60 分钟静坐与行禅，请提前 10 分钟到场，保持手机静音。',
    audio: '静心音频引导 · 02:18',
    sessions: [
      { time: '09:30–10:30', left: '余 6 / 20 位' },
      { time: '11:00–12:00', left: '余 12 / 20 位' },
      { time: '14:00–15:00', left: '已满 · 候补 2 人', full: true },
      { time: '15:30–16:30', left: '余 9 / 20 位' },
    ],
  },
  {
    id: 'chacha',
    name: '安心禅茶',
    space: 'langqiao',
    mode: '场次制',
    img: img('chacha.jpg'),
    hero: img('chacha.jpg'),
    rule: '仅限本人实名预约；开场前 2 小时可自助取消。',
    now: '在廊桥临水处，由茶人引导一席禅茶，约 45 分钟。',
    audio: '茶席引导 · 01:40',
    sessions: [
      { time: '14:00–15:00', left: '已满 · 候补 2 人', full: true },
      { time: '16:00–17:00', left: '余 4 / 12 位' },
    ],
  },
  {
    id: 'kafei',
    name: '正念咖啡',
    space: 'sijianfang',
    mode: '场次制',
    img: img('kafei.jpg'),
    hero: img('kafei.jpg'),
    rule: '仅限本人实名预约；开场前 2 小时可自助取消。',
    now: '慢慢手冲一杯咖啡，觉察香气、温度与呼吸。',
    audio: '手冲引导 · 02:05',
    sessions: [
      { time: '14:00–15:00', left: '已满 · 候补 2 人', full: true },
      { time: '16:00–17:00', left: '余 3 / 3 位' },
    ],
  },
  {
    id: 'shuxie',
    name: '正念书写',
    space: 'chaojingshi',
    mode: '场次制',
    img: img('shuxie.jpg'),
    hero: img('shuxie.jpg'),
    rule: '仅限本人实名预约；纸笔由现场提供。',
    now: '抄写一段短文，约 50 分钟，结束后可带走作品。',
    audio: '书写引导 · 01:55',
    sessions: [
      { time: '10:00–11:00', left: '余 8 / 10 位' },
      { time: '15:00–16:00', left: '余 5 / 10 位' },
    ],
  },
  {
    id: 'dushu',
    name: '静心读书',
    space: 'beilou',
    mode: '自助限流',
    img: img('hero.jpg'),
    hero: img('hero.jpg'),
    rule: '自助限流，不占个人额度。现场扫码打卡即可入场。',
    now: '开放时间 09:00–17:00，请保持安静。',
    audio: '读书引导 · 01:20',
    sessions: [],
  },
  {
    id: 'taijiqiu',
    name: '正念太极球',
    space: 'qianyuan',
    mode: '场次制',
    img: img('hero.jpg'),
    hero: img('hero.jpg'),
    rule: '仅限本人实名预约；请穿宽松衣物与平底鞋。',
    now: '在前院以太极球练习缓慢、连贯的动作，约 45 分钟，零基础可参加。',
    audio: '太极球引导 · 02:30',
    sessions: [
      { time: '07:00–07:45', left: '余 10 / 16 位' },
      { time: '17:00–17:45', left: '余 6 / 16 位' },
    ],
  },
  {
    id: 'chahua',
    name: '正念插花',
    space: 'huashi',
    mode: '场次制',
    img: img('shuxie.jpg'),
    hero: img('shuxie.jpg'),
    rule: '仅限本人实名预约；花材由现场提供，作品可带走。',
    now: '观察一枝花的姿态，只用少量花材完成一件作品，约 60 分钟。',
    audio: '插花引导 · 01:50',
    sessions: [
      { time: '10:00–11:00', left: '余 4 / 8 位' },
      { time: '14:30–15:30', left: '已满 · 候补 1 人', full: true },
    ],
  },
  {
    id: 'zaozhai',
    name: '正念早斋',
    space: 'zhaitang',
    mode: '场次制',
    img: img('kafei.jpg'),
    hero: img('kafei.jpg'),
    rule: '仅限本人实名预约；请于开斋前 10 分钟入座，用斋期间止语。',
    now: '与大众一同过堂用早斋：一粥一菜，专注于每一口的味道与咀嚼，约 40 分钟。',
    audio: '用斋引导 · 01:30',
    sessions: [
      { time: '07:30–08:10', left: '余 12 / 30 位' },
    ],
  },
]

export const getSpace = (id) => spaces.find((s) => s.id === id)
export const getCourse = (id) => courses.find((c) => c.id === id)
export const coursesIn = (spaceId) => courses.filter((c) => c.space === spaceId)

// 禅语：每次打卡随机得到一张
export const quotes = [
  '行亦禅，坐亦禅，语默动静体安然',
  '一花一世界，一叶一菩提',
  '日日是好日',
  '心静即是清凉',
  '吃茶去',
  '本来无一物，何处惹尘埃',
  '应无所住，而生其心',
  '春有百花秋有月，夏有凉风冬有雪',
]

// 原型里的示例足迹（之前的打卡记录）
export const sampleFootprints = {
  xuanfochang: [
    { date: '12月8日', quote: '日日是好日' },
    { date: '11月30日', quote: '心静即是清凉' },
    { date: '11月22日', quote: '应无所住，而生其心' },
  ],
  langqiao: [
    { date: '12月2日', quote: '吃茶去' },
    { date: '11月18日', quote: '日日是好日' },
  ],
  chaojingshi: [
    { date: '12月5日', quote: '一花一世界，一叶一菩提' },
    { date: '11月28日', quote: '本来无一物，何处惹尘埃' },
  ],
}

// 今日心灯：每天抽取一条（禅语 + 生活练习）
export const practiceTypes = ['行走', '饮食', '呼吸', '观察', '感恩', '情绪']
export const practices = [
  { type: '行走', quote: ['行亦禅，坐亦禅', '语默动静体安然'], task: '今天走路时，留意脚掌落地的三个瞬间。' },
  { type: '饮食', quote: ['吃茶去'], task: '今天喝一杯茶，只喝茶，不看手机。' },
  { type: '感恩', quote: ['日日是好日'], task: '睡前写下今天一件平常却值得感谢的小事。' },
  { type: '观察', quote: ['一花一世界', '一叶一菩提'], task: '找一片叶子或一朵花，安静地看它一分钟。' },
  { type: '情绪', quote: ['心静即是清凉'], task: '感到急躁时，先做三次缓慢的呼吸再开口。' },
  { type: '观察', quote: ['春有百花秋有月', '夏有凉风冬有雪'], task: '出门时抬头看一次天空，记下它的颜色。' },
  { type: '呼吸', quote: ['一呼一吸', '皆是当下'], task: '每个整点停下来，完整地呼吸三次。' },
  { type: '饮食', quote: ['饥来吃饭', '困来即眠'], task: '吃第一口饭时，细嚼二十下，尝出米的甜味。' },
  { type: '行走', quote: ['步步清风起'], task: '上下楼梯时放慢一半速度，感受膝盖与脚踝。' },
  { type: '情绪', quote: ['应无所住', '而生其心'], task: '有念头反复出现时，给它起个名字，然后放下。' },
  { type: '呼吸', quote: ['心随息住'], task: '睡前躺下，数十次呼气，数乱了就从一开始。' },
  { type: '感恩', quote: ['滴水之恩'], task: '给一位很久没联系的人，发一句真诚的问候。' },
]

// 我的预约（原型示例）。date 为「今日」的已确认预约会显示悬浮提醒
export const tickets = [
  { id: 'A1', course: 'chanxiu', day: 10, date: '今日', time: '09:30–10:30', status: 'ok' },
  { id: 'A2', course: 'chacha', day: 10, date: '今日', time: '14:00–15:00', status: 'wait', pos: 2 },
  { id: 'A3', course: 'zaozhai', day: 11, date: '12月11日 周五', time: '07:30–08:10', status: 'ok' },
]
