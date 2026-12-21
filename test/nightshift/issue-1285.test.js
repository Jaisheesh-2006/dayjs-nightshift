// Written by Still Broken? from a reproducing test #1285
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

// Runs in Etc/GMT-1, the zone of the verdict. Jest gives tests a copy of process,
// so TZ is set on the real one and put back after this file.
const zoneProcess = require('module').createRequire(__filename)('process')

const savedZone = {}

beforeAll(() => {
  savedZone.tz = zoneProcess.env.TZ
  savedZone.resolved = Intl.DateTimeFormat().resolvedOptions().timeZone
  zoneProcess.env.TZ = 'Etc/GMT-1'
})

afterAll(() => {
  zoneProcess.env.TZ = savedZone.tz === undefined ? savedZone.resolved : savedZone.tz
  if (savedZone.tz === undefined) delete zoneProcess.env.TZ
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default
const customParseFormat = require('../../src/plugin/customParseFormat').default
const weekday = require('../../src/plugin/weekday').default
const localizedFormat = require('../../src/plugin/localizedFormat').default
require('../../src/locale/de')

dayjs.extend(customParseFormat)
dayjs.extend(weekday)
dayjs.extend(localizedFormat)
dayjs.locale('de')

test('dayjs parses with the format given in an options object', () => {
  const input = '8. Dez 2020 15:22'
  const format = 'D. MMM YYYY HH:mm'

  const fromString = dayjs(input, format)
  assert.equal(fromString.isValid(), true)
  assert.equal(fromString.format('YYYY-MM-DD HH:mm'), '2020-12-08 15:22')

  const fromObject = dayjs(input, { format: 'D. MMM YYYY HH:mm' })
  assert.equal(fromObject.isValid(), true)
  assert.equal(fromObject.format('YYYY-MM-DD HH:mm'), '2020-12-08 15:22')
  assert.equal(fromObject.valueOf(), fromString.valueOf())
})
