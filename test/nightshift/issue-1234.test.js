// Written by Still Broken? from a reproducing test #1234
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default
dayjs.extend(require('../../src/plugin/utc').default)
dayjs.extend(require('../../src/plugin/toObject').default)

test('slashed date .utc().toObject() has no NaN and matches the dashed date', () => {
  const expected = dayjs('2020-11-20T19:01:03.775Z').utc().toObject()
  const actual = dayjs('2020/11/20T19:01:03.775Z').utc().toObject()
  Object.values(actual).forEach((value) => {
    assert.equal(Number.isNaN(value), false)
  })
  assert.deepEqual(actual, expected)
})
