// 禅语卡片：竖排禅语 + 日期 + 空间名 + 朱印
export default function ZenCard({ quote, date, space, big }) {
  return (
    <div className={'zen' + (big ? ' big' : '')}>
      <p className="zen-quote">{quote}</p>
      <div className="zen-foot">
        <span className="seal">{space}</span>
        <small>{date}</small>
      </div>
    </div>
  )
}
