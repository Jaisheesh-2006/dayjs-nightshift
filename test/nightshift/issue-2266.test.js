// Written by Still Broken? from a reproducing test #2266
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

// Runs in Etc/GMT-3, the zone of the verdict. Jest gives tests a copy of process,
// so TZ is set on the real one and put back after this file.
const zoneProcess = require('module').createRequire(__filename)('process')

const savedZone = {}

beforeAll(() => {
  savedZone.tz = zoneProcess.env.TZ
  savedZone.resolved = Intl.DateTimeFormat().resolvedOptions().timeZone
  zoneProcess.env.TZ = 'Etc/GMT-3'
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

test('minute(0) on a Europe/Dublin tz instance changes only the minute', () => {
  test.mock.timers.enable({ apis: ['Date'], now: new Date('2023-03-23T10:23:09Z') })
  const format = 'YYYY-MM-DDTHH:mm:ssZ[Z]'
  let testTime = dayjs().tz('Europe/Dublin')
  assert.equal(testTime.format(format), '2023-03-23T10:23:09+00:00Z')
  testTime = testTime.minute(0)
  assert.equal(testTime.format(format), '2023-03-23T10:00:09+00:00Z')
})
