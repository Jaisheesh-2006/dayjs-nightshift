// Written by Still Broken? from a reproducing test #1482
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default
const advancedFormat = require('../../src/plugin/advancedFormat').default
const en = require('../../src/locale/en').default

test('en locale has an ordinal function and Do formats without error (issue 1482)', () => {
  dayjs.extend(advancedFormat)
  dayjs.locale(en)
  assert.equal(typeof en.ordinal, 'function')
  assert.doesNotThrow(() => dayjs().format('dddd, MMM Do, YYYY'))
})
