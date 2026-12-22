// Written by Still Broken? from a reproducing test #1217
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default
const customParseFormat = require('../../src/plugin/customParseFormat').default
const utc = require('../../src/plugin/utc').default
const advancedFormat = require('../../src/plugin/advancedFormat').default
const timezone = require('../../src/plugin/timezone').default

dayjs.extend(customParseFormat)
dayjs.extend(utc)
dayjs.extend(advancedFormat)
dayjs.extend(timezone)

test('strict parsing with an array of formats accepts 03-02-2001 10:00:00 AM', () => {
  const format = [
    'YYYY-MM-DD',
    'YYYY/MM/DD',
    'YYYY/MM/DD HH:mm:ss',
    'YYYY-MM-DD HH:mm:ss',
    'MM/DD/YYYY hh:mm:ss [A]',
    'MM-DD-YYYY hh:mm:ss [A]',
    'YYYY/MM/DD hh:mm:ss A',
    'YYYY-MM-DD hh:mm:ss A',
    'YYYY-MM-DDTHH:mm:ss',
    'YYYY/MM/DDTHH:mm:ss',
    'YYYY-MM-DDTHH:mm:ss[Z]',
    'YYYY/MM/DDTHH:mm:ss[Z]',
    'YYYY-MM-DDTHH:mm:ss.SSS',
    'YYYY/MM/DDTHH:mm:ss.SSS'
  ]
  assert.strictEqual(dayjs('03-02-2001 10:00:00 AM', format, true).isValid(), true)
})
