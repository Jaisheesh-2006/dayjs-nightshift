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

test('en locale has formats, so localeData().longDateFormat works', () => {
  const data = dayjs('2020-10-15').localeData()
  assert.equal(Object.keys(dayjs.Ls.en).includes('formats'), true)
  assert.equal(typeof data.longDateFormat, 'function')
  assert.doesNotThrow(() => data.longDateFormat('L'))
})
