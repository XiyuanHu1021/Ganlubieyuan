import { useState } from 'react'
import ZenCard from './ZenCard.jsx'

// 禅语卡大图 + 分享（模拟微信分享面板）
export default function ZenPopup({ card, space, note, onClose }) {
  const [share, setShare] = useState(false)
  const [toast, setToast] = useState('')
  const act = (msg) => {
    setShare(false)
    setToast(msg)
    setTimeout(() => setToast(''), 1600)
  }
  return (
    <div className="sheet-bg center zen-bg" onClick={onClose}>
      <div className="zen-pop" onClick={(e) => e.stopPropagation()}>
        {note && <p className="zen-note">{note}</p>}
        <ZenCard quote={card.quote} date={card.date} space={space} big />
        <div className="zen-actions">
          <button className="btn ghost" onClick={onClose}>收下</button>
          <button className="btn light" onClick={() => setShare(true)}>分享</button>
        </div>
      </div>
      {share && (
        <div className="share-sheet" onClick={(e) => e.stopPropagation()}>
          <p className="muted">分享这张禅语卡</p>
          <div className="share-opts">
            <button onClick={() => act('已发送给朋友')}><i>友</i>发送给朋友</button>
            <button onClick={() => act('已分享到朋友圈')}><i>圈</i>分享到朋友圈</button>
            <button onClick={() => act('已保存到相册')}><i>存</i>保存图片</button>
          </div>
          <button className="share-cancel" onClick={() => setShare(false)}>取消</button>
        </div>
      )}
      {toast && <div className="toast">{toast}</div>}
    </div>
  )
}
