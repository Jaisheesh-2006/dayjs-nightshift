// Written by Still Broken? from a reproducing test #1219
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

// Runs in Europe/Athens, the zone of the verdict. Jest gives tests a copy of process,
// so TZ is set on the real one and put back after this file.
const zoneProcess = require('module').createRequire(__filename)('process')

const savedZone = {}

beforeAll(() => {
  savedZone.tz = zoneProcess.env.TZ
  savedZone.resolved = Intl.DateTimeFormat().resolvedOptions().timeZone
  zoneProcess.env.TZ = 'Europe/Athens'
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

dayjs.extend(utc)
dayjs.extend(timezone)

test('Europe/London conversion of 2020-11-06T19:27:08Z keeps the instant', () => {
  test.mock.timers.enable({ apis: ['Date'], now: new Date('2020-11-06T19:27:08Z') })
  const value = '2020-11-06T19:27:08Z'
  const converted = dayjs(value).tz('Europe/London').locale('en')
  assert.equal(converted.format('DD MMM, HH:mm a'), '06 Nov, 19:27 pm')
  assert.equal(converted.valueOf(), dayjs(value).valueOf())
  assert.equal(converted.utcOffset(), 0)
})
