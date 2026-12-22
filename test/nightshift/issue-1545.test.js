// Written by Still Broken? from a reproducing test #1545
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
const relativeTime = require('../../src/plugin/relativeTime').default

dayjs.extend(relativeTime, {
  thresholds: [
    { l: 's', r: 1 },
    { l: 'ss', r: 59, d: 'second' },
    { l: 'm', r: 1 },
    { l: 'mm', r: 120, d: 'minute' },
    { l: 'h', r: 1 },
    { l: 'hh', r: 23, d: 'hour' },
    { l: 'd', r: 1 },
    { l: 'dd', r: 29, d: 'day' },
    { l: 'M', r: 1 },
    { l: 'MM', r: 11, d: 'month' },
    { l: 'y' },
    { l: 'yy', d: 'year' }
  ]
})

test('fromNow(true) with custom thresholds does not throw "v is not a function"', () => {
  test.mock.timers.enable({ apis: ['Date'], now: new Date('2020-10-15T12:00:00Z') })
  const testDate = new Date().getTime() - 30000
  let result
  let errorMessage = ''
  try {
    result = dayjs(new Date(testDate)).fromNow(true)
  } catch (e) {
    errorMessage = e.message
  }
  assert.notEqual(errorMessage, 'v is not a function')
  assert.equal(errorMessage, '')
  assert.equal(typeof result, 'string')
})
