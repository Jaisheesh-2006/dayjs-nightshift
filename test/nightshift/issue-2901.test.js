// Written by Still Broken? from a reproducing test #2901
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

test('dayjs("600", "Hmm") parses as 6:00 AM like "0600" with "HHmm"', () => {
  assert.equal(dayjs('0600', 'HHmm').format('h:mm A'), '6:00 AM')
  assert.equal(dayjs('600', 'Hmm').format('h:mm A'), '6:00 AM')
})
