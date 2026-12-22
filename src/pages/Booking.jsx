import { useLayoutEffect, useRef, useState } from 'react'
import { courses, spaces, getSpace, tickets } from '../data.js'
import TicketPopup from '../components/TicketPopup.jsx'
import { go } from '../router.js'

// 02 参访预约（参考迪士尼小程序的结构）：
// 顶部日期 + 筛选固定；每个活动一行，场次是横滑的时间标签；
// 点时间标签直接弹出预约确认，点卡片进详情页。
// 也可以切换到「按时间」视图，看全天所有场次。

const days = [
  { w: '今日', d: 10 }, { w: '周五', d: 11 }, { w: '周六', d: 12 },
  { w: '周日', d: 13, full: true }, { w: '周一', d: 14 }, { w: '周二', d: 15 }, { w: '周三', d: 16 },
]
const filters = ['全部', '可预约', '场次制', '自助']

// 原型里的假数据：标了 full 的日期所有场次都满
const sessionsOn = (c, day) =>
  day.full ? c.sessions.map((s) => ({ ...s, full: true, left: '已满 · 可候补' })) : c.sessions
const short = (s) => (s.full ? '候补' : s.left.replace(/余 (\d+) \/ \d+ 位/, '余$1'))

export default function Booking({ param }) {
  const [day, setDay] = useState(days[0])
  const [filter, setFilter] = useState('全部')
  const [view, setView] = useState('list')
  const [pick, setPick] = useState(null) // { c, s }
  const [place, setPlace] = useState(null) // 选中的场地 id
  const [placeOpen, setPlaceOpen] = useState(false)
  const [ticket, setTicket] = useState(null)
  const sticky = useRef(null)
  const target = useRef(null)
  useLayoutEffect(() => {
    const card = target.current
    const header = sticky.current
    if (!card || !header) return
    const screen = card.closest('.screen')
    const headerOffset = parseFloat(getComputedStyle(header).top) + header.offsetHeight
    screen.scrollTop += card.getBoundingClientRect().top - screen.getBoundingClientRect().top - headerOffset
  }, [param])
  // 我已预约 / 候补的场次
  const mineOf = (c, s) => tickets.find((t) => t.course === c.id && t.day === day.d && s.time === t.time)
  const label = (c, s) => {
    const t = mineOf(c, s)
    if (t) return t.status === 'ok' ? '已预约' : `已候补 ${t.pos}`
    return short(s)
  }

  const list = courses.filter((c) => {
    const ss = sessionsOn(c, day)
    if (place && c.space !== place) return false
    if (filter === '可预约') return !ss.length || ss.some((s) => !s.full)
    if (filter === '场次制') return ss.length > 0
    if (filter === '自助') return !ss.length
    return true
  })

  const timeline = list
    .flatMap((c) => sessionsOn(c, day).map((s) => ({ c, s })))
    .sort((a, b) => a.s.time.localeCompare(b.s.time))

  const book = (c, s) => {
    if (!s) return go('detail', `${c.id}/self`)
    const t = mineOf(c, s)
    t ? setTicket(t) : setPick({ c, s })
  }

  return (
    <div className="booking">
      <div className="pad bk-head">
        <h1 className="page-title">参访预约<small>Reservation</small></h1>
      </div>

      <div className="bk-sticky" ref={sticky}>
        <div className="bk-month">
          <span>2026 年 12 月</span>
          <span className="bk-view">
            <button className={view === 'list' ? 'on' : ''} onClick={() => setView('list')}>按活动</button>
            <button className={view === 'time' ? 'on' : ''} onClick={() => setView('time')}>按时间</button>
          </span>
        </div>
        <div className="days">
          {days.map((x) => (
            <button key={x.d} className={'day' + (x.d === day.d ? ' on' : '')} onClick={() => setDay(x)}>
              <small>{x.w}</small>
              <b>{x.d}</b>
              <i className={x.full ? 'dot none' : 'dot'} />
            </button>
          ))}
        </div>
        <div className="chips">
          {filters.map((f) => (
            <button key={f} className={'chip' + (f === filter ? ' on' : '')} onClick={() => setFilter(f)}>{f}</button>
          ))}
          <button className={'chip drop' + (place || placeOpen ? ' on' : '')} onClick={() => setPlaceOpen(!placeOpen)}>
            {place ? getSpace(place).name : '场地'} {placeOpen ? '▴' : '▾'}
          </button>
        </div>
        {placeOpen && (
          <div className="place-panel">
            {[{ id: null, name: '全部场地' }, ...spaces].map((sp) => (
              <button
                key={sp.name}
                className={'chip' + (sp.id === place ? ' on' : '')}
                onClick={() => { setPlace(sp.id); setPlaceOpen(false) }}
              >
                {sp.name}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="bk-body">
        {view === 'list' &&
          list.map((c) => {
            const ss = sessionsOn(c, day)
            return (
              <div key={c.id} className="bk-card" ref={c.id === param ? target : null}>
                <button className="bk-top" onClick={() => go('detail', c.id)}>
                  <span className="bk-info">
                    <b>{c.name}</b>
                    <small>{getSpace(c.space).name}</small>
                  </span>
                </button>
                <div className="times">
                  {ss.length ? (
                    ss.map((s) => (
                      <button
                        key={s.time}
                        className={'time' + (s.full ? ' full' : '') + (mineOf(c, s) ? ' mine' : '')}
                        onClick={() => book(c, s)}
                      >
                        <b>{s.time}</b>
                        <small>{label(c, s)}</small>
                      </button>
                    ))
                  ) : (
                    <button className="time self" onClick={() => book(c)}>
                      <b>自助入场</b>
                      <small>现场扫码打卡</small>
                    </button>
                  )}
                </div>
              </div>
            )
          })}

        {view === 'time' &&
          timeline.map(({ c, s }) => (
            <button key={c.id + s.time} className={'tl-row' + (s.full ? ' full' : '') + (mineOf(c, s) ? ' mine' : '')} onClick={() => book(c, s)}>
              <span className="tl-time">{s.time.split('–')[0]}</span>
              <span className="tl-info">
                <b>{c.name}</b>
                <small>{getSpace(c.space).name} · {s.time}</small>
              </span>
              <span className="tl-act">{label(c, s)}</span>
            </button>
          ))}

        {list.length === 0 && <p className="muted empty">这一天没有符合条件的活动</p>}
      </div>

      {ticket && <TicketPopup t={ticket} onClose={() => setTicket(null)} />}
      {pick && (
        <div className="sheet-bg" onClick={() => setPick(null)}>
          <div className="sheet" onClick={(e) => e.stopPropagation()}>
            <p className="eyebrow">{pick.s.full ? '加入候补' : '确认预约'}</p>
            <h3 className="sheet-title">{pick.c.name}</h3>
            <dl className="kv">
              <dt>地点</dt><dd>{getSpace(pick.c.space).name}</dd>
              <dt>日期</dt><dd>12 月 {day.d} 日 {day.w}</dd>
              <dt>场次</dt><dd>{pick.s.time}</dd>
              <dt>余位</dt><dd>{pick.s.left}</dd>
            </dl>
            <p className="muted sheet-note">{pick.c.rule}</p>
            <button className="btn block" onClick={() => go('mine')}>
              {pick.s.full ? '加入候补' : '确认预约 · 本人'}
            </button>
            <button className="btn ghost-dark block" onClick={() => go('detail', pick.c.id)}>先看活动详情</button>
          </div>
        </div>
      )}
    </div>
  )
}
