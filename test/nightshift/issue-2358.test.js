// Written by Still Broken? from a reproducing test #2358
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default
const advancedFormat = require('../../src/plugin/advancedFormat').default
const isoWeeksInYear = require('../../src/plugin/isoWeeksInYear').default
const customParseFormat = require('../../src/plugin/customParseFormat').default
const weekYear = require('../../src/plugin/weekYear').default
const weekOfYear = require('../../src/plugin/weekOfYear').default
const isoWeek = require('../../src/plugin/isoWeek').default

dayjs.extend(advancedFormat)
dayjs.extend(customParseFormat)
dayjs.extend(weekYear)
dayjs.extend(weekOfYear)
dayjs.extend(isoWeek)
dayjs.extend(isoWeeksInYear)

test('dayjs("2020-12", "YYYY-ww", true).format("YYYY-ww") round-trips', () => {
  const parsed = dayjs('2020-12', 'YYYY-ww', true)
  assert.equal(parsed.format('YYYY-ww') === '2020-12', true)
  assert.equal(parsed.format('YYYY-ww'), '2020-12')
})
