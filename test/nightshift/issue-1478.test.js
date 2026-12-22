// Written by Still Broken? from a reproducing test #1478
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default
dayjs.extend(require('../../src/plugin/utc').default)

test('dayjs.utc(datestring) gives the date in the string as UTC', () => {
  const datestring = '2021-05-18 10:30'
  const parsed = dayjs.utc(datestring)
  const asUtc = new Date(`${datestring.replace(' ', 'T')}:00Z`)
  assert.equal(parsed.isUTC(), true)
  assert.equal(parsed.valueOf(), asUtc.getTime())
  assert.equal(parsed.hour(), asUtc.getUTCHours())
  assert.equal(parsed.minute(), asUtc.getUTCMinutes())
  assert.equal(parsed.date(), asUtc.getUTCDate())
  assert.equal(parsed.toDate().getUTCHours(), asUtc.getUTCHours())
  assert.equal(parsed.utcOffset(), asUtc.getTimezoneOffset() * 0)
  assert.equal(dayjs.utc('datestring').isUTC(), true)
})
