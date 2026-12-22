// Written by Still Broken? from a reproducing test #1573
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

test('startOf("month") on a Europe/Berlin tz date keeps the timezone in toDate()', () => {
  const start = dayjs.tz('2020-11-02T00:00:00', 'Europe/Berlin').startOf('month')
  assert.deepEqual(start.toDate(), new Date('2020-10-31T23:00:00.000Z'))
})
