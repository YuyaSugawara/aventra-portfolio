import test from 'node:test'
import assert from 'node:assert/strict'
import { now, clock } from './rundown.mjs'

const items = [
  { title: 'あいさつ', minutes: 5 },
  { title: 'ゲーム', minutes: 40 },
  { title: '質問コーナー', minutes: 15 }
]

test('始まってすぐ', () => {
  assert.deepEqual(now(items, 0), { title: 'あいさつ', left: 300, next: 'ゲーム' })
})

test('ちょうど切り替わる秒は、次の項目になる', () => {
  assert.equal(now(items, 299).title, 'あいさつ')
  assert.equal(now(items, 300).title, 'ゲーム')
})

test('最後の項目には次がない', () => {
  assert.equal(now(items, 50 * 60).next, null)
})

test('時間を過ぎたとき', () => {
  assert.equal(now(items, 3700).over, 100)
})

test('表示', () => {
  assert.equal(clock(65), '1:05')
  assert.equal(clock(9), '0:09')
})
