// Written by Still Broken? from a reproducing test #902
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default
dayjs.extend(require('../../src/plugin/customParseFormat').default)

test('strict D.M.YYYY parses both single and double digit day/month', () => {
  const single = dayjs('1.1.2020', 'D.M.YYYY', true)
  assert.equal(single.isValid(), true)
  assert.equal(single.format('D.M.YYYY'), '1.1.2020')

  const double = dayjs('01.01.2020', 'D.M.YYYY', true)
  assert.equal(double.isValid(), true)
  assert.equal(double.format('DD.MM.YYYY'), '01.01.2020')

  const issue = dayjs('01.02.2020', 'D.M.YYYY', true)
  assert.equal(issue.isValid(), true)
  assert.equal(issue.format('DD.MM.YYYY'), '01.02.2020')
})
