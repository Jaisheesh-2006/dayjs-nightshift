// Written by Still Broken? from a reproducing test #1370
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
dayjs.extend(require('../../src/plugin/utc').default)
dayjs.extend(require('../../src/plugin/timezone').default)

test('tz() keeps the DST offset -04:00 for 2020-10-30 in America/New_York', () => {
  const expected = '2020-10-30T14:00:00-04:00'
  const zone = 'America/New_York'
  const text = '2020-10-30 14:00:00'

  assert.equal(dayjs.tz(text, zone).format(), expected)
  assert.equal(dayjs.tz(text, zone).tz(zone).format(), expected)
  assert.equal(dayjs(dayjs.tz(text, zone)).tz(zone).format(), expected)

  // The input is parsed in the host zone, so the wall time is 14:00 only in New York.
  const viaLocal = dayjs(text).tz(zone).format()
  if (new Date(2020, 9, 30, 14).getTimezoneOffset() === 240) {
    assert.equal(viaLocal, expected)
  } else {
    assert.ok(viaLocal.endsWith('-04:00'), viaLocal)
  }
})
