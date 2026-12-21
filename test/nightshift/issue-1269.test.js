// Written by Still Broken? from a reproducing test #1269
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default
const minMax = require('../../src/plugin/minMax').default

dayjs.extend(minMax)

test('dayjs.max and dayjs.min return a dayjs instance for spread and array', () => {
  const dates = [dayjs()];

  ['max', 'min'].forEach((name) => {
    assert.equal(dayjs.isDayjs(dayjs[name](dates)), true)
    assert.equal(dayjs.isDayjs(dayjs[name](...dates)), true)
    assert.equal(dayjs[name](...dates), dayjs[name](dates))
  })
})
