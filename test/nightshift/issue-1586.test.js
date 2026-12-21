// Written by Still Broken? from a reproducing test #1586
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default

dayjs.extend(require('../../src/plugin/weekOfYear').default)

test('dayjs("2021-07-21").week() returns 29', () => {
  assert.equal(dayjs('2021-07-21').week(), 29)
})
