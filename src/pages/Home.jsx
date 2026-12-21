import { useState } from 'react'
import { courses, getSpace } from '../data.js'
import { go } from '../router.js'
import Ripple from '../components/Ripple.jsx'

// 00 过渡页 + 01 首页：同一个画面。
// 过渡页时照片满屏；点「进入」后水纹荡开，照片收成顶部横幅，标题移到右上，首页内容从下方推上来。
export default function Home({ splash }) {
  const [entered, setEntered] = useState(!splash)
  const [ripple, setRipple] = useState(false)
  // 点「进入」：先从按钮处荡开一次水纹，再收成横幅
  const enter = () => {
    setRipple(true)
    setTimeout(() => setEntered(true), 700)
    setTimeout(() => location.replace('#/home'), 1600) // 动画结束后切到首页地址，底部导航出现
  }
  return (
    <div className={'home' + (entered ? ' entered' : ' intro')}>
      <div className="hero" style={{ backgroundImage: `url(${import.meta.env.BASE_URL}img/hero.jpg)` }}>
        {ripple && <Ripple light />}
        <div className="vertical">
          <h1>空间即课堂</h1>
          <p>生活即教育</p>
        </div>
        <span className="seal">甘露别院</span>
        <span className="hero-en">GANLU BIEYUAN · 甘露别院</span>
        <button className="btn ghost enter-btn" onClick={enter}>进入</button>
      </div>
      <div className="pad home-body">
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
