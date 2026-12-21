// Written by Still Broken? from a reproducing test #1237
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

// Runs in Etc/GMT+3, the zone of the verdict. Jest gives tests a copy of process,
// so TZ is set on the real one and put back after this file.
const zoneProcess = require('module').createRequire(__filename)('process')

const savedZone = {}

beforeAll(() => {
  savedZone.tz = zoneProcess.env.TZ
  savedZone.resolved = Intl.DateTimeFormat().resolvedOptions().timeZone
  zoneProcess.env.TZ = 'Etc/GMT+3'
})

afterAll(() => {
  zoneProcess.env.TZ = savedZone.tz === undefined ? savedZone.resolved : savedZone.tz
  if (savedZone.tz === undefined) delete zoneProcess.env.TZ
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default
const customParseFormat = require('../../src/plugin/customParseFormat').default

dayjs.extend(customParseFormat)

test('dayjs parses years 0000 and 0001 without shifting them to 1900 and 1901', () => {
  const first = dayjs('0001-01-01', 'YYYY-MM-DD')
  assert.equal(first.year(), 1)
  assert.equal(first.month(), 0)
  assert.equal(first.date(), 1)

  const zero = dayjs('0000-01-01', 'YYYY-MM-DD')
  assert.equal(zero.year(), 0)
  assert.equal(zero.month(), 0)
  assert.equal(zero.date(), 1)
})
