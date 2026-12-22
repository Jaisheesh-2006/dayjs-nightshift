// Written by Still Broken? from a reproducing test #2546
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

// Runs in Asia/Shanghai, the zone of the verdict. Jest gives tests a copy of process,
// so TZ is set on the real one and put back after this file.
const zoneProcess = require('module').createRequire(__filename)('process')

const savedZone = {}

beforeAll(() => {
  savedZone.tz = zoneProcess.env.TZ
  savedZone.resolved = Intl.DateTimeFormat().resolvedOptions().timeZone
  zoneProcess.env.TZ = 'Asia/Shanghai'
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
const advancedFormat = require('../../src/plugin/advancedFormat').default

dayjs.extend(utc)
dayjs.extend(timezone)
dayjs.extend(advancedFormat)

test('format("x") returns the same timestamp after tz() as after utc()', () => {
  const date = dayjs(1704437980110).tz('Asia/Tokyo')
  assert.equal(date.format('x'), '1704437980110')
  assert.equal(date.utc().format('x'), '1704437980110')
})
