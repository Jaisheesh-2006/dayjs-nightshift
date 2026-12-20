// Written by Still Broken? from a reproducing test #1001
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

// Runs in America/Vancouver, the zone of the verdict. Jest gives tests a copy of process,
// so TZ is set on the real one and put back after this file.
const zoneProcess = require('module').createRequire(__filename)('process')

const savedZone = {}

beforeAll(() => {
  savedZone.tz = zoneProcess.env.TZ
  savedZone.resolved = Intl.DateTimeFormat().resolvedOptions().timeZone
  zoneProcess.env.TZ = 'America/Vancouver'
})

afterAll(() => {
  zoneProcess.env.TZ = savedZone.tz === undefined ? savedZone.resolved : savedZone.tz
  if (savedZone.tz === undefined) delete zoneProcess.env.TZ
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default
dayjs.extend(require('../../src/plugin/utc').default)
dayjs.extend(require('../../src/plugin/timezone').default)

test('dayjs.tz(...).set hour/minute on a DST-change day matches moment-timezone', () => {
  const timezone = 'America/Vancouver'
  const currentDate = new Date('2020-03-08T12:00-07:00')
  const nowDayJs = dayjs(currentDate)
  assert.equal(nowDayJs.valueOf(), 1583694000000)

  const plainDate = currentDate.toISOString().slice(0, 10)
  const dlDayJs = dayjs.tz(plainDate, timezone).set('hour', 12).set('minute', 30)
  assert.equal(dlDayJs.format(), '2020-03-08T12:30:00-07:00')
})
