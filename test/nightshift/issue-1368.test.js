// Written by Still Broken? from a reproducing test #1368
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default
const customParseFormat = require('../../src/plugin/customParseFormat').default
const advancedFormat = require('../../src/plugin/advancedFormat').default

dayjs.extend(customParseFormat)
dayjs.extend(advancedFormat)

test('non strict parsing gives Nov 1st 2019 for all four inputs', () => {
  const cases = [
    ['201911', 'YYYY-M'],
    ['201911', 'YYYYM'],
    ['2019-11', 'YYYY-M'],
    ['2019-11', 'YYYYM']
  ]
  cases.forEach(([input, format]) => {
    assert.equal(dayjs(input, format, false).format('MMM Do YYYY'), 'Nov 1st 2019')
  })
})
