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

test('dayjs.tz().diff() gives the same whole days whatever the local zone', () => {
  dayjs.tz.setDefault('America/New_York')

  const startDate = dayjs.tz('2020-10-01')
  const endDate = dayjs.tz('2020-10-30')
  assert.equal(startDate.toISOString(), '2020-10-01T04:00:00.000Z')
  assert.equal(endDate.toISOString(), '2020-10-30T04:00:00.000Z')
  assert.equal(endDate.diff(startDate, 'day'), 29)

  // Same call and zone, but the range crosses 1 Nov 2020, when a local zone
  // such as America/New_York changes its clock: the day count must stay a
  // whole-day count of the calendar dates.
  const lateEnd = dayjs.tz('2020-11-30')
  assert.equal(lateEnd.diff(startDate, 'day'), 60)
  assert.equal(startDate.diff(lateEnd, 'day'), -60)

  const beforeChange = dayjs.tz('2020-10-30')
  const afterChange = dayjs.tz('2020-11-02')
  assert.equal(afterChange.diff(beforeChange, 'day'), 3)
  assert.equal(beforeChange.diff(afterChange, 'day'), -3)

  dayjs.tz.setDefault()
})
