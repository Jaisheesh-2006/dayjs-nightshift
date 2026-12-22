// Written by Still Broken? from a reproducing test #1269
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
const minMax = require('../../src/plugin/minMax').default

test('dayjs.max and dayjs.min return a dayjs instance for spread and array', () => {
  test.mock.timers.enable({ apis: ['Date'], now: new Date('2020-10-15T12:00:00Z') })
  dayjs.extend(minMax)
  const dates = [dayjs()];

  ['max', 'min'].forEach((name) => {
    const fromArray = dayjs[name](dates)
    const fromSpread = dayjs[name](...dates)
    assert.notEqual(fromArray, null)
    assert.notEqual(fromSpread, null)
    assert.equal(dayjs.isDayjs(fromArray), true)
    assert.equal(dayjs.isDayjs(fromSpread), true)
    assert.equal(fromSpread.isSame(fromArray), true)
  })
})
