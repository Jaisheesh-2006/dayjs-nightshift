// Written by Still Broken? from a reproducing test #2459
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

// Runs in Etc/GMT-2, the zone of the verdict. Jest gives tests a copy of process,
// so TZ is set on the real one and put back after this file.
const zoneProcess = require('module').createRequire(__filename)('process')

const savedZone = {}

beforeAll(() => {
  savedZone.tz = zoneProcess.env.TZ
  savedZone.resolved = Intl.DateTimeFormat().resolvedOptions().timeZone
  zoneProcess.env.TZ = 'Etc/GMT-2'
})

afterAll(() => {
  zoneProcess.env.TZ = savedZone.tz === undefined ? savedZone.resolved : savedZone.tz
  if (savedZone.tz === undefined) delete zoneProcess.env.TZ
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default
const utc = require('../../src/plugin/utc').default

dayjs.extend(utc)

test('dayjs.utc parses fractional seconds without Z as fractions of a second', () => {
  const a = dayjs.utc('2022-10-01T11:34:02.02')
  assert.equal(a.format('SSS'), '020')
  assert.equal(a.toISOString(), '2022-10-01T11:34:02.020Z')

  const b = dayjs.utc('2022-10-01T11:34:02.2')
  assert.equal(b.format('SSS'), '200')
  assert.equal(b.toISOString(), '2022-10-01T11:34:02.200Z')

  const c = dayjs.utc('2022-10-01T11:34:02.020')
  assert.equal(c.format('SSS'), '020')
  assert.equal(c.toISOString(), '2022-10-01T11:34:02.020Z')

  const d = dayjs.utc('2022-10-01T11:34:02.02Z')
  assert.equal(d.format('SSS'), '020')
  assert.equal(d.toISOString(), '2022-10-01T11:34:02.020Z')
})
