// Written by Still Broken? from a reproducing test #929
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

test('strict parsing with ZZ accepts offsets that differ from the local zone', () => {
  const format = 'YYYY-MM-DD HH:mm:ss ZZ'
  const inputs = [
    '2018-03-01 00:01:00 +0000',
    '2018-04-01 00:01:00 +0000',
    '2018-03-01 00:01:00 +0600',
    '2018-04-01 00:01:00 -0200'
  ]
  inputs.forEach((input) => {
    assert.equal(dayjs(input, format, true).isValid(), true, input)
  })
})
