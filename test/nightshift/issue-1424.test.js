// Written by Still Broken? from a reproducing test #1424
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default
dayjs.extend(require('../../src/plugin/customParseFormat').default)

const show = valid => (valid ? 'True' : 'False')

test('strict parsing returns True for matching input (issue 1424)', () => {
  assert.equal(show(dayjs('March-2021', 'MMMM-YYYY', true).isValid()), 'True')
  assert.equal(show(dayjs('10:00:00 AM', 'hh:mm:ss A', true).isValid()), 'True')
})
