import { useState } from 'react'
import { practices, practiceTypes } from '../data.js'
import NavBack from '../components/NavBack.jsx'
import { useFavs, toggleFav } from '../store.js'

// 全部生活练习：关键字搜索 + 类别筛选
export default function Library() {
  const [q, setQ] = useState('')
  const [type, setType] = useState('全部')
  const favs = useFavs()
  const [open, setOpen] = useState(null) // 打开的练习
  const [playing, setPlaying] = useState(false)
  const [done, setDone] = useState({}) // 已完成的练习
  const list = practices.filter(
    (p) =>
      (type === '全部' || (type === '收藏' ? favs.has(p.task) : p.type === type)) &&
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
        {['全部', '收藏', ...practiceTypes].map((t) => (
          <button key={t} className={'chip' + (t === type ? ' on' : '')} onClick={() => setType(t)}>
            {t === '收藏' ? `♥ 收藏 ${favs.size}` : t}
          </button>
        ))}
      </div>
      <p className="muted lib-count">共 {list.length} 条</p>
      {list.map((p) => (
        <div key={p.task} className="lib-item" onClick={() => { setOpen(p); setPlaying(false) }}>
          <div className="row">
            <span className="tag">{p.type}</span>
            <button
              className={'fav' + (favs.has(p.task) ? ' on' : '')}
              onClick={(e) => { e.stopPropagation(); toggleFav(p.task) }}
              aria-label={favs.has(p.task) ? '取消收藏' : '收藏'}
            >
              {favs.has(p.task) ? '♥' : '♡'}
            </button>
          </div>
          <p className="lib-quote">{p.quote.join('，')}</p>
          <p className="body">{p.task}</p>
        </div>
      ))}
      {open && (
        <div className="sheet-bg" onClick={() => setOpen(null)}>
          <div className="sheet practice-sheet" onClick={(e) => e.stopPropagation()}>
            <div className="row">
              <span className="tag">{open.type}</span>
              <button className={'fav' + (favs.has(open.task) ? ' on' : '')} onClick={() => toggleFav(open.task)}>
                {favs.has(open.task) ? '♥' : '♡'}
              </button>
            </div>
            <p className="lamp-quote">
              {open.quote.map((l) => (
                <span key={l}>{l}<br /></span>
              ))}
            </p>
            <p className="muted lamp-note">{open.task}</p>
            <button className="audio audio-btn" onClick={() => setPlaying(!playing)}>
              {playing ? '❚❚' : '▷'} <span>练习音频引导 · 02:18</span> ♡
            </button>
            <button
              className={'btn block' + (done[open.task] ? ' ghost-dark' : '')}
              onClick={() => setDone({ ...done, [open.task]: !done[open.task] })}
            >
              {done[open.task] ? '今日已完成 ✓' : '完成这项练习'}
            </button>
          </div>
        </div>
      )}
      {!list.length && (
        <p className="muted empty">{type === '收藏' ? '还没有收藏。点练习右侧的 ♡ 即可收藏' : '没有找到相关练习'}</p>
      )}
    </div>
  )
}
