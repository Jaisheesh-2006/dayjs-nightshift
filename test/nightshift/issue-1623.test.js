// Written by Still Broken? from a reproducing test #1623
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

dayjs.extend(require('../../src/plugin/duration').default)

test('adding a duration object to a dayjs object adds calendar units', () => {
  const day = dayjs('2021-09-02T10:00:00')
  const modifiedDay = day.add(dayjs.duration({ days: 1 }))
  assert.equal(modifiedDay.isValid(), true)
  assert.equal(modifiedDay.format('YYYY-MM-DD HH:mm:ss'), '2021-09-03 10:00:00')

  const acrossDst = dayjs('2021-03-27T12:00:00').add(dayjs.duration({ days: 1 }))
  assert.equal(acrossDst.format('YYYY-MM-DD HH:mm:ss'), '2021-03-28 12:00:00')

  const monthLater = dayjs('2021-01-01T10:00:00').add(dayjs.duration({ months: 1 }))
  assert.equal(monthLater.format('YYYY-MM-DD HH:mm:ss'), '2021-02-01 10:00:00')
})
