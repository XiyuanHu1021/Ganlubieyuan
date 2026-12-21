import { getSpace } from '../data.js'
import { useFootprints } from '../store.js'
import { go } from '../router.js'
import NavBack from '../components/NavBack.jsx'
import Lotus from '../components/Lotus.jsx'

// 我的足迹：按时间排列的到访记录（每次打卡一条），点一条 → 对应空间
const order = (d) => {
  if (d === '今日') return 9999
  const m = d.match(/(\d+)月(\d+)日/)
  return m ? +m[1] * 100 + +m[2] : 0
}

export default function Footprints() {
  const fp = useFootprints()
  const list = Object.entries(fp)
    .flatMap(([sid, arr]) => arr.map((c) => ({ ...c, sid })))
    .sort((a, b) => order(b.date) - order(a.date))
  return (
    <div className="pad fp-page">
      <NavBack />
      <h1 className="page-title">我的足迹<small>Footprints</small></h1>
      <div className="fp-list">
        {list.map((c, i) => (
          <button key={i} className="fp-row" onClick={() => go('space', c.sid)}>
            <span className="fp-date">{c.date}</span>
            <span className="fp-line"><Lotus size={14} /></span>
            <span className="fp-body">
              <b>{getSpace(c.sid).name}</b>
              <small>自助禅修 · 得「{c.quote}」</small>
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}
