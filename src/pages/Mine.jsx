import { useState, useRef } from 'react'
import { getCourse, getSpace } from '../data.js'
import QR from '../components/QR.jsx'

// 我的预约（原型示例数据）
const tickets = [
  { id: 'A1', course: 'chanxiu', date: '今日', time: '09:30–10:30', status: 'ok' },
  { id: 'A2', course: 'chacha', date: '今日', time: '14:00–15:00', status: 'wait', pos: 2 },
  { id: 'A3', course: 'zaozhai', date: '12月11日 周五', time: '07:30–08:10', status: 'ok' },
]

// 05 我的：预约凭证横向切换，点卡片弹出二维码
export default function Mine() {
  const [lang, setLang] = useState('简体中文')
  const [cur, setCur] = useState(0)
  const [open, setOpen] = useState(null)
  const rail = useRef()
  const onScroll = () => {
    const el = rail.current
    setCur(Math.round(el.scrollLeft / (el.firstChild.offsetWidth + 12)))
  }
  return (
    <div className="pad">
      <div className="row">
        <span className="eyebrow">预约凭证与记录</span>
        <span className="muted">微信已绑定</span>
      </div>
      <h1 className="page-title">我的<small>My Visits</small></h1>

      <div className="tickets" ref={rail} onScroll={onScroll}>
        {tickets.map((t) => {
          const c = getCourse(t.course)
          return (
            <button key={t.id} className={'ticket' + (t.status === 'wait' ? ' wait' : '')} onClick={() => setOpen(t)}>
              <img src={c.img} alt="" />
              <span className="tk-body">
                <span className="tk-status">{t.status === 'ok' ? '已确认' : `候补 · 第 ${t.pos} 位`}</span>
                <b>{c.name}</b>
                <small>{t.date} · {t.time}</small>
                <small>{getSpace(c.space).name}</small>
              </span>
              <span className="tk-cut" />
              <span className="tk-foot">
                <span>NO. {t.id}</span>
                <span>{t.status === 'ok' ? '出示凭证 ›' : '查看排队 ›'}</span>
              </span>
            </button>
          )
        })}
      </div>
      <div className="dots">
        {tickets.map((t, i) => <i key={t.id} className={i === cur ? 'on' : ''} />)}
      </div>

      <div className="box list">
        {['义工报名与记录', '我的足迹', '我的禅语心灯', '结缘礼品领取（1 种可领）', '团队参访申请'].map((t) => (
          <div key={t} className="list-row">
            <span>{t}</span>
            <span className="muted">›</span>
          </div>
        ))}
      </div>
      <Toggle title="语言切换" opts={['简体中文', 'English']} v={lang} set={setLang} />

      {open && (
        <div className="sheet-bg center" onClick={() => setOpen(null)}>
          <div className="qr-pop" onClick={(e) => e.stopPropagation()}>
            <p className="eyebrow">{open.status === 'ok' ? '入场凭证 · 请向工作人员出示' : '候补中 · 有空位将通知你'}</p>
            <h3 className="sheet-title">{getCourse(open.course).name}</h3>
            <div className={'qr-box' + (open.status === 'wait' ? ' dim' : '')}>
              <QR seed={open.id} />
            </div>
            <p className="qr-meta">{open.date} · {open.time}<br />{getSpace(getCourse(open.course).space).name} · NO. {open.id}</p>
            {open.status === 'wait' && <button className="btn ghost-dark block">撤回候补</button>}
            <button className="btn block" onClick={() => setOpen(null)}>关闭</button>
          </div>
        </div>
      )}
    </div>
  )
}

function Toggle({ title, opts, v, set }) {
  return (
    <div className="box row">
      <span>
        <h3>{title}</h3>
        <small className="muted">当前：{v}</small>
      </span>
      <span className="seg">
        {opts.map((o) => (
          <button key={o} className={o === v ? 'on' : ''} onClick={() => set(o)}>{o}</button>
        ))}
      </span>
    </div>
  )
}
