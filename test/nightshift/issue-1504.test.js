// Written by Still Broken? from a reproducing test #1504
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default
const advancedFormat = require('../../src/plugin/advancedFormat').default
const customParseFormat = require('../../src/plugin/customParseFormat').default

dayjs.extend(advancedFormat)
dayjs.extend(customParseFormat)

test('dayjs(1360013296, "X") parses the number as unix seconds', () => {
  const d = dayjs(1360013296, 'X')
  assert.equal(d.isValid(), true)
  assert.equal(d.unix(), 1360013296)
  assert.equal(d.toISOString(), '2013-02-04T21:28:16.000Z')
})
