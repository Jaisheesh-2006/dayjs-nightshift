// Written by Still Broken? from a reproducing test #1237
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default

test('dayjs parses years 0000 and 0001 correctly', () => {
  assert.equal(dayjs('0001-01-01', 'YYYY-MM-DD').year(), 1)
  assert.equal(dayjs('0000-01-01', 'YYYY-MM-DD').year(), 0)
})
