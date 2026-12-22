// Written by Still Broken? from a reproducing test #1274
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

// Runs in Etc/GMT+7, the zone of the verdict. Jest gives tests a copy of process,
// so TZ is set on the real one and put back after this file.
const zoneProcess = require('module').createRequire(__filename)('process')

const savedZone = {}

beforeAll(() => {
  savedZone.tz = zoneProcess.env.TZ
  savedZone.resolved = Intl.DateTimeFormat().resolvedOptions().timeZone
  zoneProcess.env.TZ = 'Etc/GMT+7'
})

afterAll(() => {
  zoneProcess.env.TZ = savedZone.tz === undefined ? savedZone.resolved : savedZone.tz
  if (savedZone.tz === undefined) delete zoneProcess.env.TZ
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default
const duration = require('../../src/plugin/duration').default

dayjs.extend(duration)

test('duration compares by milliseconds through valueOf', () => {
  const d1 = dayjs.duration(1, 'second')
  const d2 = dayjs.duration(2, 'second')
  assert.equal(d2 > d1, true)
  assert.equal(d1 < d2, true)
  assert.equal(d1.valueOf(), 1000)
  assert.equal(d2.valueOf(), 2000)
})
