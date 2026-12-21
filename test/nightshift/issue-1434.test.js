// Written by Still Broken? from a reproducing test #1434
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default
const localizedFormat = require('../../src/plugin/localizedFormat').default
require('../../src/locale/de')

dayjs.extend(localizedFormat)

test('German locale shows "Feb." with the dot for format "Do MMM"', () => {
  const formatted = dayjs('2021-02-03T12:00:00Z').locale('de').format('Do MMM')
  assert.equal(formatted.slice(-4), 'Feb.')
})
