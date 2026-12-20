// Written by Still Broken? from a reproducing test #2564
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

test('dayjs.tz(...).add(1, "month") keeps the day of the month (#2564)', () => {
  dayjs.tz.setDefault('UTC')
  assert.equal(
    dayjs.tz('2024-01-15').add(1, 'month').toISOString(),
    '2024-02-15T00:00:00.000Z'
  )
})
