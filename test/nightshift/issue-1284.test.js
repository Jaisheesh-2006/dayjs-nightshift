// Written by Still Broken? from a reproducing test #1284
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

dayjs.extend(require('../../src/plugin/relativeTime').default)
dayjs.extend(require('../../src/plugin/localizedFormat').default)
dayjs.extend(require('../../src/plugin/utc').default)
dayjs.extend(require('../../src/plugin/timezone').default)

test('absolute format of a dayjs.utc date is as current-timezone aware as fromNow', () => {
  test.mock.timers.enable({ apis: ['Date'], now: new Date('2020-12-20T23:46:00Z') })

  const date = dayjs.utc('2020-12-20T23:30:00.000')
  // relative formatting already respects the current timezone (issue: "16 minutes ago")
  assert.equal(date.fromNow(), '16 minutes ago')

  // the same instant, parsed as an ordinary current-timezone dayjs object
  const local = dayjs(new Date('2020-12-20T23:30:00.000Z'))

  // absolute formatting must give the same current-timezone result
  assert.equal(date.format(), local.format())
  assert.equal(date.format('LLL'), local.format('LLL'))
})
