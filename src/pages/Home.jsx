import { useState } from 'react'
import { getCourse, getSpace } from '../data.js'
import { go } from '../router.js'
import Ripple from '../components/Ripple.jsx'

const activities = [
  { id: 'kafei', title: '正念咖啡' },
  { title: '煮茶观心', photo: 'chacha.jpg' },
  { id: 'dushu', title: '静心读书' },
  { id: 'shuxie', title: '正念抄写' },
  { id: 'zaozhai', title: '静心蔬食' },
  { title: '正念茶歇', photo: 'chacha.jpg' },
  { id: 'taijiqiu', title: '正念球' },
  { id: 'chacha', title: '安心禅茶' },
  { id: 'chanxiu', title: '正念禅修' },
  { title: '供灯', photo: 'detail.jpg' },
  { title: '挂铃祈福', photo: 'hero.jpg' },
]

const spaces = [
  { title: '四间房和抄经室', photo: 'shuxie.jpg' },
  { id: 'xuanfochang', title: '选佛场' },
  { title: '服务中心', photo: 'hero.jpg' },
  { title: '北楼平台和廊桥', photo: 'chacha.jpg' },
  { id: 'zhaitang', title: '斋堂' },
]

// 00 过渡页 + 01 首页：同一个画面。
// 过渡页时照片满屏；点「进入」后水纹荡开，照片收成顶部横幅，标题移到右上，首页内容从下方推上来。
export default function Home({ splash }) {
  const [entered, setEntered] = useState(!splash)
  const [ripple, setRipple] = useState(false)
  const [category, setCategory] = useState('活动')
  const isActivity = category === '活动'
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
        <div className="home-switch" role="group" aria-label="活动与空间">
          {['活动', '空间'].map((label) => (
            <button key={label} type="button" aria-pressed={category === label} onClick={() => setCategory(label)}>
              {label}
            </button>
          ))}
        </div>
        <div className="gallery">
          {(isActivity ? activities : spaces).map(({ id, title, photo }) => {
            const item = isActivity ? getCourse(id) : getSpace(id)
            const venue = item?.space && getSpace(item.space)
            const content = (
              <>
                <img src={item?.img ?? `${import.meta.env.BASE_URL}img/${photo}`} alt="" />
                <span>
                  <b>{title}</b>
                  {venue && <small>{venue.name}</small>}
                </span>
              </>
            )
            return item ? (
              <button key={title} type="button" className="g-card" onClick={() => go(isActivity ? 'detail' : 'space', item.id)}>
                {content}
              </button>
            ) : (
              <div key={title} className="g-card">{content}</div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
