// Written by Still Broken? from a reproducing test #1456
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

test('dayjs.tz dates compare correctly with isAfter in Europe/Berlin', () => {
  test.mock.timers.enable({ apis: ['Date'], now: new Date('2020-10-15T12:00:00Z') })

  const before = dayjs.tz('2021-01-03 21:00:00', 'Europe/Berlin')
  const after = dayjs.tz('2021-01-03 21:30:00', 'Europe/Berlin')
  const plainBefore = dayjs('2021-01-03T20:00:00+01:00')
  const plainAfter = dayjs('2021-01-03T20:30:00+01:00')

  assert.equal(after.isAfter(before), true)
  assert.equal(before.isAfter(after), false)
  assert.equal(after.isAfter(plainBefore), true)
  assert.equal(plainAfter.isAfter(before), true)
  assert.equal(before.isSame(plainBefore), true)
  assert.equal(after.isSame(plainAfter), true)
})
