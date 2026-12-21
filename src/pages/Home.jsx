import { courses, getSpace } from '../data.js'
import { go } from '../router.js'

// 01 首页：点卡片 → 详情页
export default function Home() {
  return (
    <div>
      <div className="hero" style={{ backgroundImage: `url(${import.meta.env.BASE_URL}img/hero.jpg)` }}>
        <h1>空间即课堂</h1>
        <p>生活即教育</p>
      </div>
      <div className="pad">
        <div className="section-head">
          <h2>活动 · 地点</h2>
          <button className="link" onClick={() => go('map')}>全部 {courses.length} 项 ›</button>
        </div>
        <div className="grid2">
          {courses.map((c) => (
            <button key={c.id} className="card-img" onClick={() => go('detail', c.id)}>
              <img src={c.img} alt="" />
              <b>{c.name}</b>
              <small>{getSpace(c.space).name} · {c.mode}</small>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
