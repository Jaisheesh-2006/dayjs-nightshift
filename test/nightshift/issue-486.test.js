// Written by Still Broken? from a reproducing test #486
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default

test('dayjs(null) is equivalent to new Date(null), i.e. 1970-01-01T00:00:00.000', () => {
  assert.equal(dayjs(null).format('YYYY-MM-DDTHH:mm:ss.SSS'), '1970-01-01T00:00:00.000')
})
