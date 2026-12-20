// Written by Still Broken? from a reproducing test #1653
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default

dayjs.extend(require('../../src/plugin/isoWeek').default)

test("dayjs('random srting').isoWeekday() returns NaN like day()", () => {
  assert.equal(dayjs('random srting').day(), NaN)
  assert.equal(dayjs('random srting').isoWeekday(), NaN)
})
