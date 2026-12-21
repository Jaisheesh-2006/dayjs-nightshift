// Written by Still Broken? from a reproducing test #1460
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default
const localeData = require('../../src/plugin/localeData').default

dayjs.extend(localeData)

test('the en locale loaded by dayjs has a formats property', () => {
  const loaded = dayjs().locale('en').$locale()
  assert.equal('formats' in loaded, true)
  assert.equal(typeof loaded.formats, 'object')
})
