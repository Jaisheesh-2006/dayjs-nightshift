// Written by Still Broken? from a reproducing test #1224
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

test('dayjs.tz diff in days does not depend on the local time zone', () => {
  dayjs.tz.setDefault('America/New_York')

  const startDate = dayjs.tz('2020-10-01')
  const endDate = dayjs.tz('2020-10-30')

  assert.equal(startDate.toISOString(), '2020-10-01T04:00:00.000Z')
  assert.equal(endDate.toISOString(), '2020-10-30T04:00:00.000Z')
  assert.equal(endDate.diff(startDate, 'day'), 29)
})
