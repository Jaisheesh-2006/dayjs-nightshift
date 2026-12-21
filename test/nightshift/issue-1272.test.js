// Written by Still Broken? from a reproducing test #1272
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

// Runs in America/New_York, the zone of the verdict. Jest gives tests a copy of process,
// so TZ is set on the real one and put back after this file.
const zoneProcess = require('module').createRequire(__filename)('process')

const savedZone = {}

beforeAll(() => {
  savedZone.tz = zoneProcess.env.TZ
  savedZone.resolved = Intl.DateTimeFormat().resolvedOptions().timeZone
  zoneProcess.env.TZ = 'America/New_York'
})

afterAll(() => {
  zoneProcess.env.TZ = savedZone.tz === undefined ? savedZone.resolved : savedZone.tz
  if (savedZone.tz === undefined) delete zoneProcess.env.TZ
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default
const utc = require('../../src/plugin/utc').default
const timezone = require('../../src/plugin/timezone').default

test('daysInMonth() is 30 for April with and without an explicit timezone', () => {
  test.mock.timers.enable({ apis: ['Date'], now: new Date('2020-12-15T12:00:00Z') })
  // The 1.9.7 timezone plugin reads today's offset on extend, so extend while frozen in winter.
  dayjs.extend(utc)
  dayjs.extend(timezone)
  // Noon keeps the instant in April 1 for both America/New_York and UTC hosts.
  const date = new Date(2020, 3, 1, 12)
  assert.equal(dayjs(date).tz().daysInMonth(), 30)
  assert.equal(dayjs(date).tz('America/New_York').daysInMonth(), 30)
})
