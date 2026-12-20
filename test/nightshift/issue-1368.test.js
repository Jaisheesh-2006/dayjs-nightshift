// Written by Still Broken? from a reproducing test #1368
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default

dayjs.extend(require('../../src/plugin/customParseFormat').default)

test('non strict parsing with customParseFormat returns Nov 1st 2019 for all cases', () => {
  const cases = [
    ['201911', 'YYYY-M'],
    ['201911', 'YYYYM'],
    ['2019-11', 'YYYY-M'],
    ['2019-11', 'YYYYM']
  ]
  const results = cases.map(([input, format]) => {
    const d = dayjs(input, format, false)
    return [d.year(), d.month(), d.date()]
  })
  assert.deepEqual(results, cases.map(() => [2019, 10, 1]))
})
