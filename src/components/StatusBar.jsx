// 模拟手机状态栏 + 微信小程序右上角胶囊
export default function StatusBar({ dark, solid }) {
  return (
    <div className={'statusbar' + (dark ? ' dark' : '') + (solid ? ' solid' : '')}>
      <span>9:41</span>
      <span className="capsule">
        <span>···</span>
        <i />
        <span>◉</span>
      </span>
    </div>
  )
}
