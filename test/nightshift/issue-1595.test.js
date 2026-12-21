// Written by Still Broken? from a reproducing test #1595
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default
const relativeTime = require('../../src/plugin/relativeTime').default

test('relativeTime custom thresholds and rounding give "in 10 seconds"', () => {
  const config = {
    thresholds: [
      { l: 's', r: 1, d: 'second' },
      { l: 'm', r: 89 },
      { l: 'mm', r: 59, d: 'minute' },
      { l: 'h', r: 89 },
      { l: 'hh', r: 23, d: 'hour' },
      { l: 'd', r: 35 },
      { l: 'dd', r: 29, d: 'day' },
      { l: 'M', r: 1 },
      { l: 'MM', r: 11, d: 'month' },
      { l: 'y' },
      { l: 'yy', d: 'year' }
    ],
    rounding: Math.floor
  }
  dayjs.extend(relativeTime, config)

  const base = dayjs('2021-08-01T12:00:00Z')
  const target = base.add(10, 's')
  assert.equal(target.from(base), 'in 10 seconds')
})
