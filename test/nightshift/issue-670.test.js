// Written by Still Broken? from a reproducing test #670
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

// Runs in Etc/GMT-2, the zone of the verdict. Jest gives tests a copy of process,
// so TZ is set on the real one and put back after this file.
const zoneProcess = require('module').createRequire(__filename)('process')

const savedZone = {}

beforeAll(() => {
  savedZone.tz = zoneProcess.env.TZ
  savedZone.resolved = Intl.DateTimeFormat().resolvedOptions().timeZone
  zoneProcess.env.TZ = 'Etc/GMT-2'
})

afterAll(() => {
  zoneProcess.env.TZ = savedZone.tz === undefined ? savedZone.resolved : savedZone.tz
  if (savedZone.tz === undefined) delete zoneProcess.env.TZ
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default
const advancedFormat = require('../../src/plugin/advancedFormat').default
require('../../src/locale/nl')

dayjs.extend(advancedFormat)

test('issue 670: picker date localized with nl shows augustus 28ste', () => {
  // the pickers adapter localizes every date it creates: dayjs(value).locale('nl')
  const july = dayjs(dayjs('2019-07-28')).locale('nl')
  // navigating the calendar (add/set) must keep the Dutch locale
  const august = july.add(1, 'month')

  assert.equal(august.locale(), 'nl')
  assert.equal(august.format('MMMM'), 'augustus')
  assert.equal(august.format('MMMM Do'), 'augustus 28ste')
})
