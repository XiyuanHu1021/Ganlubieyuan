import { useState } from 'react'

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
  const [playing, setPlaying] = useState(false)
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
        <p className="eyebrow">今日心灯</p>
        <p className="lamp-quote">行亦禅，坐亦禅<br />语默动静体安然</p>
        <p className="muted lamp-note">离开选佛场后，试着在今天的三次呼吸里，觉察当下的脚步与声音。</p>
      </div>

      <button className="audio audio-btn" onClick={() => setPlaying(!playing)}>
        {playing ? '❚❚' : '▷'} <span>静心音频引导 · 02:18</span> ♡
      </button>

      <button className={'btn block' + (todayDone ? ' ghost-dark' : '')} onClick={() => setTodayDone(!todayDone)}>
        {todayDone ? '今日已完成 ✓' : '完成今日练习'}
      </button>
      <button className="text-link">填写静修回顾 ›</button>
    </div>
  )
}
