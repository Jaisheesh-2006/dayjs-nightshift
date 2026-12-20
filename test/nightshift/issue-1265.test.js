// Written by Still Broken? from a reproducing test #1265
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default
dayjs.extend(require('../../src/plugin/utc').default)
dayjs.extend(require('../../src/plugin/timezone').default)

test('dayjs.tz keeps the date time of a string carrying the same offset', () => {
  assert.equal(
    dayjs.tz('2020-11-24T02:55:43+09:00', 'Asia/Tokyo').format(),
    '2020-11-24T02:55:43+09:00'
  )
})
