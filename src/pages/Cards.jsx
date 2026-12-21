import { useState } from 'react'
import { getSpace } from '../data.js'
import { useFootprints, usePracticeCards } from '../store.js'
import NavBack from '../components/NavBack.jsx'
import ZenCard from '../components/ZenCard.jsx'
import ZenPopup from '../components/ZenPopup.jsx'

// 我的禅语心灯：所有打卡和练习得到的禅语卡合集。同一句可能重复得到，显示 ×次数
export default function Cards() {
  const fp = useFootprints()
  const pc = usePracticeCards()
  const [open, setOpen] = useState(null)
  const all = [
    ...pc.map((c) => ({ ...c, space: '生活练习' })),
    ...Object.entries(fp).flatMap(([sid, list]) => list.map((c) => ({ ...c, space: getSpace(sid).name }))),
  ]
  const keys = [...new Set(all.map((c) => c.quote))] // 没有上限，只列出已得到的
  const byQuote = keys.map((q) => ({ quote: q, got: all.filter((c) => c.quote === q) }))
  return (
    <div className="pad cards-page">
      <NavBack />
      <h1 className="page-title">我的禅语心灯<small>Collection</small></h1>
      <p className="muted cards-sum">共 {all.length} 张</p>
      <div className="cards-grid">
        {byQuote.map(({ quote, got }) => (
          <button key={quote} className="cards-item" onClick={() => setOpen(got[0])}>
            <ZenCard quote={quote} date={got[0].date} space={got[0].space} />
            {got.length > 1 && <em className="dup">×{got.length}</em>}
          </button>
        ))}
      </div>
      {open && <ZenPopup card={open} space={open.space} onClose={() => setOpen(null)} />}
    </div>
  )
}
