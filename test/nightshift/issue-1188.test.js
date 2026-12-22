// Written by Still Broken? from a reproducing test #1188
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

// Runs in Etc/GMT-8, the zone of the verdict. Jest gives tests a copy of process,
// so TZ is set on the real one and put back after this file.
const zoneProcess = require('module').createRequire(__filename)('process')

const savedZone = {}

beforeAll(() => {
  savedZone.tz = zoneProcess.env.TZ
  savedZone.resolved = Intl.DateTimeFormat().resolvedOptions().timeZone
  zoneProcess.env.TZ = 'Etc/GMT-8'
})

afterAll(() => {
  zoneProcess.env.TZ = savedZone.tz === undefined ? savedZone.resolved : savedZone.tz
  if (savedZone.tz === undefined) delete zoneProcess.env.TZ
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default

dayjs.extend(require('../../src/plugin/isSameOrBefore').default)
dayjs.extend(require('../../src/plugin/isSameOrAfter').default)

// A locale object without month or weekday names, so the default format
// (which prints no names) must not need them.
const bareLocale = { name: 'issue-1188-bare' }

test('dayjs("2019-01-25").format() does not throw when the locale has no names', () => {
  const value = dayjs('2019-01-25').locale(bareLocale)
  assert.equal(value.isValid(), true)

  let result
  let error = null
  try {
    result = value.format()
  } catch (e) {
    error = e
  }

  assert.equal(error, null, `format() threw: ${error}`)
  assert.equal(typeof result, 'string')
  assert.equal(result.slice(0, 19), '2019-01-25T00:00:00')
})
