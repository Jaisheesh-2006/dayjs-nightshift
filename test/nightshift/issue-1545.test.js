// Written by Still Broken? from a reproducing test #1545
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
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

test('relativeTime with custom thresholds renders 30 seconds ago as "less than a minute ago"', () => {
  const now = dayjs(1600000000000)
  const past = dayjs(1600000000000 - 30000)
  let result
  try {
    result = past.from(now)
  } catch (e) {
    result = `threw: ${e.message}`
  }
  assert.equal(result, 'less than a minute ago')
})
