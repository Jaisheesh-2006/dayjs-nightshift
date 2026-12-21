// Written by Still Broken? from a reproducing test #854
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
require('../../src/locale/de')
require('../../src/locale/de-ch')
require('../../src/locale/it')
require('../../src/locale/it-ch')
require('../../src/locale/ar')
require('../../src/locale/ar-ly')
require('../../src/locale/lv')
require('../../src/locale/mr')
require('../../src/locale/sl')

dayjs.extend(require('../../src/plugin/relativeTime').default)

test('dayjs().locale(x).add(3, "day").fromNow() is ok, not throws, for every listed locale', () => {
  test.mock.timers.enable({ apis: ['Date'], now: new Date('2020-03-10T12:00:00Z') })
  const names = ['de', 'de-ch', 'it', 'it-ch', 'ar', 'ar-ly', 'lv', 'mr', 'sl']
  const expected = {}
  const actual = {}
  names.forEach((name) => {
    expected[name] = 'ok'
    try {
      dayjs().locale(name).add(3, 'day').fromNow()
      actual[name] = 'ok'
    } catch (e) {
      actual[name] = 'throws'
    }
  })
  assert.deepEqual(actual, expected)
})
