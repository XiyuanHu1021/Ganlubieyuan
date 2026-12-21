import { useState } from 'react'
import { quotes, getSpace } from '../data.js'
import { useFootprints } from '../store.js'
import NavBack from '../components/NavBack.jsx'
import ZenCard from '../components/ZenCard.jsx'
import ZenPopup from '../components/ZenPopup.jsx'

// 我的禅语心灯：所有打卡得到的禅语卡合集。同一句可能重复得到，显示 ×次数；没得到的显示为空位
export default function Cards() {
  const fp = useFootprints()
  const [open, setOpen] = useState(null)
  const all = Object.entries(fp).flatMap(([sid, list]) => list.map((c) => ({ ...c, space: getSpace(sid).name })))
  const byQuote = quotes.map((q) => ({ quote: q, got: all.filter((c) => c.quote === q) }))
  const kinds = byQuote.filter((x) => x.got.length).length
  return (
    <div className="pad cards-page">
      <NavBack />
      <h1 className="page-title">我的禅语心灯<small>Collection</small></h1>
      <p className="muted cards-sum">已集 {kinds} / {quotes.length} 种 · 共 {all.length} 张</p>
      <div className="cards-grid">
        {byQuote.map(({ quote, got }) =>
          got.length ? (
            <button key={quote} className="cards-item" onClick={() => setOpen(got[0])}>
              <ZenCard quote={quote} date={got[0].date} space={got[0].space} />
              {got.length > 1 && <em className="dup">×{got.length}</em>}
            </button>
          ) : (
            <div key={quote} className="cards-item locked">
              <span>未得</span>
            </div>
          ),
        )}
      </div>
      {open && <ZenPopup card={open} space={open.space} onClose={() => setOpen(null)} />}
    </div>
  )
}
