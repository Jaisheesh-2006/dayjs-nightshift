// Written by Still Broken? from a reproducing test #1151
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

test('tz Europe/Berlin gives 14:17 and a +2h offset for 2020-08-04T12:17:00Z', () => {
  const berlin = dayjs('2020-08-04T12:17:00Z').tz('Europe/Berlin')
  assert.equal(berlin.format('YYYY/MM/DD HH:mm'), '2020/08/04 14:17')
  assert.equal(berlin.utcOffset(), 120)
  assert.equal(berlin.hour(), 14)
  assert.equal(berlin.valueOf(), Date.parse('2020-08-04T12:17:00Z'))
  const fromUtcMode = dayjs.utc('2020-08-04T12:17:00Z').tz('Europe/Berlin')
  assert.equal(fromUtcMode.format('YYYY/MM/DD HH:mm'), '2020/08/04 14:17')
})
