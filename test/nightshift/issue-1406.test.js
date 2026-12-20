// Written by Still Broken? from a reproducing test #1406
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default

dayjs.extend(require('../../src/plugin/utc').default)

test('cloning a utc instance with utcOffset(1, true) keeps the same time', () => {
  const original = dayjs.utc('2000-01-01T06:01:02Z').utcOffset(1, true)
  const cloned = original.clone()

  assert.equal(original.format(), '2000-01-01T06:01:02+01:00')
  assert.equal(cloned.format(), '2000-01-01T06:01:02+01:00')
})
