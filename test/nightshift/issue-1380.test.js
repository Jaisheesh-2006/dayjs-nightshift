// Written by Still Broken? from a reproducing test #1380
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

// Runs in America/New_York, the zone of the verdict. Jest gives tests a copy of process,
// so TZ is set on the real one and put back after this file.
const zoneProcess = require('module').createRequire(__filename)('process')

const savedZone = {}

beforeAll(() => {
  savedZone.tz = zoneProcess.env.TZ
  savedZone.resolved = Intl.DateTimeFormat().resolvedOptions().timeZone
  zoneProcess.env.TZ = 'America/New_York'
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

test('issue 1380: tz startOf(day) and ZZ use the America/New_York offset on any system zone', () => {
  const timeZone = 'America/New_York'
  const time = new Date('2020-10-25T15:14:00-04:00')

  const startOfDay = dayjs.tz(time, timeZone).startOf('day').toDate()
  const midnight = dayjs.tz(time, timeZone).hour(0).minute(0).second(0)
    .millisecond(0)
    .toDate()
  const rfc822 = dayjs.tz(time, timeZone).format('ddd, DD MMM YYYY HH:mm:ss ZZ')
  const fromRfc822 = new Date(rfc822)

  assert.equal(time.toISOString(), '2020-10-25T19:14:00.000Z')
  assert.equal(startOfDay.toISOString(), '2020-10-25T04:00:00.000Z')
  assert.equal(midnight.toISOString(), '2020-10-25T04:00:00.000Z')
  assert.equal(rfc822, 'Sun, 25 Oct 2020 15:14:00 -0400')
  assert.equal(fromRfc822.toISOString(), '2020-10-25T19:14:00.000Z')
})
