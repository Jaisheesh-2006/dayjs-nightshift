// Written by Still Broken? from a reproducing test #1416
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
const duration = require('../../src/plugin/duration').default

dayjs.extend(duration)

test('duration parses its own ISO8601 output without scientific notation', () => {
  const iso = dayjs.duration(6120000.000000001).toISOString()
  assert.equal(/e/i.test(iso), false)
  const parsed = dayjs.duration(iso)
  assert.equal(Math.round(parsed.asMilliseconds()), 6120000)
  assert.equal(parsed.toISOString(), iso)
})
