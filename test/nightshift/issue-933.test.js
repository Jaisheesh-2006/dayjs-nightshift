// Written by Still Broken? from a reproducing test #933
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

test('parses 02022000 with format DDMMYYYY', () => {
  assert.equal(dayjs('02022000', 'DDMMYYYY').format('DD/MM/YYYY'), '02/02/2000')
})
