// Written by Still Broken? from a reproducing test #1573
const MockDate = require('mockdate')

const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1]),
  mock: {
    timers: {
      enable: ({ now = 0 } = {}) => MockDate.set(now),
      reset: () => MockDate.reset()
    }
  }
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

test('startOf("month") on a Europe/Berlin tz date keeps the timezone while DST is on', () => {
  test.mock.timers.enable({ apis: ['Date'], now: new Date('2021-08-15T12:00:00Z') })
  const start = dayjs.tz('2020-11-02T00:00:00', 'Europe/Berlin').startOf('month')
  assert.equal(start.toDate().toISOString(), '2020-10-31T23:00:00.000Z')
  assert.equal(start.valueOf(), new Date('2020-10-31T23:00:00.000Z').getTime())
})
