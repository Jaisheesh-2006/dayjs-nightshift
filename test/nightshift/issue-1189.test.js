// Written by Still Broken? from a reproducing test #1189
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default
const utc = require('../../src/plugin/utc').default
const timezone = require('../../src/plugin/timezone').default

dayjs.extend(utc)
dayjs.extend(timezone)

test('tz().isSame(..., "day") compares the whole day of that time zone', () => {
  assert.strictEqual(
    dayjs('2020-10-13T03:30:00.000Z').isSame('2020-10-12T04:53:43.427Z', 'day'),
    false
  )
  assert.strictEqual(
    dayjs('2020-10-13T03:30:00.000Z').tz('UTC').isSame('2020-10-12T04:53:43.427Z', 'day'),
    false
  )

  // 2020-11-01 in New York starts at 04:00Z (EDT) and the clock moves back at 06:00Z.
  // 12:00Z is 07:00 EST and 04:30Z is 00:30 EDT: the same New York day.
  const ny = dayjs('2020-11-01T12:00:00.000Z').tz('America/New_York')
  assert.strictEqual(ny.isSame('2020-11-01T04:30:00.000Z', 'day'), true)
})
