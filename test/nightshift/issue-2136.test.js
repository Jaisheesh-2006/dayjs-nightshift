// Written by Still Broken? from a reproducing test #2136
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

test('dayjs(string, formats) does not mutate the passed array of formats', () => {
  const FORMATS = ['DD-MM-YYYY', 'DD.MM.YYYY']
  assert.deepEqual(FORMATS, ['DD-MM-YYYY', 'DD.MM.YYYY'])
  assert.deepEqual(Object.keys(FORMATS), ['0', '1'])
  dayjs('22.11.2022', FORMATS)
  assert.deepEqual(FORMATS, ['DD-MM-YYYY', 'DD.MM.YYYY'])
  assert.deepEqual(Object.keys(FORMATS), ['0', '1'])
})
