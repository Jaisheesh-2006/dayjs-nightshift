// Written by Still Broken? from a reproducing test #2382
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default

test('dayjs parses and formats YYMMDD strings as 2023 dates', () => {
  const startDate = '230701'
  const endDate = '230702'

  assert.equal(dayjs(startDate, 'YYMMDD').startOf('day').format('YYMMDD'), '230701')
  assert.equal(dayjs(endDate, 'YYMMDD').endOf('day').format('YYMMDD'), '230702')
})
