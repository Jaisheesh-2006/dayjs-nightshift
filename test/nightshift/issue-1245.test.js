// Written by Still Broken? from a reproducing test #1245
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

// Runs in Etc/GMT-1, the zone of the verdict. Jest gives tests a copy of process,
// so TZ is set on the real one and put back after this file.
const zoneProcess = require('module').createRequire(__filename)('process')

const savedZone = {}

beforeAll(() => {
  savedZone.tz = zoneProcess.env.TZ
  savedZone.resolved = Intl.DateTimeFormat().resolvedOptions().timeZone
  zoneProcess.env.TZ = 'Etc/GMT-1'
})

afterAll(() => {
  zoneProcess.env.TZ = savedZone.tz === undefined ? savedZone.resolved : savedZone.tz
  if (savedZone.tz === undefined) delete zoneProcess.env.TZ
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default

test('RFC2822 string with bad weekday and Feb 31 is invalid, like "dog"', () => {
  const d = dayjs('Zue, 31 Feb 2019 09:46:50 GMT+1')
  const d1 = dayjs('dog')

  assert.equal(d1.isValid(), false)
  assert.equal(d.isValid(), false)
  assert.equal(d.valueOf(), NaN)
  assert.equal(d.toString(), d1.toString())
  assert.throws(() => d.toISOString(), RangeError)
})
