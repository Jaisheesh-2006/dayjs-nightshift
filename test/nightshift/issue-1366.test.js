// Written by Still Broken? from a reproducing test #1366
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default
dayjs.extend(require('../../src/plugin/weekOfYear').default)

test('dayjs("2021").day(1).week(1) is 2020-12-28', () => {
  const result = dayjs('2021').day(1).week(1)
  assert.equal(result.format('YYYY-MM-DD'), '2020-12-28')
})
