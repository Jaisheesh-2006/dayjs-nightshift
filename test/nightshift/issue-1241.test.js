// Written by Still Broken? from a reproducing test #1241
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default

dayjs.extend(require('../../src/plugin/utc').default)

test('dayjs.utc accepts a dayjs object like a plain string', () => {
  const plainDate = '2018-02-20T23:59:59.000Z'
  const obj = dayjs(plainDate)

  assert.equal(dayjs.utc(plainDate).toISOString(), '2018-02-20T23:59:59.000Z')
  assert.equal(dayjs.utc(obj).toISOString(), '2018-02-20T23:59:59.000Z')
  assert.equal(dayjs(plainDate).utc().toISOString(), '2018-02-20T23:59:59.000Z')
  assert.equal(dayjs(obj).utc().toISOString(), '2018-02-20T23:59:59.000Z')
  assert.equal(dayjs.utc(obj.toDate()).toISOString(), '2018-02-20T23:59:59.000Z')
})
