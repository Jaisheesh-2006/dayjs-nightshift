// Written by Still Broken? from a reproducing test #1137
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
const duration = require('../../src/plugin/duration').default

test('relativeTime humanize keeps the full number of months', () => {
  test.mock.timers.enable({ apis: ['Date'], now: new Date('2020-10-15T12:00:00Z') })
  const config = {
    thresholds: [
      { l: 's', r: 59, d: 'second' },
      { l: 'm', r: 59 },
      { l: 'mm', r: 59, d: 'minute' },
      { l: 'h', r: 23 },
      { l: 'hh', r: 23, d: 'hour' },
      { l: 'd', r: 29 },
      { l: 'dd', r: 29, d: 'day' },
      { l: 'M', r: 1 },
      { l: 'MM', r: 9999, d: 'month' }
    ]
  }
  dayjs.extend(relativeTime, config)
  dayjs.extend(duration)

  const months = [36, 37, 38, 9999]
  const result = months.map(m => Number.parseInt(dayjs.duration(m, 'month').humanize(), 10))
  assert.deepEqual(result, [36, 37, 38, 9999])
})
