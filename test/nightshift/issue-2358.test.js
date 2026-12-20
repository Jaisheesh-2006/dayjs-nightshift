// Written by Still Broken? from a reproducing test #2358
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default

dayjs.extend(require('../../src/plugin/advancedFormat').default)
dayjs.extend(require('../../src/plugin/customParseFormat').default)
dayjs.extend(require('../../src/plugin/weekYear').default)
dayjs.extend(require('../../src/plugin/weekOfYear').default)
dayjs.extend(require('../../src/plugin/isoWeek').default)
dayjs.extend(require('../../src/plugin/isoWeeksInYear').default)

test("dayjs('2020-12', 'YYYY-ww').format('YYYY-ww') equals '2020-12'", () => {
  assert.equal(dayjs('2020-12', 'YYYY-ww', true).format('YYYY-ww') === '2020-12', true)
  assert.equal(dayjs('2020-12', 'YYYY-ww').format('YYYY-ww'), '2020-12')
})
