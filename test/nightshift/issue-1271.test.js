// Written by Still Broken? from a reproducing test #1271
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
const utc = require('../../src/plugin/utc').default
const tz = require('../../src/plugin/timezone').default

dayjs.extend(utc)
dayjs.extend(tz)

test('adding days across the Europe/London DST change keeps local midnight', () => {
  const date1 = dayjs.tz('2020-10-24', 'Europe/London').add(2, 'day').toISOString()
  const date2 = dayjs.tz('2020-10-26', 'Europe/London').toISOString()

  assert.equal(date2, '2020-10-26T00:00:00.000Z')
  assert.equal(date1, date2)
})
