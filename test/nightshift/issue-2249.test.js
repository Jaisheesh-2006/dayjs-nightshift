// Written by Still Broken? from a reproducing test #2249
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
require('../../src/locale/ru')
dayjs.extend(require('../../src/plugin/customParseFormat').default)

test('D MMMM with ru locale keeps the current year for every month', () => {
  test.mock.timers.enable({ apis: ['Date'], now: new Date('2023-03-15T12:00:00Z') })
  const cases = [
    ['2 января', '2023-01-02'],
    ['2 ноября', '2023-11-02'],
    ['2 декабря', '2023-12-02']
  ]
  cases.forEach((item) => {
    const parsed = dayjs(item[0], 'D MMMM', 'ru', true)
    assert.equal(parsed.format('YYYY-MM-DD'), item[1])
  })
})
