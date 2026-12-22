// Written by Still Broken? from a reproducing test #1154
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

// Runs in Asia/Calcutta, the zone of the verdict. Jest gives tests a copy of process,
// so TZ is set on the real one and put back after this file.
const zoneProcess = require('module').createRequire(__filename)('process')

const savedZone = {}

beforeAll(() => {
  savedZone.tz = zoneProcess.env.TZ
  savedZone.resolved = Intl.DateTimeFormat().resolvedOptions().timeZone
  zoneProcess.env.TZ = 'Asia/Calcutta'
})

afterAll(() => {
  zoneProcess.env.TZ = savedZone.tz === undefined ? savedZone.resolved : savedZone.tz
  if (savedZone.tz === undefined) delete zoneProcess.env.TZ
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default
const advancedFormat = require('../../src/plugin/advancedFormat').default
const utc = require('../../src/plugin/utc').default
const timezone = require('../../src/plugin/timezone').default

dayjs.extend(advancedFormat)
dayjs.extend(utc)
dayjs.extend(timezone)

test('z formats Asia/Kolkata and Asia/Calcutta as IST', () => {
  const formatting = 'MMM Do YYYY, h:mm a z';
  ['Asia/Kolkata', 'Asia/Calcutta'].forEach((zone) => {
    const result = dayjs.tz('2020-10-20 14:17', zone).format(formatting)
    assert.equal(result, 'Oct 20th 2020, 2:17 pm IST')
  })
})
