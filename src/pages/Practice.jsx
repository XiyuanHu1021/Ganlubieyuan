import { useState } from 'react'

// 04 生活练习
export default function Practice() {
  const [n, setN] = useState(4)
  return (
    <div className="pad">
      <h1 className="page-title">生活练习<small>Daily Practice</small></h1>
      <div className="box">
        <h3>结缘进度</h3>
        <div className="stat">
          <b>{n} / 7</b>
          <small>14 日居家练习</small>
        </div>
      </div>
      <div className="box accent">
        <p className="eyebrow">今日心灯 · 选佛场</p>
        <p className="quote">「行亦禅，坐亦禅，语默动静体安然。」</p>
        <p className="muted">生活延伸：离开选佛场后，试着在今天的三次呼吸里觉察当下的脚步与声音。</p>
      </div>
      <div className="box">
        <div className="row">
          <span className="eyebrow">正念生活七日体验卡</span>
          <span className="muted">14 天内 {n}/7 次</span>
        </div>
        <p className="body">听完上方静心音频将自动记入 1 次练习；无音频静坐练习可点击下方打卡。</p>
        <div className="grid2 tight">
          <button className="btn" onClick={() => setN(Math.min(7, n + 1))}>完成今日练习 (+1)</button>
          <button className="btn ghost-dark">填写静修回顾 (0/1)</button>
        </div>
      </div>
    </div>
  )
}
