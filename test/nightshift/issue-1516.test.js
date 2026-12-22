// Written by Still Broken? from a reproducing test #1516
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

// Runs in Etc/GMT-9, the zone of the verdict. Jest gives tests a copy of process,
// so TZ is set on the real one and put back after this file.
const zoneProcess = require('module').createRequire(__filename)('process')

const savedZone = {}

beforeAll(() => {
  savedZone.tz = zoneProcess.env.TZ
  savedZone.resolved = Intl.DateTimeFormat().resolvedOptions().timeZone
  zoneProcess.env.TZ = 'Etc/GMT-9'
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

test('Duration toISOString keeps mixed positive and negative units', () => {
  const fromString = [
    ['P6M4D', 'P6M4D'],
    ['-P6M-4D', '-P6M-4D'],
    ['P6M-4D', 'P6M-4D'],
    ['-P6M4D', '-P6M4D'],
    ['PT3H2M', 'PT3H2M'],
    ['-PT3H-2M', '-PT3H-2M'],
    ['PT3H-2M', 'PT3H-2M'],
    ['-PT3H2M', '-PT3H2M'],
    ['-P6M3D', '-P6M3D']
  ]
  fromString.forEach(([input, expected]) => {
    assert.equal(dayjs.duration(input).toISOString(), expected, `string ${input}`)
  })

  const fromObject = [
    [{ months: 6, days: 4 }, 'P6M4D'],
    [{ months: -6, days: 4 }, '-P6M-4D'],
    [{ months: 6, days: -4 }, 'P6M-4D'],
    [{ months: -6, days: -4 }, '-P6M4D'],
    [{ hours: 3, minutes: 2 }, 'PT3H2M'],
    [{ hours: -3, minutes: 2 }, '-PT3H-2M'],
    [{ hours: 3, minutes: -2 }, 'PT3H-2M'],
    [{ hours: -3, minutes: -2 }, '-PT3H2M']
  ]
  fromObject.forEach(([input, expected]) => {
    assert.equal(dayjs.duration(input).toISOString(), expected, JSON.stringify(input))
  })
})
