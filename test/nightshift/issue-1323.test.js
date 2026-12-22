// Written by Still Broken? from a reproducing test #1323
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default

dayjs.extend(require('../../src/plugin/customParseFormat').default)

test('issue 1323: the +05:30 string formats the same whichever way it is parsed', () => {
  const input = '2021-01-29T05:24:00+05:30'
  const pattern = 'DD/MM/YYYY h:mm A'
  const plain = dayjs(input)
  const withFormat = dayjs(input, 'YYYY-MM-DD[T]HH:mm:ssZ')
  assert.equal(withFormat.isValid(), true)
  assert.equal(withFormat.valueOf(), plain.valueOf())
  assert.equal(withFormat.format(pattern), plain.format(pattern))
})
