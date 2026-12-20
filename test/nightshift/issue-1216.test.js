// Written by Still Broken? from a reproducing test #1216
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

// Runs in America/Los_Angeles, the zone of the verdict. Jest gives tests a copy of process,
// so TZ is set on the real one and put back after this file.
const zoneProcess = require('module').createRequire(__filename)('process')

const savedZone = {}

beforeAll(() => {
  savedZone.tz = zoneProcess.env.TZ
  savedZone.resolved = Intl.DateTimeFormat().resolvedOptions().timeZone
  zoneProcess.env.TZ = 'America/Los_Angeles'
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

test('America/Los_Angeles is -07:00 on 2020-08-01 for every input form', () => {
  assert.equal(
    dayjs.tz(1596265200000, 'America/Los_Angeles').format(),
    '2020-08-01T00:00:00-07:00'
  )
  assert.equal(
    dayjs.tz('2020-08-01', 'America/Los_Angeles').format(),
    '2020-08-01T00:00:00-07:00'
  )
  assert.equal(
    dayjs('2020-08-01').tz('America/Los_Angeles').format(),
    '2020-08-01T00:00:00-07:00'
  )
  assert.equal(
    dayjs('2020-08-01').tz('America/Los_Angeles').utcOffset() / 60,
    -7
  )
})
