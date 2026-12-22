// Written by Still Broken? from a reproducing test #1193
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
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
const utc = require('../../src/plugin/utc').default
const timezone = require('../../src/plugin/timezone').default
const customParseFormat = require('../../src/plugin/customParseFormat').default

test('dayjs.tz(input, format) uses the default timezone', () => {
  dayjs.extend(utc)
  dayjs.extend(timezone)
  dayjs.extend(customParseFormat)
  dayjs.tz.setDefault('Europe/Berlin')

  assert.equal(dayjs.tz('02.04.1971', 'DD.MM.YYYY', 'Europe/Berlin').unix(), 39394800)

  let result
  try {
    result = dayjs.tz('02.04.1971', 'DD.MM.YYYY').unix()
  } catch (e) {
    result = e.message
  }
  assert.equal(result, 39394800)

  assert.equal(dayjs.tz('1971/04/02').unix(), 39394800)
})
