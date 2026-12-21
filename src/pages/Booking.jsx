import { useState } from 'react'
import { courses, getSpace } from '../data.js'
import { go } from '../router.js'

const days = [
  ['今日', 10], ['周五', 11], ['周六', 12], ['周日', 13], ['周一', 14], ['周二', 15],
]

// 02 参访预约：日期 + 各活动场次，点场次 → 详情页
export default function Booking() {
  const [day, setDay] = useState(10)
  return (
    <div className="pad">
      <h1 className="page-title">参访预约<small>Reservation</small></h1>
      <div className="days">
        {days.map(([w, d]) => (
          <button key={d} className={'day' + (d === day ? ' on' : '')} onClick={() => setDay(d)}>
            <small>{w}</small>
            <b>{d}</b>
          </button>
        ))}
      </div>
      {courses.map((c) => (
        <div key={c.id} className="box">
          <div className="row">
            <h3>{c.name}</h3>
            <span className="tag">{c.mode}</span>
          </div>
          <p className="muted">
            {getSpace(c.space).name}
            {c.sessions.length ? ` · 当日共 ${c.sessions.length} 场` : ' · 09:00–17:00'}
          </p>
          {c.sessions.length ? (
            <div className="grid2 tight">
              {c.sessions.map((s) => (
                <button key={s.time} className={'slot' + (s.full ? ' full' : '')} onClick={() => go('detail', c.id)}>
                  <b>{s.time}</b>
                  <em>{s.full ? '候补' : '预约'}</em>
                  <small>{s.left}</small>
                </button>
              ))}
            </div>
          ) : (
            <div className="row">
              <span className="muted">自助限流 · 不占个人额度</span>
              <button className="btn small" onClick={() => go('detail', c.id)}>现场打卡</button>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
