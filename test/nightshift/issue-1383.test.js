// Written by Still Broken? from a reproducing test #1383
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

// Runs in Etc/GMT-2, the zone of the verdict. Jest gives tests a copy of process,
// so TZ is set on the real one and put back after this file.
const zoneProcess = require('module').createRequire(__filename)('process')

const savedZone = {}

beforeAll(() => {
  savedZone.tz = zoneProcess.env.TZ
  savedZone.resolved = Intl.DateTimeFormat().resolvedOptions().timeZone
  zoneProcess.env.TZ = 'Etc/GMT-2'
})

afterAll(() => {
  zoneProcess.env.TZ = savedZone.tz === undefined ? savedZone.resolved : savedZone.tz
  if (savedZone.tz === undefined) delete zoneProcess.env.TZ
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default
require('../../src/locale/de')
dayjs.extend(require('../../src/plugin/utc').default)
dayjs.extend(require('../../src/plugin/timezone').default)
dayjs.extend(require('../../src/plugin/advancedFormat').default)
dayjs.extend(require('../../src/plugin/localizedFormat').default)

test('format("LT z") gives CEST instead of GMT+2 for 2022-05-22 11:00 UTC', () => {
  const raceDate = '2022-05-22T11:00:00Z'
  const out = dayjs(raceDate).tz('Europe/Berlin').locale('de').format('LT z')
  assert.notEqual(out, '13:00 GMT+2')
  assert.match(out, /^13:00 CEST$/)
})
