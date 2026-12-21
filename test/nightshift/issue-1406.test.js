// Written by Still Broken? from a reproducing test #1406
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

// Runs in Etc/GMT+5, the zone of the verdict. Jest gives tests a copy of process,
// so TZ is set on the real one and put back after this file.
const zoneProcess = require('module').createRequire(__filename)('process')

const savedZone = {}

beforeAll(() => {
  savedZone.tz = zoneProcess.env.TZ
  savedZone.resolved = Intl.DateTimeFormat().resolvedOptions().timeZone
  zoneProcess.env.TZ = 'Etc/GMT+5'
})

afterAll(() => {
  zoneProcess.env.TZ = savedZone.tz === undefined ? savedZone.resolved : savedZone.tz
  if (savedZone.tz === undefined) delete zoneProcess.env.TZ
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default

dayjs.extend(require('../../src/plugin/utc').default)

test('clone of dayjs.utc(...).utcOffset(1, true) formats like the original', () => {
  const original = dayjs.utc('2000-01-01T06:01:02Z').utcOffset(1, true)
  const originalText = original.format()
  const cloned = original.clone()
  const clonedText = cloned.format()

  assert.equal(originalText, '2000-01-01T06:01:02+01:00')
  assert.equal(clonedText, '2000-01-01T06:01:02+01:00')
  assert.equal(clonedText, originalText)
})
