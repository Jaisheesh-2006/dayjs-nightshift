// Written by Still Broken? from a reproducing test #1151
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

dayjs.extend(require('../../src/plugin/utc').default)
dayjs.extend(require('../../src/plugin/timezone').default)

test('tz Europe/Berlin formats correctly when locale output has IE11 LTR marks', () => {
  // IE11 (with the Intl timezone polyfill) puts U+200E marks into toLocaleString output.
  const proto = Object.getPrototypeOf(new Date(0))
  const original = proto.toLocaleString
  proto.toLocaleString = function (...args) {
    return Array.from(original.apply(this, args)).join('\u200E')
  }
  try {
    const result = dayjs('2020-08-04T12:17:00Z').tz('Europe/Berlin').format('YYYY/MM/DD HH:mm')
    assert.equal(result, '2020/08/04 14:17')
  } finally {
    proto.toLocaleString = original
  }
})
