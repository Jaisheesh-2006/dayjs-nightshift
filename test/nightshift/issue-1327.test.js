// Written by Still Broken? from a reproducing test #1327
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

test('dayjs.tz with default timezone keeps the same day for endOf("day") and startOf("day")', () => {
  dayjs.tz.setDefault('America/Los_Angeles')
  assert.equal(
    dayjs.tz('2020-01-08T23:05:05-08:00').endOf('day').format(),
    '2020-01-08T23:59:59-08:00'
  )
  assert.equal(
    dayjs.tz('2020-01-08T23:05:05-08:00').startOf('day').format(),
    '2020-01-08T00:00:00-08:00'
  )
})
