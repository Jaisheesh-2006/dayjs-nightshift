// Written by Still Broken? from a reproducing test #1515
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default
dayjs.extend(require('../../src/plugin/duration').default)

test('dayjs("2020-10-01").add(dayjs.duration(1, "months")) returns 2020-11-01', () => {
  const result = dayjs('2020-10-01').add(dayjs.duration(1, 'months'))
  assert.equal(result.format('YYYY-MM-DD'), '2020-11-01')
  assert.ok(result.isSame(dayjs('2020-11-01')))
})
