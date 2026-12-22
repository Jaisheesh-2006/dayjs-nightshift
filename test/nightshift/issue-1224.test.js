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

test('dayjs.tz().diff() in days does not depend on the local zone', () => {
  dayjs.tz.setDefault('America/New_York')

  // The issue's own call.
  const startDate = dayjs.tz('2020-10-01')
  const endDate = dayjs.tz('2020-10-30')
  assert.equal(startDate.toISOString(), '2020-10-01T04:00:00.000Z')
  assert.equal(endDate.toISOString(), '2020-10-30T04:00:00.000Z')
  assert.equal(endDate.diff(startDate, 'day'), 29)

  // The same 29-day span, one day later, so that a local zone which changes its
  // clock on 1 Nov 2020 sits between the dates: the result must still be 29.
  const shiftedStart = dayjs.tz('2020-10-31')
  const shiftedEnd = dayjs.tz('2020-11-29')
  assert.equal(shiftedEnd.diff(shiftedStart, 'day'), 29)

  dayjs.tz.setDefault()
})
