// Written by Still Broken? from a reproducing test #1514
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

test('dayjs(null) works for every overload listed in the issue', () => {
  const overloads = [
    () => dayjs(null),
    () => dayjs(null, 'YYYY-MM-DD', true),
    () => dayjs(null, 'YYYY-MM-DD', 'en', true)
  ]
  const results = overloads.map(call => call())
  results.forEach((result) => {
    assert.equal(dayjs.isDayjs(result), true)
    assert.doesNotThrow(() => result.format())
    assert.doesNotThrow(() => result.toDate())
  })
})
