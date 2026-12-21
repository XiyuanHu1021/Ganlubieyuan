import { courses, getSpace } from '../data.js'
import { go } from '../router.js'

// 今日剩余场次：有空位的场次数；没有场次的（自助限流）显示全天开放
const todayLeft = (c) => {
  if (!c.sessions.length) return '全天开放'
  const n = c.sessions.filter((x) => !x.full).length
  return n ? `今日余 ${n} 场` : '今日已满'
}

// 01 首页：点卡片 → 详情页
export default function Home() {
  return (
    <div>
      <div className="hero" style={{ backgroundImage: `url(${import.meta.env.BASE_URL}img/hero.jpg)` }}>
        <div className="vertical">
          <h1>空间即课堂</h1>
          <p>生活即教育</p>
        </div>
        <span className="seal">甘露</span>
        <span className="hero-en">GANLU BIEYUAN · 甘露别院</span>
      </div>
      <div className="pad">
        <h2 className="h2 home-h2">活动与空间<small>Experiences</small></h2>
        <div className="hlist">
          {courses.map((c) => (
            <button key={c.id} className="hcard" onClick={() => go('detail', c.id)}>
              <img src={c.img} alt="" />
              <span>
                <b>
                  {c.name}
                  <i className={'left' + (todayLeft(c) === '今日已满' ? ' none' : '')}>{todayLeft(c)}</i>
                </b>
                <small>{getSpace(c.space).name} · {c.mode}</small>
                <em>{c.now}</em>
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
