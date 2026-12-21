// Written by Still Broken? from a reproducing test #1464
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default
const duration = require('../../src/plugin/duration').default

dayjs.extend(duration)

test('dayjs.duration("PT30S").seconds() returns a number', () => {
  const seconds = dayjs.duration('PT30S').seconds()
  assert.equal(typeof seconds, 'number')
  assert.equal(seconds, 30)
})
