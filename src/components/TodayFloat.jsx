import { useRef, useState } from 'react'
import { tickets, getCourse } from '../data.js'
import TicketPopup from './TicketPopup.jsx'

// 今日预约悬浮提醒：可上下拖动，松手吸附左/右边缘；点击打开二维码
export default function TodayFloat() {
  const t = tickets.find((x) => x.date === '今日' && x.status === 'ok')
  const [pos, setPos] = useState({ side: 'right', y: 560 })
  const [drag, setDrag] = useState(null) // 拖动中的 { x, y }
  const [open, setOpen] = useState(false)
  const start = useRef(null)
  if (!t) return null

  const down = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    const box = e.currentTarget.parentElement.getBoundingClientRect()
    start.current = { px: e.clientX, py: e.clientY, box, moved: false }
  }
  const move = (e) => {
    const s = start.current
    if (!s) return
    if (Math.abs(e.clientX - s.px) + Math.abs(e.clientY - s.py) > 5) s.moved = true
    if (s.moved) setDrag({ x: e.clientX - s.box.left, y: e.clientY - s.box.top })
  }
  const up = () => {
    const s = start.current
    start.current = null
    if (!s) return
    if (!s.moved) return setOpen(true)
    const y = Math.min(Math.max(drag.y - 28, 70), s.box.height - 150)
    setPos({ side: drag.x < s.box.width / 2 ? 'left' : 'right', y })
    setDrag(null)
  }

  const c = getCourse(t.course)
  const style = drag
    ? { left: drag.x - 34, top: drag.y - 28, transition: 'none' }
    : { [pos.side]: 0, top: pos.y }
  return (
    <>
      <div
        className={'float ' + (drag ? 'dragging' : pos.side)}
        style={style}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
      >
        <small>今日</small>
        <b>{t.time.split('–')[0]}</b>
        <span>{c.name.slice(-2)}</span>
        <i>凭证</i>
      </div>
      {open && <TicketPopup t={t} onClose={() => setOpen(false)} />}
    </>
  )
}
