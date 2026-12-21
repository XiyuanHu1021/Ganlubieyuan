import { useState } from 'react'

// 05 我的预约与凭证
export default function Mine() {
  const [theme, setTheme] = useState('浅色')
  const [lang, setLang] = useState('简体中文')
  return (
    <div className="pad">
      <div className="row">
        <span className="eyebrow">预约凭证与记录</span>
        <span className="muted">微信已绑定</span>
      </div>
      <h1 className="page-title">我的预约与凭证</h1>
      <div className="box accent">
        <div className="row">
          <h3>待核销凭证 · 正念禅修</h3>
          <span className="eyebrow">已确认</span>
        </div>
        <p className="muted">今日 09:30–10:30 · 选佛场</p>
        <div className="qr">核销二维码</div>
      </div>
      <div className="box row">
        <span>
          <h3>安心禅茶 · 今日 14:00</h3>
          <small className="blue">候补排队中 · 当前第 2 位</small>
        </span>
        <span className="muted">撤回</span>
      </div>
      <div className="box list">
        {['义工报名与记录', '我的足迹', '我的禅语心灯', '结缘礼品领取（1 种可领）', '团队参访申请'].map((t) => (
          <div key={t} className="list-row">
            <span>{t}</span>
            <span className="muted">›</span>
          </div>
        ))}
      </div>
      <Toggle title="外观模式" opts={['跟随系统', '浅色', '深色']} v={theme} set={setTheme} />
      <Toggle title="语言切换" opts={['简体中文', 'English']} v={lang} set={setLang} />
    </div>
  )
}

function Toggle({ title, opts, v, set }) {
  return (
    <div className="box row">
      <span>
        <h3>{title}</h3>
        <small className="muted">当前：{v}</small>
      </span>
      <span className="seg">
        {opts.map((o) => (
          <button key={o} className={o === v ? 'on' : ''} onClick={() => set(o)}>{o}</button>
        ))}
      </span>
    </div>
  )
}
