import { useState, useRef } from 'react'
import { getCourse, getSpace, tickets } from '../data.js'
import TicketPopup from '../components/TicketPopup.jsx'
import { go } from '../router.js'

// 05 我的：预约凭证横向切换，点卡片弹出二维码
export default function Mine() {
  const [lang, setLang] = useState('简体中文')
  const [cur, setCur] = useState(0)
  const [open, setOpen] = useState(null)
  // 微信头像昵称：原型里模拟授权。正式小程序用 <button open-type="chooseAvatar"> 和 type="nickname" 输入框获取
  const [user, setUser] = useState(null)
  const [auth, setAuth] = useState(false)
  const rail = useRef()
  const onScroll = () => {
    const el = rail.current
    setCur(Math.round(el.scrollLeft / (el.firstChild.offsetWidth + 12)))
  }
  return (
    <div className="pad">
      <h1 className="page-title">我的<small>My Visits</small></h1>

      <button className="profile" onClick={() => !user && setAuth(true)}>
        <span className={'avatar' + (user ? ' has' : '')}>{user ? user.name.slice(0, 1) : ''}</span>
        <span className="profile-info">
          <b>{user ? user.name : '点击获取微信头像'}</b>
          <small>{user ? '微信已授权 · 已到访 3 个空间' : '用于预约凭证与足迹记录'}</small>
        </span>
        <span className="muted">{user ? '编辑 ›' : '›'}</span>
      </button>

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
          { t: '我的足迹', on: () => go('map', 'mine') },
          { t: '我的禅语心灯' },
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

      {auth && (
        <div className="sheet-bg" onClick={() => setAuth(false)}>
          <div className="sheet wx-auth" onClick={(e) => e.stopPropagation()}>
            <p className="wx-app"><i className="seal">甘露</i>甘露别院 申请</p>
            <h3>获取你的微信头像和昵称</h3>
            <div className="wx-user">
              <span className="avatar has">静</span>
              <span>
                <b>静水</b>
                <small>微信个人信息</small>
              </span>
            </div>
            <div className="grid2 tight">
              <button className="btn ghost-dark" onClick={() => setAuth(false)}>拒绝</button>
              <button className="btn wx-ok" onClick={() => { setUser({ name: '静水' }); setAuth(false) }}>允许</button>
            </div>
          </div>
        </div>
      )}
      {open && <TicketPopup t={open} onClose={() => setOpen(null)} />}
    </div>
  )
}

