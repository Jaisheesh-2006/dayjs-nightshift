// Written by Still Broken? from a reproducing test #1373
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

// Runs in Etc/GMT+7, the zone of the verdict. Jest gives tests a copy of process,
// so TZ is set on the real one and put back after this file.
const zoneProcess = require('module').createRequire(__filename)('process')

const savedZone = {}

beforeAll(() => {
  savedZone.tz = zoneProcess.env.TZ
  savedZone.resolved = Intl.DateTimeFormat().resolvedOptions().timeZone
  zoneProcess.env.TZ = 'Etc/GMT+7'
})

afterAll(() => {
  zoneProcess.env.TZ = savedZone.tz === undefined ? savedZone.resolved : savedZone.tz
  if (savedZone.tz === undefined) delete zoneProcess.env.TZ
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default
const customParseFormat = require('../../src/plugin/customParseFormat').default
require('../../src/locale/ko')

dayjs.extend(customParseFormat)

test('parsing 오후 with A in strict ko mode gives an afternoon hour', () => {
  const meridiem = hour => (hour < 12 ? '오전' : '오후')
  const d = dayjs('2019/9/2 오후 3:30:00', 'YYYY/M/D A h:mm:ss', 'ko', true)
  assert.equal(d.isValid(), true)
  assert.equal(meridiem(d.hour()), '오후')
  assert.equal(d.hour() >= 12, true)
})
