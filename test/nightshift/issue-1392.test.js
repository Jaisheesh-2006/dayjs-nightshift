// Written by Still Broken? from a reproducing test #1392
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default

dayjs.extend(require('../../src/plugin/weekOfYear').default)
dayjs.extend(require('../../src/plugin/weekYear').default)

test('weekYear() returns the week of the year, not the year (issue 1392)', () => {
  const d = dayjs('2021-01-01')
  const result = d.weekYear()
  assert.notStrictEqual(result, 2021)
  assert.strictEqual(result, d.week())
})
