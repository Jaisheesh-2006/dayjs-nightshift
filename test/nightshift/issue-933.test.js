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

test('parses separator-less strings with a forced format', () => {
  const cases = [
    ['02022000', 'DDMMYYYY', 'DD/MM/YYYY', '02/02/2000'],
    ['20000202', 'YYYYMMDD', 'DD/MM/YYYY', '02/02/2000'],
    ['020200', 'DDMMYY', 'DD/MM/YYYY', '02/02/2000'],
    ['020220001230', 'DDMMYYYYHHmm', 'DD/MM/YYYY HH:mm', '02/02/2000 12:30']
  ]
  cases.forEach(([input, parseFormat, outFormat, expected]) => {
    assert.equal(dayjs(input, parseFormat).format(outFormat), expected)
    assert.equal(dayjs(input, parseFormat, true).format(outFormat), expected)
  })
})
