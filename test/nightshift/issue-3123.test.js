// Written by Still Broken? from a reproducing test #3123
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

// Runs in America/Los_Angeles, the zone of the verdict. Jest gives tests a copy of process,
// so TZ is set on the real one and put back after this file.
const zoneProcess = require('module').createRequire(__filename)('process')

const savedZone = {}

beforeAll(() => {
  savedZone.tz = zoneProcess.env.TZ
  savedZone.resolved = Intl.DateTimeFormat().resolvedOptions().timeZone
  zoneProcess.env.TZ = 'America/Los_Angeles'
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

test('dayjs.tz(ms, "UTC").startOf("day") returns the UTC midnight of the same day', () => {
  const ms = new Date('2024-11-03T23:00:00Z').getTime()
  const expected = new Date('2024-11-03T00:00:00Z').getTime()

  const correct = dayjs.utc(ms).startOf('day').valueOf()
  const buggy = dayjs.tz(ms, 'UTC').startOf('day').valueOf()

  assert.equal(new Date(correct).toISOString(), '2024-11-03T00:00:00.000Z')
  assert.equal(correct, expected)
  assert.equal(new Date(buggy).toISOString(), '2024-11-03T00:00:00.000Z')
  assert.equal(buggy, expected)
  assert.equal(buggy, correct)
})
