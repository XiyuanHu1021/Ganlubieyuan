import { useState } from 'react'
import { getCourse, getSpace } from '../data.js'
import { go } from '../router.js'
import NavBack from '../components/NavBack.jsx'

// 03 体验详情与确认：选场次 → 前往预约 → 弹窗确认 → 我的
export default function Detail({ param }) {
  const c = getCourse(param)
  const [pick, setPick] = useState(0)
  const [confirm, setConfirm] = useState(false)
  if (!c) return <p className="pad">没有这个课程</p>
  const space = getSpace(c.space)
  return (
    <div className="detail">
      <div className="cover tall" style={{ backgroundImage: `url(${c.hero})` }}>
        <NavBack light />
      </div>
      <div className="pad">
        <h1 className="center-title">{c.name}</h1>
        <h4>地点</h4>
        <p className="body">
          <button className="link" onClick={() => go('space', space.id)}>{space.name} ›</button>
        </p>
        <h4>空间故事与内涵</h4>
        <p className="body">{space.intro}</p>
        <h4>预约规则与须知</h4>
        <p className="body">{c.rule}</p>
        <h4>当下体验</h4>
        <p className="body">{c.now}</p>
        <div className="audio">▷ <span>{c.audio}</span> ♡</div>
        {c.sessions.length > 0 && (
          <>
            <div className="row">
              <h4>选择今日场次</h4>
              <span className="muted">查看全部</span>
            </div>
            <div className="grid2 tight">
              {c.sessions.map((s, i) => (
                <button
                  key={s.time}
                  className={'slot' + (s.full ? ' full' : '') + (i === pick ? ' picked' : '')}
                  onClick={() => setPick(i)}
                >
                  <b>{s.time}</b>
                  <small>{s.left}</small>
                </button>
              ))}
            </div>
          </>
        )}
      </div>
      <div className="footer">
        <span>
          <b>免费预约 · 本人</b>
          <small>支持小程序订阅提醒</small>
        </span>
        <button className="btn" onClick={() => setConfirm(true)}>
          {c.sessions.length ? '前往预约' : '现场打卡'}
        </button>
      </div>
      {confirm && (
        <div className="sheet-bg" onClick={() => setConfirm(false)}>
          <div className="sheet" onClick={(e) => e.stopPropagation()}>
            <h3>确认预约</h3>
            <p className="body">
              {c.name} · {space.name}
              <br />
              今日 {c.sessions[pick]?.time ?? '09:00–17:00'}
            </p>
            <button className="btn block" onClick={() => go('mine')}>确认，查看凭证</button>
            <button className="btn ghost-dark block" onClick={() => setConfirm(false)}>再想想</button>
          </div>
        </div>
      )}
    </div>
  )
}
