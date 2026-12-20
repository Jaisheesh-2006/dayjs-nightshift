// Written by Still Broken? from a reproducing test #1408
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default
dayjs.extend(require('../../src/plugin/utc').default)
dayjs.extend(require('../../src/plugin/timezone').default)

test('tz with keepLocalTime true retains the original hour and applies the new offset', () => {
  const date = dayjs('2021-03-17T09:00:00Z').utcOffset(-240)
  assert.equal(date.format('HH:mm DD MMM YY Z'), '05:00 17 Mar 21 -04:00')
  const kept = date.tz('Etc/GMT-6', true)
  assert.equal(kept.format('HH:mm DD MMM YY Z'), '05:00 17 Mar 21 +06:00')
})
