import { getCourse, getSpace } from '../data.js'
import QR from './QR.jsx'

// 凭证二维码弹窗（我的页面和悬浮提醒共用）
export default function TicketPopup({ t, onClose }) {
  const c = getCourse(t.course)
  return (
    <div className="sheet-bg center" onClick={onClose}>
      <div className="qr-pop" onClick={(e) => e.stopPropagation()}>
        <p className="eyebrow">{t.status === 'ok' ? '入场凭证 · 请向工作人员出示' : '候补中 · 有空位将通知你'}</p>
        <h3 className="sheet-title">{c.name}</h3>
        <div className={'qr-box' + (t.status === 'wait' ? ' dim' : '')}>
          <QR seed={t.id} />
        </div>
        <p className="qr-meta">{t.date} · {t.time}<br />{getSpace(c.space).name} · NO. {t.id}</p>
        {t.status === 'wait' && <button className="btn ghost-dark block">撤回候补</button>}
        <button className="btn block" onClick={onClose}>关闭</button>
      </div>
    </div>
  )
}
