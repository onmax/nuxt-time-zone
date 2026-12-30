import assert from 'node:assert/strict'
import { test } from 'node:test'
import { formatWallClock } from '../../playground/app/utils/formatWallClock.ts'

void test('the clock and hour class share one formatter across each Madrid clock change', (t) => {
  const formatter = t.mock.method(Intl, 'DateTimeFormat')
  for (const [instant, wallClock] of [
    ['2026-03-29T00:59Z', '2026-03-29 01:59'],
    ['2026-03-29T01:00Z', '2026-03-29 03:00'],
    ['2026-10-25T00:59Z', '2026-10-25 02:59'],
    ['2026-10-25T01:00Z', '2026-10-25 02:00'],
  ] as const) {
    formatter.mock.resetCalls()
    assert.deepEqual(formatWallClock(new Date(instant), 'Europe/Madrid'), { wallClock, hour: wallClock.slice(11, 13) })
    assert.equal(formatter.mock.callCount(), 1)
  }
})
