// Written by Still Broken? from a reproducing test #486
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

test('dayjs handles every input listed in the issue like the Date constructor', () => {
  const inputs = [
    {},
    function () {},
    Infinity,
    12345,
    'Mon Jan 01 2018 00:00:00 GMT+0100 (Mitteleuropäische Normalzeit)',
    () => '2018-01-01',
    [2018, 1, 1],
    null
  ]
  inputs.forEach((input) => {
    const expected = new Date(input)
    assert.equal(dayjs(input).isValid(), !Number.isNaN(expected.valueOf()))
    assert.equal(dayjs(input).valueOf(), expected.valueOf())
  })
  assert.equal(dayjs(null).valueOf(), new Date(0).valueOf())
})
