// Written by Still Broken? from a reproducing test #1296
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default

dayjs.extend(require('../../src/plugin/weekday').default)
dayjs.extend(require('../../src/plugin/customParseFormat').default)
dayjs.extend(require('../../src/plugin/localeData').default)
dayjs.extend(require('../../src/plugin/localizedFormat').default)
dayjs.extend(require('../../src/plugin/updateLocale').default)
dayjs.extend(require('../../src/plugin/utc').default)

test('issue 1296: a date with a named day of the week parses as valid', () => {
  const parsed = dayjs('Wednesday, December 30th 2020 (6:00 pm)', 'dddd, MMMM Do YYYY (h:mm a)')
  assert.equal(parsed.isValid(), true)
})
