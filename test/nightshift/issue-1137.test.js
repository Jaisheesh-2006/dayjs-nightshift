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

test('humanize keeps the exact number of months for long durations', () => {
  test.mock.timers.enable({ apis: ['Date'], now: new Date('2020-10-15T12:00:00Z') });
  [36, 37, 38, 9999].forEach((months) => {
    const text = dayjs.duration(months, 'month').humanize()
    assert.equal(parseInt(text, 10), months)
  })
})
