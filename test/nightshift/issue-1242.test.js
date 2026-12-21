// Written by Still Broken? from a reproducing test #1242
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default
require('../../src/locale/en-gb')
const customParseFormat = require('../../src/plugin/customParseFormat').default

test('dayjs exposes locale and extend as functions that work for en-gb and customParseFormat', () => {
  assert.equal(typeof dayjs.locale, 'function')
  assert.equal(typeof dayjs.extend, 'function')
  assert.equal(dayjs.locale('en-gb'), 'en-gb')
  assert.equal(dayjs.locale(), 'en-gb')
  assert.equal(dayjs.extend(customParseFormat), dayjs)
  assert.equal(typeof dayjs().customParseFormat, 'undefined')
  assert.equal(dayjs.locale(), 'en-gb')
})
