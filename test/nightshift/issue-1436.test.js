// Written by Still Broken? from a reproducing test #1436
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

test('dayjs.tz honours an offset written in the input string', () => {
  assert.equal(
    dayjs.tz('2021-03-31T00:00:00-0400', 'Etc/GMT+4').format(),
    '2021-03-31T00:00:00-04:00'
  )
  assert.equal(
    dayjs.tz('2021-03-31T00:00:00', 'Etc/GMT+4').format(),
    '2021-03-31T00:00:00-04:00'
  )
  assert.equal(
    dayjs.tz('2021-03-31T00:00:00+0800', 'Etc/GMT+4').format(),
    '2021-03-30T12:00:00-04:00'
  )
})
