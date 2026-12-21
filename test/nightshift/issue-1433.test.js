// Written by Still Broken? from a reproducing test #1433
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

// Runs in Etc/GMT+4, the zone of the verdict. Jest gives tests a copy of process,
// so TZ is set on the real one and put back after this file.
const zoneProcess = require('module').createRequire(__filename)('process')

const savedZone = {}

beforeAll(() => {
  savedZone.tz = zoneProcess.env.TZ
  savedZone.resolved = Intl.DateTimeFormat().resolvedOptions().timeZone
  zoneProcess.env.TZ = 'Etc/GMT+4'
})

afterAll(() => {
  zoneProcess.env.TZ = savedZone.tz === undefined ? savedZone.resolved : savedZone.tz
  if (savedZone.tz === undefined) delete zoneProcess.env.TZ
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default
dayjs.extend(require('../../src/plugin/duration').default)

test('March 29th, 2020 to March 28th, 2021 is less than 12 months and 0 years', () => {
  const lockdown = dayjs('2020-03-29T00:00:00.000')
  const currentDate = dayjs('2021-03-28T01:04:05.709')
  const diffDuration = dayjs.duration(currentDate.diff(lockdown))

  assert.equal(diffDuration.years(), 0)
  assert.ok(diffDuration.months() < 12, `months() was ${diffDuration.months()}`)
})
