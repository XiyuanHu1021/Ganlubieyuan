import { useEffect } from 'react'
import { go } from '../router.js'
import Ripple from '../components/Ripple.jsx'

// 00 过渡页：3 秒后自动进入首页，也可以点「进入」
export default function Splash() {
  useEffect(() => {
    const t = setTimeout(() => go('home'), 3000)
    return () => clearTimeout(t)
  }, [])
  return (
    <div className="splash" style={{ backgroundImage: `url(${import.meta.env.BASE_URL}img/hero.jpg)` }}>
      <Ripple loop light />
      <div className="splash-inner">
        <div className="vertical">
          <h1>空间即课堂</h1>
          <p>生活即教育</p>
        </div>
        <span className="seal">甘露别院</span>
        <button className="btn ghost" onClick={() => go('home')}>进入</button>
      </div>
    </div>
  )
}
