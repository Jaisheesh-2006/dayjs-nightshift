// Written by Still Broken? from a reproducing test #1469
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

test('dayjs.tz(...).startOf("month") ignores a DST change inside the month, like dayjs.utc', () => {
  const today = '2021-03-01'
  const isoDate01 = dayjs.utc(today).startOf('month').toISOString()
  const isoDate02 = dayjs.tz(today, 'UTC').startOf('month').toISOString()
  assert.equal(isoDate01, '2021-03-01T00:00:00.000Z')
  assert.equal(isoDate02, '2021-03-01T00:00:00.000Z')

  // Europe/Paris is UTC+1 on 2021-03-01 and UTC+2 on 2021-03-31 (DST began 2021-03-28).
  // Midnight 2021-03-01 in Paris is 2021-02-28T23:00:00.000Z.
  const paris = dayjs.tz('2021-03-31 12:00:00', 'Europe/Paris').startOf('month')
  assert.equal(paris.toISOString(), '2021-02-28T23:00:00.000Z')
})
