import { back } from '../router.js'

export default function NavBack({ title, light }) {
  return (
    <div className={'navback' + (light ? ' light' : '')}>
      <button onClick={back}>‹</button>
      {title && <span>{title}</span>}
    </div>
  )
}
