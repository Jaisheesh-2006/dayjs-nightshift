// Written by Still Broken? from a reproducing test #1137
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default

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

dayjs.extend(require('../../src/plugin/relativeTime').default, config)
dayjs.extend(require('../../src/plugin/duration').default)

test('relativeTime humanizes durations with the exact amount of months', () => {
  const months = n => parseInt(dayjs.duration(n, 'month').humanize(), 10)
  assert.equal(months(36), 36)
  assert.equal(months(37), 37)
  assert.equal(months(38), 38)
  assert.equal(months(9999), 9999)
})
