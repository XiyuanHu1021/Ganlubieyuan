import { getSpace, coursesIn } from '../data.js'
import { go } from '../router.js'
import NavBack from '../components/NavBack.jsx'
import ZenCard from '../components/ZenCard.jsx'
import { useFootprints } from '../store.js'
import { useState } from 'react'

// 空间介绍：空间故事 + 这里的课程，点课程 → 详情页
export default function Space({ param }) {
  const s = getSpace(param)
  if (!s) return <p className="pad">没有这个空间</p>
  const list = coursesIn(s.id)
  const fp = useFootprints()[s.id] || []
  const [open, setOpen] = useState(null)
  return (
    <div>
      <div className="cover" style={{ backgroundImage: `url(${s.img})` }}>
        <NavBack light />
      </div>
      <div className="pad">
        <p className="eyebrow">空间介绍</p>
        <h1 className="page-title">{s.name}</h1>
        <p className="body">{s.intro}</p>
        <h2 className="h2">
          我的足迹<small>{fp.length ? `已打卡 ${fp.length} 次 · 每次一张禅语卡` : 'Footprints'}</small>
        </h2>
        {fp.length ? (
          <div className="zen-row">
            {fp.map((f, i) => (
              <button key={i} onClick={() => setOpen(f)}>
                <ZenCard quote={f.quote} date={f.date} space={s.name} />
              </button>
            ))}
          </div>
        ) : (
          <p className="muted">还没有在这里打过卡。来到现场，扫码自助禅修即可获得第一张禅语卡。</p>
        )}
        <h2 className="h2">在这里的课程<small>Courses</small></h2>
        {list.length === 0 && <p className="muted">暂无课程</p>}
        {list.map((c) => (
          <button key={c.id} className="course-row" onClick={() => go('detail', c.id)}>
            <img src={c.img} alt="" />
            <span>
              <b>{c.name}</b>
              <small>{c.mode} · {c.sessions.length ? `今日 ${c.sessions.length} 场` : '自助入场'}</small>
            </span>
            <span className="muted">›</span>
          </button>
        ))}
      </div>
      {open && (
        <div className="sheet-bg center" onClick={() => setOpen(null)}>
          <div onClick={(e) => e.stopPropagation()}>
            <ZenCard quote={open.quote} date={open.date} space={s.name} big />
            <button className="btn ghost block zen-close" onClick={() => setOpen(null)}>收下</button>
          </div>
        </div>
      )}
    </div>
  )
}
