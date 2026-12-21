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

// 收藏的生活练习（按练习内容 task 作为 id）
let favs = new Set([])
export function toggleFav(id) {
  favs = new Set(favs)
  favs.has(id) ? favs.delete(id) : favs.add(id)
  subs.forEach((f) => f())
}
export function useFavs() {
  return useSyncExternalStore(
    (f) => (subs.add(f), () => subs.delete(f)),
    () => favs,
  )
}

// 生活练习完成后得到的禅语卡
let practiceCards = []
export function addPracticeCard(card) {
  practiceCards = [card, ...practiceCards]
  subs.forEach((f) => f())
}
export function usePracticeCards() {
  return useSyncExternalStore(
    (f) => (subs.add(f), () => subs.delete(f)),
    () => practiceCards,
  )
}
