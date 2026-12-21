import { spaces } from '../data.js'
import { go } from '../router.js'

// 空间导览：示意地图（之后可换成真实平面图），点地图上的点或下方列表 → 空间介绍
export default function MapPage() {
  return (
    <div className="pad">
      <h1 className="page-title">空间导览<small>Spaces</small></h1>
      <div className="map">
        <svg viewBox="0 0 358 380" width="350" height="380">
          <rect x="0" y="0" width="358" height="380" fill="#ecebe6" />
          <path d="M0 230 C 90 210, 200 260, 358 230 L358 260 C 200 290, 90 240, 0 260Z" fill="#dfe2df" />
          <rect x="70" y="80" width="110" height="80" fill="#f6f5f1" />
          <rect x="140" y="15" width="90" height="50" fill="#f6f5f1" />
          <rect x="200" y="170" width="110" height="36" fill="#f6f5f1" />
          <rect x="40" y="250" width="110" height="60" fill="#f6f5f1" />
          <rect x="220" y="290" width="100" height="60" fill="#f6f5f1" />
          <rect x="250" y="70" width="90" height="56" fill="#f6f5f1" />
          <rect x="15" y="170" width="80" height="50" fill="#f6f5f1" />
          <rect x="60" y="330" width="110" height="40" fill="#ecebe6" stroke="#1a1a1a33" strokeDasharray="2 3" />
          <path d="M180 365 L180 300 L130 200 L180 70" stroke="#1a1a1a55" strokeDasharray="4 4" fill="none" />
        </svg>
        {spaces.map((s) => (
          <button
            key={s.id}
            className="pin"
            style={{ left: s.pos.x, top: s.pos.y }}
            onClick={() => go('space', s.id)}
          >
            <i />
            {s.name}
          </button>
        ))}
      </div>
      <div className="list">
        {spaces.map((s) => (
          <button key={s.id} className="list-row" onClick={() => go('space', s.id)}>
            <span>{s.name}</span>
            <span className="muted">›</span>
          </button>
        ))}
      </div>
    </div>
  )
}
