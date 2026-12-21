// Written by Still Broken? from a reproducing test #1370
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

test('tz() on a New York object keeps the DST offset -04:00 on 2020-10-30', () => {
  test.mock.timers.enable({ apis: ['Date'], now: new Date('2020-12-15T12:00:00Z') })
  // The plugin reads the clock when it is extended, so extend it with the clock
  // frozen on a standard-time date, after DST ended on Nov 1st.
  dayjs.extend(utc)
  dayjs.extend(timezone)

  const zone = 'America/New_York'
  const text = '2020-10-30 14:00:00'
  const expected = '2020-10-30T14:00:00-04:00'

  assert.equal(dayjs.tz(text, zone).format(), expected)
  assert.equal(dayjs.tz(text, zone).tz(zone).format(), expected)
  assert.equal(dayjs(dayjs.tz(text, zone)).tz(zone).format(), expected)
  // The host zone decides the wall time here, but the offset must still be -04:00.
  assert.ok(dayjs(text).tz(zone).format().endsWith('-04:00'))
})
