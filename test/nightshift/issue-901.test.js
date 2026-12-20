// Written by Still Broken? from a reproducing test #901
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default

dayjs.extend(require('../../src/plugin/relativeTime').default)

test('dayjs alone renders dates in the format "x minutes ago"', () => {
  const past = dayjs('2020-01-01T00:05:00Z')
  const now = dayjs('2020-01-01T00:10:00Z')
  assert.equal(past.from(now).replace(/\d+/, 'x'), 'x minutes ago')
})
