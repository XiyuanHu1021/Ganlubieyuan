// 简单的全局状态：我的足迹（每个空间的打卡记录）
// 原型只存在内存里，刷新页面会回到示例数据。
import { useSyncExternalStore } from 'react'
import { quotes, sampleFootprints } from './data.js'

let footprints = { ...sampleFootprints }
const subs = new Set()

export function checkIn(spaceId) {
  const quote = quotes[Math.floor(Math.random() * quotes.length)]
  const card = { date: '今日', quote }
  footprints = { ...footprints, [spaceId]: [card, ...(footprints[spaceId] || [])] }
  subs.forEach((f) => f())
  return card
}

export function useFootprints() {
  return useSyncExternalStore(
    (f) => (subs.add(f), () => subs.delete(f)),
    () => footprints,
  )
}
