// Written by Still Broken? from a reproducing test #1469
const MockDate = require('mockdate')

const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1]),
  mock: {
    timers: {
      enable: ({ now = 0 } = {}) => MockDate.set(now),
      reset: () => MockDate.reset()
    }
  }
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default

dayjs.extend(require('../../src/plugin/utc').default)
dayjs.extend(require('../../src/plugin/timezone').default)

test('dayjs.tz(...).startOf("month") matches dayjs.utc(...).startOf("month")', () => {
  test.mock.timers.enable({ apis: ['Date'], now: new Date('2021-04-15T12:00:00Z') })
  const today = '2021-03-01'
  const isoDate01 = dayjs.utc(today).startOf('month').toISOString()
  const isoDate02 = dayjs.tz(today, 'UTC').startOf('month').toISOString()
  assert.equal(isoDate01, '2021-03-01T00:00:00.000Z')
  assert.equal(isoDate02, '2021-03-01T00:00:00.000Z')

  const fromDate = dayjs.tz(new Date('2021-03-01'), 'UTC').startOf('month').toISOString()
  assert.equal(fromDate, '2021-03-01T00:00:00.000Z')

  const lateMonth = dayjs.tz('2021-03-31 12:00:00', 'UTC').startOf('month').toISOString()
  assert.equal(lateMonth, '2021-03-01T00:00:00.000Z')

  const monthEnd = dayjs.tz('2021-03-01', 'UTC').endOf('month').toISOString()
  assert.equal(monthEnd, '2021-03-31T23:59:59.999Z')

  // New York is UTC-5 on 2021-03-01 (before DST starts on 2021-03-14)
  const ny = dayjs.tz('2021-03-31 12:00:00', 'America/New_York').startOf('month')
  assert.equal(ny.toISOString(), '2021-03-01T05:00:00.000Z')
})
