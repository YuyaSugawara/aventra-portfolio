// 日本の祝日を、祝日法の決まりから計算します（2022年から2099年まで）。
// Japanese public holidays, worked out from the rules of the holiday law (2022 to 2099).
const DAY = 864e5
const at = (y, m, d) => Date.UTC(y, m - 1, d) / DAY
const weekday = n => new Date(n * DAY).getUTCDay()
const text = n => new Date(n * DAY).toISOString().slice(0, 10)

export function holidays(year) {
  if (!Number.isInteger(year) || year < 2022 || year > 2099) throw new RangeError('2022 to 2099')
  // 第n月曜日 / the nth Monday
  const monday = (m, n) => at(year, m, 1) + (8 - weekday(at(year, m, 1))) % 7 + (n - 1) * 7
  // 春分と秋分の日付の近似式 / approximation for the equinoxes
  const equinox = base => Math.floor(base + 0.242194 * (year - 1980) - Math.floor((year - 1980) / 4))
  const list = [
    [at(year, 1, 1), '元日'], [monday(1, 2), '成人の日'], [at(year, 2, 11), '建国記念の日'], [at(year, 2, 23), '天皇誕生日'],
    [at(year, 3, equinox(20.8431)), '春分の日'], [at(year, 4, 29), '昭和の日'], [at(year, 5, 3), '憲法記念日'],
    [at(year, 5, 4), 'みどりの日'], [at(year, 5, 5), 'こどもの日'], [monday(7, 3), '海の日'], [at(year, 8, 11), '山の日'],
    [monday(9, 3), '敬老の日'], [at(year, 9, equinox(23.2488)), '秋分の日'], [monday(10, 2), 'スポーツの日'],
    [at(year, 11, 3), '文化の日'], [at(year, 11, 23), '勤労感謝の日']
  ]
  const days = new Map(list)
  // 日曜日と重なった祝日は、次の祝日でない日が休みになる / a holiday on a Sunday moves on
  for (const [n] of list) if (weekday(n) === 0) {
    let next = n + 1
    while (days.has(next)) next++
    days.set(next, '振替休日')
  }
  // 祝日にはさまれた日も休みになる / a day between two holidays is off as well
  const named = new Set(list.map(([n]) => n))
  for (const n of named) if (named.has(n + 2) && !days.has(n + 1)) days.set(n + 1, '国民の休日')
  return [...days].sort((a, b) => a[0] - b[0]).map(([n, name]) => ({ date: text(n), name }))
}
