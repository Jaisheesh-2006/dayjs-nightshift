// Written by Still Broken? from a reproducing test #1487
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

// Runs in Asia/Tokyo, the zone of the verdict. Jest gives tests a copy of process,
// so TZ is set on the real one and put back after this file.
const zoneProcess = require('module').createRequire(__filename)('process')

const savedZone = {}

beforeAll(() => {
  savedZone.tz = zoneProcess.env.TZ
  savedZone.resolved = Intl.DateTimeFormat().resolvedOptions().timeZone
  zoneProcess.env.TZ = 'Asia/Tokyo'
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

test('tz("Asia/Tokyo", true) reuses the UTC clock time (2021/4, 04/30 15:00 JST)', () => {
  const sampleDate = new Date('2021-05-01T00:00:00+09:00')

  assert.equal(dayjs(sampleDate).tz('Asia/Tokyo').format('YYYY/M'), '2021/5')
  assert.equal(
    dayjs(sampleDate).tz('Asia/Tokyo').toDate().getTime(),
    Date.UTC(2021, 3, 30, 15, 0, 0)
  )

  assert.equal(dayjs(sampleDate).tz('Asia/Tokyo', true).format('YYYY/M'), '2021/4')
  assert.equal(
    dayjs(sampleDate).tz('Asia/Tokyo', true).toDate().getTime(),
    Date.UTC(2021, 3, 30, 6, 0, 0)
  )
})
