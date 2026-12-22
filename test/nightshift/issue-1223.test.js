// Written by Still Broken? from a reproducing test #1223
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default
const isBetween = require('../../src/plugin/isBetween').default

dayjs.extend(isBetween)

test('isBetween includes the start and end dates by default', () => {
  assert.equal(dayjs('2020-10-30').isBetween('2020-10-01', '2020-10-30'), true)
  assert.equal(dayjs('2020-10-01').isBetween('2020-10-01', '2020-10-30'), true)
})
