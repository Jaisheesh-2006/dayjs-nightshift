// Written by Still Broken? from a reproducing test #1258
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

// Runs in Australia/Sydney, the zone of the verdict. Jest gives tests a copy of process,
// so TZ is set on the real one and put back after this file.
const zoneProcess = require('module').createRequire(__filename)('process')

const savedZone = {}

beforeAll(() => {
  savedZone.tz = zoneProcess.env.TZ
  savedZone.resolved = Intl.DateTimeFormat().resolvedOptions().timeZone
  zoneProcess.env.TZ = 'Australia/Sydney'
})

afterAll(() => {
  zoneProcess.env.TZ = savedZone.tz === undefined ? savedZone.resolved : savedZone.tz
  if (savedZone.tz === undefined) delete zoneProcess.env.TZ
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default

test('changing weekStart on an instance locale does not break format', () => {
  const base = '2020-12-07T12:00:00'
  assert.equal(dayjs(base).format('DD MM YYYY'), '07 12 2020')

  dayjs(base).locale('en', { weekStart: 1 }).valueOf()

  assert.doesNotThrow(() => dayjs(base).format('DD MM YYYY'))
  assert.equal(dayjs(base).format('DD MM YYYY'), '07 12 2020')
})
