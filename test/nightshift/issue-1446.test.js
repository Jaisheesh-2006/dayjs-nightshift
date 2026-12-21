// Written by Still Broken? from a reproducing test #1446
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
dayjs.extend(require('../../src/plugin/quarterOfYear').default)

test('d1.add(u1) is not Invalid Date when quarterOfYear is extended after duration', () => {
  const d1 = dayjs('2019-01-01T12:00:00.000Z')
  const u1 = dayjs.duration(10, 'days')
  const result = d1.add(u1)

  assert.notEqual(result.format(), 'Invalid Date')
  assert.equal(result.valueOf(), new Date('2019-01-11T07:00:00-05:00').getTime())
})
