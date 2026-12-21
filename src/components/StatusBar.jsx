// 模拟手机状态栏 + 微信小程序右上角胶囊
export default function StatusBar({ dark }) {
  return (
    <div className={'statusbar' + (dark ? ' dark' : '')}>
      <span>9:41</span>
      <span className="capsule">
        <span>···</span>
        <i />
        <span>◉</span>
      </span>
    </div>
  )
}
