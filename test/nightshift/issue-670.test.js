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

test('issue 670: picker adapter with locale nl shows augustus 28ste', () => {
  // what @date-io/dayjs does for <MuiPickersUtilsProvider locale="nl">:
  // every date is created by dayjs(...).locale(locale)
  const withLocale = locale => (...args) => dayjs(...args).locale(locale)
  const utilsDayjs = withLocale('nl')

  // the value the picker holds, created from a JS Date as the picker does
  const value = utilsDayjs(new Date(2019, 7, 28))

  // the calendar modal shows the translated month name
  assert.equal(value.format('MMMM'), 'augustus')

  // the textfield shows the date with the Dutch month and ordinal
  assert.equal(value.format('MMMM Do'), 'augustus 28ste')
})
