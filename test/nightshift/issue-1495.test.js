// Written by Still Broken? from a reproducing test #1495
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default
const customParseFormat = require('../../src/plugin/customParseFormat').default
const advancedFormat = require('../../src/plugin/advancedFormat').default
const localizedFormat = require('../../src/plugin/localizedFormat').default

dayjs.extend(customParseFormat)
dayjs.extend(advancedFormat)
dayjs.extend(localizedFormat)

test('parsing with an array of formats honours the post meridiem', () => {
  const formats = ['LT', 'h:mm', 'hh', 'h a', 'h']
  const cases = [
    ['3p', '3:00 PM'],
    ['3:03 PM', '3:03 PM']
  ]
  cases.forEach((c) => {
    assert.equal(dayjs(c[0], formats).format('LT'), c[1])
  })
})
