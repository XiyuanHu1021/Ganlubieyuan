// 所有内容数据集中在这里，改文案、加空间、加课程只需要改这个文件。
const img = (n) => `${import.meta.env.BASE_URL}img/${n}`

export const spaces = [
  {
    id: 'xuanfochang',
    name: '选佛场',
    intro: '取「选心成佛」之意，屋宇开阔沉静，木构与光影自然过渡，引导来访者放下日常喧嚣。',
    img: img('chanxiu.jpg'),
    pos: { x: 120, y: 120 },
  },
  {
    id: 'langqiao',
    name: '廊桥',
    intro: '连接前后院的长廊，临水而建，是饮茶、观景、静坐的过渡空间。',
    img: img('chacha.jpg'),
    pos: { x: 250, y: 190 },
  },
  {
    id: 'sijianfang',
    name: '四间房',
    intro: '四间并列的小屋，温暖安静，适合小规模的生活练习。',
    img: img('kafei.jpg'),
    pos: { x: 90, y: 270 },
  },
  {
    id: 'chaojingshi',
    name: '抄经室',
    intro: '临窗的书写空间，一笔一画之间回到当下。',
    img: img('shuxie.jpg'),
    pos: { x: 270, y: 320 },
  },
  {
    id: 'beilou',
    name: '北楼平台',
    intro: '开放的阅读平台，自助入场，不占个人预约额度。',
    img: img('hero.jpg'),
    pos: { x: 180, y: 40 },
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
]

export const getSpace = (id) => spaces.find((s) => s.id === id)
export const getCourse = (id) => courses.find((c) => c.id === id)
export const coursesIn = (spaceId) => courses.filter((c) => c.space === spaceId)
