import test from 'node:test'
import assert from 'node:assert/strict'
import { holidays } from './holidays.mjs'

const name = date => holidays(+date.slice(0, 4)).find(x => x.date === date)?.name

test('2026年の祝日は18日', () => assert.equal(holidays(2026).length, 18))
test('憲法記念日が日曜日なら、振替休日は5月6日', () => assert.equal(name('2026-05-06'), '振替休日'))
test('敬老の日と秋分の日にはさまれた日も休み', () => assert.equal(name('2026-09-22'), '国民の休日'))
test('月曜日に決まっている祝日', () => {
  assert.equal(name('2026-01-12'), '成人の日')
  assert.equal(name('2026-10-12'), 'スポーツの日')
})
test('対象外の年は計算しない', () => assert.throws(() => holidays(2021), RangeError))
