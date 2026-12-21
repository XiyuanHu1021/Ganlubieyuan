import { go } from '../router.js'

const tabs = [
  { id: 'home', label: '首页', icon: '◎' },
  { id: 'booking', label: '参访预约', icon: '▦' },
  { id: 'map', label: '空间导览', icon: '⌖' },
  { id: 'practice', label: '生活练习', icon: '✧' },
  { id: 'mine', label: '我的', icon: '○' },
]

export default function TabBar({ current }) {
  return (
    <nav className="tabbar">
      {tabs.map((t) => (
        <button
          key={t.id}
          className={'tab' + (t.id === current ? ' on' : '')}
          onClick={() => go(t.id)}
        >
          <span className="tab-icon">{t.icon}</span>
          {t.label}
        </button>
      ))}
    </nav>
  )
}
