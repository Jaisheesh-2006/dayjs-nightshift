// Written by Still Broken? from a reproducing test #1272
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

// Runs in America/New_York, the zone of the verdict. Jest gives tests a copy of process,
// so TZ is set on the real one and put back after this file.
const zoneProcess = require('module').createRequire(__filename)('process')

const savedZone = {}

beforeAll(() => {
  savedZone.tz = zoneProcess.env.TZ
  savedZone.resolved = Intl.DateTimeFormat().resolvedOptions().timeZone
  zoneProcess.env.TZ = 'America/New_York'
})

afterAll(() => {
  zoneProcess.env.TZ = savedZone.tz === undefined ? savedZone.resolved : savedZone.tz
  if (savedZone.tz === undefined) delete zoneProcess.env.TZ
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default
const utc = require('../../src/plugin/utc').default
const timezone = require('../../src/plugin/timezone').default

dayjs.extend(utc)
dayjs.extend(timezone)

test('daysInMonth() is right for a April date with a timezone', () => {
  const base = dayjs(new Date(2020, 3, 1))
  assert.equal(base.tz().daysInMonth(), 30)

  const ny = base.tz('America/New_York')
  // The Date is built in the host zone, so the New York month is April or March.
  const expected = ny.format('YYYY-MM') === '2020-04' ? 30 : 31
  assert.equal(ny.daysInMonth(), expected)
})
