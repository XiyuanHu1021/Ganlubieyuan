import { courses, getSpace } from '../data.js'
import { go } from '../router.js'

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
        <div className="gallery">
          {courses.map((c) => (
            <button key={c.id} className="g-card" onClick={() => go('detail', c.id)}>
              <img src={c.img} alt="" />
              <span>
                <b>{c.name}</b>
                <small>{getSpace(c.space).name}</small>
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
