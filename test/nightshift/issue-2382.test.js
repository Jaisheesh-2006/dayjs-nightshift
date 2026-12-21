// Written by Still Broken? from a reproducing test #2382
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default
const customParseFormat = require('../../src/plugin/customParseFormat').default

dayjs.extend(customParseFormat)

test('YYMMDD parsing keeps the year and day when formatting back', () => {
  const startDate = '230701'
  const endDate = '230702'

  assert.equal(dayjs(startDate, 'YYMMDD').startOf('day').format('YYMMDD'), '230701')
  assert.equal(dayjs(endDate, 'YYMMDD').endOf('day').format('YYMMDD'), '230702')
  assert.equal(dayjs(startDate, 'YYMMDD').startOf('day').format('YYYY'), '2023')
  assert.equal(dayjs(endDate, 'YYMMDD').endOf('day').format('YYYY'), '2023')
})
