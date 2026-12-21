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

test('daysInMonth() of April 2020 is 30 with a timezone', () => {
  test.mock.timers.enable({ apis: ['Date'], now: new Date('2020-01-15T12:00:00Z') })
  dayjs.extend(utc)
  dayjs.extend(timezone)

  assert.equal(dayjs(new Date(2020, 3, 1)).tz().daysInMonth(), 30)

  const ny = dayjs(new Date(2020, 3, 1)).tz('America/New_York')
  const expected = (ny.format('MM') === '04') ? 30 : 31
  assert.equal(ny.daysInMonth(), expected)
})
