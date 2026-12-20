// Written by Still Broken? from a reproducing test #1137
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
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

test('relativeTime humanizes long month durations with the exact month count', () => {
  const months = [36, 37, 38, 9999]
  const actual = months.map(m => parseInt(dayjs.duration(m, 'month').humanize(), 10))
  assert.deepEqual(actual, [36, 37, 38, 9999])
})
