// Written by Still Broken? from a reproducing test #1495
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default

dayjs.extend(require('../../src/plugin/localizedFormat').default)
dayjs.extend(require('../../src/plugin/customParseFormat').default)
dayjs.extend(require('../../src/plugin/advancedFormat').default)

test('parsing post meridiem times with an array of formats', () => {
  const formats = ['LT', 'h:mm', 'hh', 'h a', 'h']
  assert.equal(dayjs('3p', formats).format('LT'), '3:00 PM')
  assert.equal(dayjs('3:03 PM', formats).format('LT'), '3:03 PM')
})
