// Written by Still Broken? from a reproducing test #596
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default

test('dayjs("0001-01-01") should be Jan 01 0001', () => {
  assert.equal(dayjs('0001-01-01').format('MMM DD YYYY'), 'Jan 01 0001')
})
