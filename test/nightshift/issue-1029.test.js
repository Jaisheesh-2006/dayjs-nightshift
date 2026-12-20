// Written by Still Broken? from a reproducing test #1029
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

// Runs in Europe/Berlin, the zone of the verdict. Jest gives tests a copy of process,
// so TZ is set on the real one and put back after this file.
const zoneProcess = require('module').createRequire(__filename)('process')

const savedZone = {}

beforeAll(() => {
  savedZone.tz = zoneProcess.env.TZ
  savedZone.resolved = Intl.DateTimeFormat().resolvedOptions().timeZone
  zoneProcess.env.TZ = 'Europe/Berlin'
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

const NY = 'America/New_York'

test('dayjs.tz handles DST transitions in America/New_York regardless of system zone', () => {
  const cases = [
    // Spring Forward
    ['2012-03-11 01:59:59', '2012-03-11T01:59:59-05:00', -300],
    ['2012-03-11 02:00:00', '2012-03-11T03:00:00-04:00', -240, 1331449200000],
    ['2012-03-11 02:59:59', '2012-03-11T03:59:59-04:00', -240, 1331452799000],
    ['2012-03-11 03:00:00', '2012-03-11T03:00:00-04:00', -240, 1331449200000],
    // Fall Back
    ['2012-11-04 00:59:59', '2012-11-04T00:59:59-04:00', -240, 1352005199000],
    ['2012-11-04 01:00:00', '2012-11-04T01:00:00-04:00', -240, 1352005200000],
    ['2012-11-04 01:59:59', '2012-11-04T01:59:59-04:00', -240, 1352008799000],
    ['2012-11-04 02:00:00', '2012-11-04T02:00:00-05:00', -300, 1352012400000]
  ]
  cases.forEach(([s, formatted, offset, value]) => {
    const d = dayjs.tz(s, NY)
    assert.equal(d.format(), formatted, s)
    assert.equal(d.utcOffset(), offset, s)
    if (value !== undefined) {
      assert.equal(d.valueOf(), value, s)
    }
  })
})
