// 進行表の「いま何をしていて、あと何分か」を出す。
// items: [{ title: 'あいさつ', minutes: 5 }, ...]   elapsed: 開始からの秒数

export function now(items, elapsed) {
  let start = 0

  for (let i = 0; i < items.length; i++) {
    const end = start + items[i].minutes * 60
    if (elapsed < end) {
      return {
        title: items[i].title,
        left: Math.ceil(end - elapsed),
        next: items[i + 1]?.title ?? null
      }
    }
    start = end
  }

  // 全部終わったあとは、どれだけ過ぎたかを返す
  return { title: null, left: 0, next: null, over: Math.floor(elapsed - start) }
}

export function clock(sec) {
  const m = Math.floor(sec / 60)
  const s = String(sec % 60).padStart(2, '0')
  return `${m}:${s}`
}
