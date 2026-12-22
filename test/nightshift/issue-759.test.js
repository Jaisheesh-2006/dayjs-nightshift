// Written by Still Broken? from a reproducing test #759
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

// Runs in Etc/GMT-9, the zone of the verdict. Jest gives tests a copy of process,
// so TZ is set on the real one and put back after this file.
const zoneProcess = require('module').createRequire(__filename)('process')

const savedZone = {}

beforeAll(() => {
  savedZone.tz = zoneProcess.env.TZ
  savedZone.resolved = Intl.DateTimeFormat().resolvedOptions().timeZone
  zoneProcess.env.TZ = 'Etc/GMT-9'
})

afterAll(() => {
  zoneProcess.env.TZ = savedZone.tz === undefined ? savedZone.resolved : savedZone.tz
  if (savedZone.tz === undefined) delete zoneProcess.env.TZ
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default

test('milliseconds of the Date for 1575441029123 survive a format and parse round trip', () => {
  const fromDate = dayjs(new Date(1575441029123))
  const fromNumber = dayjs(1575441029123)
  assert.equal(fromDate.format('SSS'), '123')
  assert.equal(fromDate.format('SSS'), fromNumber.format('SSS'))

  const text = fromDate.format('YYYY-MM-DD HH:mm:ss.SSS')
  const reparsed = dayjs(text)
  assert.equal(reparsed.format('SSS'), '123')
  assert.equal(reparsed.millisecond(), 123)
  assert.equal(reparsed.valueOf(), 1575441029123)

  const twoDigits = dayjs(text.slice(0, -1))
  assert.equal(twoDigits.format('SSS'), '120')
  assert.equal(twoDigits.valueOf(), 1575441029120)

  const oneDigit = dayjs(text.slice(0, -2))
  assert.equal(oneDigit.format('SSS'), '100')
  assert.equal(oneDigit.valueOf(), 1575441029100)
})
