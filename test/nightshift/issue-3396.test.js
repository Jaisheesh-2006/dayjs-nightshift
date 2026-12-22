// Written by Still Broken? from a reproducing test #3396
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default
const utc = require('../../src/plugin/utc').default

dayjs.extend(utc)

test('utcOffset("+00:15") applies a 15-minute offset, not 15 hours', () => {
  const date = dayjs.utc('2026-01-01T12:00:00Z').utcOffset('+00:15')
  assert.equal(date.utcOffset(), 15)
  assert.equal(date.format(), '2026-01-01T12:15:00+00:15')

  const neg = dayjs.utc('2026-01-01T12:00:00Z').utcOffset('-00:15')
  assert.equal(neg.utcOffset(), -15)
  assert.equal(neg.format(), '2026-01-01T11:45:00-00:15')
})
