// Written by Still Broken? from a reproducing test #1491
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default

dayjs.extend(require('../../src/plugin/duration').default)

const missing = value => [undefined, 0].includes(value)

test('month and week durations are kept as separate units', () => {
  assert.equal(dayjs.duration('P1M').months(), 1)
  assert.ok(missing(dayjs.duration('P1M').weeks()))

  assert.equal(dayjs.duration('P4W').weeks(), 4)
  assert.ok(missing(dayjs.duration('P4W').months()))

  assert.equal(dayjs.duration('P1M4W').months(), 1)
  assert.equal(dayjs.duration('P1M4W').weeks(), 4)
})
