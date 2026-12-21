import { useState } from 'react'
import { practices, practiceTypes } from '../data.js'
import NavBack from '../components/NavBack.jsx'

// 全部生活练习：关键字搜索 + 类别筛选
export default function Library() {
  const [q, setQ] = useState('')
  const [type, setType] = useState('全部')
  const list = practices.filter(
    (p) =>
      (type === '全部' || p.type === type) &&
      (!q || (p.quote.join('') + p.task + p.type).includes(q.trim())),
  )
  return (
    <div className="pad lib">
      <NavBack />
      <h1 className="page-title">全部生活练习<small>Practice Library</small></h1>
      <input
        id="lib-search"
        className="search"
        placeholder="搜索禅语或练习，如：呼吸、喝茶"
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />
      <div className="chips">
        {['全部', ...practiceTypes].map((t) => (
          <button key={t} className={'chip' + (t === type ? ' on' : '')} onClick={() => setType(t)}>{t}</button>
        ))}
      </div>
      <p className="muted lib-count">共 {list.length} 条</p>
      {list.map((p) => (
        <div key={p.task} className="lib-item">
          <span className="tag">{p.type}</span>
          <p className="lib-quote">{p.quote.join('，')}</p>
          <p className="body">{p.task}</p>
        </div>
      ))}
      {!list.length && <p className="muted empty">没有找到相关练习</p>}
    </div>
  )
}
