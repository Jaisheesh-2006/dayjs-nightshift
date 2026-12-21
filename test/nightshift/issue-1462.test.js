// Written by Still Broken? from a reproducing test #1462
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

// Runs in Europe/Madrid, the zone of the verdict. Jest gives tests a copy of process,
// so TZ is set on the real one and put back after this file.
const zoneProcess = require('module').createRequire(__filename)('process')

const savedZone = {}

beforeAll(() => {
  savedZone.tz = zoneProcess.env.TZ
  savedZone.resolved = Intl.DateTimeFormat().resolvedOptions().timeZone
  zoneProcess.env.TZ = 'Europe/Madrid'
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

test('tz() to the same timezone keeps the offset', () => {
  assert.equal(
    dayjs.tz('2021-01-01', 'Europe/Madrid').format(),
    '2021-01-01T00:00:00+01:00'
  )
  assert.equal(
    dayjs.tz('2021-01-01', 'Europe/Madrid').tz('Europe/Madrid').format(),
    '2021-01-01T00:00:00+01:00'
  )
  assert.equal(
    dayjs.tz('2021-06-01', 'Europe/Madrid').format(),
    '2021-06-01T00:00:00+02:00'
  )
  assert.equal(
    dayjs.tz('2021-06-01', 'Europe/Madrid').tz('Europe/Madrid').format(),
    '2021-06-01T00:00:00+02:00'
  )
})
