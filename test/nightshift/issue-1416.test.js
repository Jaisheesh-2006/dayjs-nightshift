// Written by Still Broken? from a reproducing test #1416
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default
dayjs.extend(require('../../src/plugin/duration').default)

test('duration can parse its own toISOString output (issue 1416)', () => {
  const iso = dayjs.duration(6120000.000000001).toISOString()
  assert.ok(!/e/i.test(iso), `no scientific notation in ISO string, got ${iso}`)

  const parsed = dayjs.duration(iso)
  assert.notEqual(parsed.toISOString(), 'P0D')
  assert.equal(parsed.toISOString(), iso)
  assert.ok(Math.abs(parsed.asMilliseconds() - 6120000) < 1)
})
