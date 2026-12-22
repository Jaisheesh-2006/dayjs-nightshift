// Written by Still Broken? from a reproducing test #1408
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
dayjs.extend(require('../../src/plugin/timezone').default)

test('chained tz(Etc/GMT-6, false) then tz(Etc/GMT-6, true) keeps hour and +06:00', () => {
  const fmt = 'HH:mm DD MMM YY Z'
  let date = dayjs('2021-03-17T09:00:00Z').utcOffset(-240)
  assert.equal(date.format(fmt), '05:00 17 Mar 21 -04:00')
  date = date.tz('Etc/GMT-6', false)
  assert.equal(date.format(fmt), '15:00 17 Mar 21 +06:00')
  date = date.tz('Etc/GMT-6', true)
  assert.equal(date.format(fmt), '05:00 17 Mar 21 +06:00')
})
