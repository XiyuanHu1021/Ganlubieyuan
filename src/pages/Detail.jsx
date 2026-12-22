import { useState } from 'react'
import { getCourse, getSpace } from '../data.js'
import { go } from '../router.js'
import NavBack from '../components/NavBack.jsx'
import ZenCard from '../components/ZenCard.jsx'
import ZenPopup from '../components/ZenPopup.jsx'
import { checkIn } from '../store.js'
import CoffeeDetail from './CoffeeDetail.jsx'

export default function Detail({ param, extra }) {
  return param === 'kafei' && extra !== 'self'
    ? <CoffeeDetail course={getCourse(param)} />
    : <ExperienceDetail param={param} extra={extra} />
}

// 03 体验详情与确认：选场次 → 前往预约 → 弹窗确认 → 我的
function ExperienceDetail({ param, extra }) {
  const c = getCourse(param)
  const [pick, setPick] = useState(0)
  const [confirm, setConfirm] = useState(false)
  const [self, setSelf] = useState(extra === 'self')
  const [mins, setMins] = useState(20)
  const [checked, setChecked] = useState(null) // 打卡得到的禅语卡
  const [zen, setZen] = useState(false)
  if (!c) return <p className="pad">没有这个课程</p>
  const space = getSpace(c.space)
  return (
    <div className="detail">
      <div className="cover tall" style={{ backgroundImage: `url(${c.hero})` }}>
        <NavBack light />
      </div>
      <div className="pad">
        <div className="detail-title-row">
          <h1 className="center-title">{c.name}</h1>
          <button type="button" className="btn small" onClick={() => go('booking', c.id)}>立即预约</button>
        </div>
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
        <button className="self-entry" onClick={() => setSelf(true)}>
          <span>
            <b>自助禅修</b>
            <small>{checked ? '今日已打卡' : '无需预约 · 按自己的节奏静坐'}</small>
          </span>
          <span className="muted">›</span>
        </button>
        {c.sessions.length > 0 && (
          <>
            <div className="row section-row">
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
      {self && (
        <div className="sheet-bg" onClick={() => setSelf(false)}>
          <div className="sheet big" onClick={(e) => e.stopPropagation()}>
            <div className="big-cover" style={{ backgroundImage: `url(${c.hero})` }}>
              <button className="big-close" onClick={() => setSelf(false)}>×</button>
            </div>
            <div className="big-body">
              <p className="eyebrow">{space.name} · 现场扫码即可开始</p>
              <h2 className="big-title">自助禅修</h2>
              <div className="timer">
                <b>{mins}:00</b>
                <small>自助静坐引导 ▷</small>
              </div>
              <div className="seg mins">
                {[10, 20, 30, 45].map((m) => (
                  <button key={m} className={m === mins ? 'on' : ''} onClick={() => setMins(m)}>{m} 分钟</button>
                ))}
              </div>
              {checked && (
                <div className="got">
                  <p className="eyebrow">打卡成功 · 获得一张禅语卡</p>
                  <button onClick={() => setZen(true)}>
                    <ZenCard quote={checked.quote} date={checked.date} space={space.name} />
                  </button>
                  <small className="muted">点卡片可放大与分享</small>
                </div>
              )}
              <ol className="steps">
                <li>入场后在空位坐下，双手自然放于膝上</li>
                <li>闭眼或垂目，将注意力放在呼吸上</li>
                <li>念头升起时，不跟随，轻轻回到呼吸</li>
                <li>结束后起身轻缓，将坐垫归位</li>
              </ol>
            </div>
            <div className="big-foot">
              {checked ? (
                <button className="btn ghost-dark block" onClick={() => go('space', space.id)}>已打卡 · 查看我在{space.name}的足迹</button>
              ) : (
                <button className="btn block" onClick={() => setChecked(checkIn(space.id))}>打卡</button>
              )}
            </div>
          </div>
        </div>
      )}
      {zen && <ZenPopup card={checked} space={space.name} onClose={() => setZen(false)} />}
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
