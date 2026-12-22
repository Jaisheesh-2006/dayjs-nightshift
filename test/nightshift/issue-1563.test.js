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
const dayjs = require('../../src').default

dayjs.extend(require('../../src/plugin/utc').default)
dayjs.extend(require('../../src/plugin/timezone').default)

test('tz date keeps the day of month when adding 3 months', () => {
  test.mock.timers.enable({ apis: ['Date'], now: new Date('2021-07-03T15:00:00Z') })
  dayjs.tz.setDefault('Australia/Sydney')

  const today = dayjs().tz()
  assert.equal(today.format('YYYY-MM-DD'), '2021-07-04')

  const added = today.add(3, 'month')
  assert.equal(added.date(), 4)
  assert.equal(added.month(), 9)
  assert.equal(added.format('YYYY-MM-DD'), '2021-10-04')
})
