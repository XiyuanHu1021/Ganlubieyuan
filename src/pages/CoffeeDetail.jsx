import { useRef, useState } from 'react'
import NavBack from '../components/NavBack.jsx'
import { getSpace } from '../data.js'
import { go } from '../router.js'

const sections = ['活动简介', '预约及前往', '自助引导', '居家练习']
const venues = ['四间房', '服务中心']

function CoffeeMap() {
  return (
    <figure className="coffee-map">
      <svg viewBox="0 0 320 156" aria-hidden="true">
        <path className="coffee-map-lines" d="M24 24H296V132H24Z M24 79H296 M119 24V79 M216 79V132 M119 52H216V79" />
        <path className="coffee-map-path" d="M93 52H160V104H242" />
        <circle className="coffee-beacon" cx="93" cy="52" r="9" />
        <circle className="coffee-beacon" cx="242" cy="104" r="9" />
        <circle className="coffee-pin" cx="93" cy="52" r="4" />
        <circle className="coffee-pin" cx="242" cy="104" r="4" />
        <text x="82" y="56" textAnchor="end">四间房</text>
        <text x="230" y="109" textAnchor="end">服务中心</text>
      </svg>
      <figcaption className="muted">四间房 · 服务中心（位置示意）</figcaption>
    </figure>
  )
}

export default function CoffeeDetail({ course }) {
  const photos = [course.hero, getSpace('beilou').img]
  const [section, setSection] = useState(sections[0])
  const [photoIndex, setPhotoIndex] = useState(0)
  const [selected, setSelected] = useState(null)
  const [booked, setBooked] = useState({})
  const [checked, setChecked] = useState(false)
  const rail = useRef(null)

  const movePhoto = (index) => {
    const el = rail.current
    el.scrollTo({ left: index * el.clientWidth })
  }

  return (
    <div className="coffee-detail">
      <div className="coffee-cover">
        <div className="coffee-photos" ref={rail} onScroll={(event) => {
          const el = event.currentTarget
          setPhotoIndex(Math.round(el.scrollLeft / el.clientWidth))
        }}>
          {photos.map((photo, index) => (
            <img key={photo} src={photo} alt={index === 0 ? '手冲咖啡' : '甘露别院景致'} />
          ))}
        </div>
        <NavBack light />
        <div className="coffee-photo-controls" role="group" aria-label="切换照片">
          {photos.map((photo, index) => (
            <button key={photo} type="button" aria-label={`第 ${index + 1} 张照片`}
              aria-pressed={photoIndex === index} onClick={() => movePhoto(index)} />
          ))}
        </div>
      </div>

      <div className="pad coffee-content">
        <div className="detail-title-row">
          <h1 className="center-title">{course.name}</h1>
          <button type="button" className="btn small" onClick={() => go('booking', course.id)}>立即预约</button>
        </div>
        <div className="coffee-tabs" role="group" aria-label="活动详情">
          {sections.map((label) => (
            <button key={label} type="button" aria-pressed={section === label} onClick={() => setSection(label)}>
              {label}
            </button>
          ))}
        </div>

        {section === '活动简介' && (
          <p className="body">从磨豆、闻香到慢慢注水，用一杯手冲咖啡练习把注意力带回当下。听水落在滤杯里的声音，感受杯子的温度，再小口品尝咖啡从热到温的变化。没有手冲经验也可以参加，按自己的节奏来就好。</p>
        )}

        {section === '预约及前往' && (
          <>
            <CoffeeMap />
            <h2 className="h2">选择今日场次</h2>
            <div className="grid2 tight">
              {course.sessions.map((session, index) => (
                <button key={session.time} type="button" className={'slot' + (session.full ? ' full' : '')}
                  onClick={() => setSelected({ session, venue: venues[index] })}
                  disabled={Boolean(booked[session.time])}>
                  <b>{session.time}</b>
                  <small>{venues[index]}</small>
                  <small>{booked[session.time] ?? session.left}</small>
                </button>
              ))}
            </div>
            <h2 className="h2">预约规则与须知</h2>
            <p className="body">{course.rule} 请按所选场次的地点前往。</p>
          </>
        )}

        {section === '自助引导' && (
          <>
            <p className="body">准备滤杯、咖啡粉和热水。注水前，先停下来闻一闻干粉的香气。缓慢注水，听水滴落下，再留意第一口咖啡的温度和味道。</p>
            <div className="audio">▷ <span>{course.audio}</span></div>
            <figure className="coffee-video">
              <img src={course.hero} alt="手冲咖啡跟练视频封面" />
              <span aria-hidden="true">▷</span>
              <figcaption className="body">手冲咖啡跟练 · 视频预览</figcaption>
            </figure>
          </>
        )}

        {section === '居家练习' && (
          <div className="coffee-checkin">
            <p className="eyebrow">今日练习</p>
            <h2 className="h2">专心喝一杯</h2>
            <p className="body">泡一杯咖啡或你喜欢的热饮。先放下手机，闻一闻香气，再慢慢喝前三口，留意每一口的温度与余味。</p>
            <button type="button" className="btn block" disabled={checked} onClick={() => setChecked(true)}>
              {checked ? '今日已打卡 ✓' : '完成练习 · 打卡'}
            </button>
            {checked && <p className="muted" role="status">已记录今天的居家练习。</p>}
          </div>
        )}
      </div>

      {selected && (
        <div className="sheet-bg" onClick={() => setSelected(null)}>
          <div className="sheet" role="dialog" aria-modal="true" aria-labelledby="coffee-booking-title" onClick={(event) => event.stopPropagation()}>
            <h3 id="coffee-booking-title">{selected.session.full ? '加入候补' : '确认预约'}</h3>
            <p className="body">{course.name} · {selected.venue}<br />今日 {selected.session.time}</p>
            <p className="body">{selected.session.left}</p>
            <button type="button" className="btn block" onClick={() => {
              setBooked({ ...booked, [selected.session.time]: selected.session.full ? '已加入候补' : '已预约' })
              setSelected(null)
            }}>{selected.session.full ? '确认候补' : '确认预约 · 本人'}</button>
            <button type="button" className="btn ghost-dark block" onClick={() => setSelected(null)}>再想想</button>
          </div>
        </div>
      )}
    </div>
  )
}
