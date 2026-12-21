import { useState, useRef } from 'react'
import { practices } from '../data.js'
import { go } from '../router.js'
import Ripple from '../components/Ripple.jsx'
import ZenPopup from '../components/ZenPopup.jsx'
import { addPracticeCard } from '../store.js'

// 04 生活练习：一周打卡（Duolingo 式）+ 今日禅语 + 一个练习按钮
const week = [
  { w: '一', d: 7, done: true },
  { w: '二', d: 8, done: true },
  { w: '三', d: 9, done: true },
  { w: '四', d: 10, today: true },
  { w: '五', d: 11 },
  { w: '六', d: 12 },
  { w: '日', d: 13 },
]

export default function Practice() {
  const [todayDone, setTodayDone] = useState(false)
  const [card, setCard] = useState(null) // 完成练习生成的禅语卡
  const [playing, setPlaying] = useState(false)
  // 抽签：idle 未抽 → drawing 滚动中 → done 已翻开
  const [phase, setPhase] = useState('idle')
  const [idx, setIdx] = useState(0)
  const timer = useRef()

  // 水纹扩散约 1.8 秒后，禅语慢慢浮现
  const draw = () => {
    setIdx(Math.floor(Math.random() * practices.length))
    setPhase('drawing')
    timer.current = setTimeout(() => setPhase('done'), 1800)
  }
  const p = practices[idx]
  // 完成今日练习：生成一张禅语卡，存入「我的禅语心灯」
  const complete = () => {
    if (todayDone) return setTodayDone(false)
    const c = { date: '今日', quote: p.quote.join('，') }
    addPracticeCard(c)
    setTodayDone(true)
    setCard(c)
  }
  const doneCount = week.filter((x) => x.done).length + (todayDone ? 1 : 0)
  const streak = 3 + (todayDone ? 1 : 0)

  return (
    <div className="pad">
      <h1 className="page-title">生活练习<small>Daily Practice</small></h1>

      <div className="streak">
        <b>{streak}</b>
        <span>
          天连续练习
          <small>本周 {doneCount} / 7</small>
        </span>
      </div>

      <div className="week">
        {week.map((x) => {
          const done = x.done || (x.today && todayDone)
          return (
            <div key={x.d} className={'wd' + (done ? ' done' : '') + (x.today ? ' today' : '')}>
              <small>{x.today ? '今' : x.w}</small>
              <i>{done ? '✓' : ''}</i>
            </div>
          )
        })}
      </div>

      <div className="lamp">
        <div className="row lamp-head">
          <p className="eyebrow">今日心灯</p>
          <button className="link-muted" onClick={() => go('library')}>全部生活练习 ›</button>
        </div>
        {phase === 'drawing' ? (
          <div className="draw-ripple"><Ripple /></div>
        ) : phase === 'idle' ? (
          <button className="draw" onClick={draw}>
            <span className="pond">
              <i className="seal">心灯</i>
            </span>
            <small>抽取今日心灯</small>
          </button>
        ) : (
          <div className={'slip-open ' + phase}>
            <p className="lamp-quote">
              {p.quote.map((l) => (
                <span key={l}>{l}<br /></span>
              ))}
            </p>
            <p className="muted lamp-note">{p.task}</p>
          </div>
        )}
      </div>

      {phase === 'done' && (
        <div className="after-draw">
        <button className="audio audio-btn" onClick={() => setPlaying(!playing)}>
          {playing ? '❚❚' : '▷'} <span>静心音频引导 · 02:18</span> ♡
        </button>

        <button className={'btn block' + (todayDone ? ' ghost-dark' : '')} onClick={complete}>
          {todayDone ? '今日已完成 ✓' : '完成今日练习'}
        </button>
        <button className="text-link">填写静修回顾 ›</button>
        </div>
      )}
      {card && <ZenPopup card={card} space="生活练习" note="今日练习完成 · 已存入我的禅语心灯" onClose={() => setCard(null)} />}
    </div>
  )
}
