// Written by Still Broken? from a reproducing test #1390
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

test('format("Y") returns the year instead of the timezone offset', () => {
  test.mock.timers.enable({ apis: ['Date'], now: new Date('2021-03-15T12:00:00Z') })
  assert.equal(dayjs().format('Y'), '2021')
})
