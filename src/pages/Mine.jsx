import { useState, useRef } from 'react'
import { getCourse, getSpace, tickets } from '../data.js'
import TicketPopup from '../components/TicketPopup.jsx'
import { go } from '../router.js'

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
      {/* 微信头像 + 昵称（默认已授权；正式开发用 open-type="chooseAvatar" 获取） */}
      <div className="mine-head">
        <span className="avatar has">静</span>
        <span className="hello">
          <small>欢迎回来</small>
          <b>静水</b>
        </span>
      </div>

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
        {[
          { t: '我的足迹', on: () => go('footprints') },
          { t: '我的禅语心灯', on: () => go('cards') },
          { t: '结缘礼品领取', v: '1 种可领' },
          { t: '义工报名与记录' },
        ].map((x) => (
          <button key={x.t} className="list-row" onClick={x.on}>
            <span>{x.t}</span>
            <span className="muted">{x.v && <em className="row-v">{x.v}</em>}›</span>
          </button>
        ))}
      </div>

      <h2 className="h2">设置<small>Settings</small></h2>
      <div className="box list">
        {[
          { t: '消息通知中心' },
          { t: '绑定通知邮箱', v: '未绑定 · 候补与变更提醒' },
          { t: '绑定微信', v: '去绑定' },
        ].map((x) => (
          <button key={x.t} className="list-row">
            <span>{x.t}</span>
            <span className="muted">{x.v && <em className="row-v">{x.v}</em>}›</span>
          </button>
        ))}
        <div className="list-row">
          <span>语言切换</span>
          <span className="seg">
            {['简体中文', 'English'].map((o) => (
              <button key={o} className={o === lang ? 'on' : ''} onClick={() => setLang(o)}>{o}</button>
            ))}
          </span>
        </div>
      </div>

      {open && <TicketPopup t={open} onClose={() => setOpen(null)} />}
    </div>
  )
}

