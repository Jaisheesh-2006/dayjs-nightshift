// Written by Still Broken? from a reproducing test #878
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
const utc = require('../../src/plugin/utc').default

dayjs.extend(utc)

test('issue 878: isAfter after utc().add(1, "hour") returns false', () => {
  const formatter = 'YYYY-MM-DD HH:mm:ss'

  const result = dayjs('2020-04-23T15:00:00')
    .utc()
    .add(1, 'hour')
    .isAfter(dayjs('2020-04-23T09:00:00'))

  const utcText = dayjs('2020-04-23T15:00:00').utc().format(formatter)
  const localText = dayjs('2020-04-23T09:00:00').format(formatter)

  assert.equal(result, false, `utc ${utcText} + 1 hour is not after local ${localText}`)
})
