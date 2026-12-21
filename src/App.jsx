import { useEffect, useState } from 'react'
import Home from './pages/Home.jsx'
import Booking from './pages/Booking.jsx'
import MapPage from './pages/MapPage.jsx'
import Space from './pages/Space.jsx'
import Detail from './pages/Detail.jsx'
import Practice from './pages/Practice.jsx'
import Mine from './pages/Mine.jsx'
import Library from './pages/Library.jsx'
import Cards from './pages/Cards.jsx'
import Footprints from './pages/Footprints.jsx'
import TabBar from './components/TabBar.jsx'
import StatusBar from './components/StatusBar.jsx'
import TodayFloat from './components/TodayFloat.jsx'

// 路由：地址栏 #/页面/参数，例如 #/detail/chanxiu
// 现场二维码可直接指向 #/detail/chanxiu/self，打开后直接弹出自助禅修
// 新增页面：在 pages 里写组件，然后加到这里。
const routes = {
  splash: { comp: Home, tab: false }, // 过渡页就是首页的开场状态
  home: { comp: Home, tab: true },
  booking: { comp: Booking, tab: true },
  map: { comp: MapPage, tab: true },
  space: { comp: Space, tab: false },
  detail: { comp: Detail, tab: false },
  practice: { comp: Practice, tab: true },
  mine: { comp: Mine, tab: true },
  library: { comp: Library, tab: false },
  cards: { comp: Cards, tab: false },
  footprints: { comp: Footprints, tab: false },
}

const parse = () => {
  const [name, param, extra] = location.hash.replace(/^#\/?/, '').split('/')
  return routes[name] ? { name, param, extra } : { name: 'splash' }
}

export default function App() {
  const [route, setRoute] = useState(parse)
  useEffect(() => {
    const on = () => setRoute(parse())
    addEventListener('hashchange', on)
    return () => removeEventListener('hashchange', on)
  }, [])

  const { comp: Page, tab } = routes[route.name]
  return (
    <div className="stage">
      <div className="phone">
        <StatusBar dark={route.name === 'splash'} solid={tab && route.name !== 'home'} />
        <div className="screen" key={(route.name === 'splash' ? 'home' : route.name) + route.param}>
          <Page param={route.param} extra={route.extra} splash={route.name === 'splash'} />
        </div>
        {tab && <TabBar current={route.name} />}
        {route.name !== 'splash' && <TodayFloat />}
      </div>
    </div>
  )
}
