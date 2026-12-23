// Written by Still Broken? from a reproducing test #902
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default
const customParseFormat = require('../../src/plugin/customParseFormat').default

dayjs.extend(customParseFormat)

test('strict D.M.YYYY parses both single and double digit days and months', () => {
  const single = dayjs('1.1.2020', 'D.M.YYYY', true)
  assert.equal(single.isValid(), true)
  assert.equal(single.format('YYYY-MM-DD'), '2020-01-01')

  const double = dayjs('01.02.2020', 'D.M.YYYY', true)
  assert.equal(double.isValid(), true)
  assert.equal(double.format('YYYY-MM-DD'), '2020-02-01')
})
