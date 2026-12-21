// Written by Still Broken? from a reproducing test #1563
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

test.mock.timers.enable({ apis: ['Date'], now: new Date('2021-07-04T02:00:00Z') })

const dayjs = require('../../src').default
const utc = require('../../src/plugin/utc').default
const timezone = require('../../src/plugin/timezone').default

dayjs.extend(utc)
dayjs.extend(timezone)

test('tz add(3, month) keeps the day of month (4th of July -> 4th of October)', () => {
  dayjs.tz.setDefault('Australia/Sydney')

  const today = dayjs().tz()
  assert.equal(today.format('YYYY-MM-DD'), '2021-07-04')

  const later = today.add(3, 'month')
  assert.equal(later.date(), 4)
  assert.equal(later.month(), 9)
  assert.equal(later.format('YYYY-MM-DD'), '2021-10-04')
})
