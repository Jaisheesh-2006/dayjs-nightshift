// Written by Still Broken? from a reproducing test #1423
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default
const advancedFormat = require('../../src/plugin/advancedFormat').default
require('../../src/locale/ru')

dayjs.extend(advancedFormat)

test('Do MMMM in ru locale uses the genitive month name', () => {
  const date = dayjs('2021-03-21T12:00:00').locale('ru')
  assert.equal(date.format('Do MMMM'), '21 марта')
})
