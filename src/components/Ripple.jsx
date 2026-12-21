// 水纹扩散：几圈同心圆依次荡开。loop 为 true 时一直循环（过渡页用）
export default function Ripple({ loop, light }) {
  return (
    <div className={'ripple' + (loop ? ' loop' : '') + (light ? ' light' : '')} aria-hidden="true">
      <i /><i /><i /><i />
    </div>
  )
}
