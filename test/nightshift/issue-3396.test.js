// Written by Still Broken? from a reproducing test #3396
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default

dayjs.extend(require('../../src/plugin/utc').default)

test('utcOffset with a "+00:15" or "-00:15" string applies minutes, not hours', () => {
  const plus = dayjs.utc('2026-01-01T12:00:00Z').utcOffset('+00:15')
  assert.equal(plus.utcOffset(), 15)
  assert.equal(plus.format(), '2026-01-01T12:15:00+00:15')

  const minus = dayjs.utc('2026-01-01T12:00:00Z').utcOffset('-00:15')
  assert.equal(minus.utcOffset(), -15)
  assert.equal(minus.format(), '2026-01-01T11:45:00-00:15')
})
