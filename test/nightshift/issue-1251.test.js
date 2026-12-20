// Written by Still Broken? from a reproducing test #1251
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default

test('dayjs("12/30") defaults to the current year instead of 2001', () => {
  const d = dayjs('12/30')
  assert.equal(d.date(), 30)
  assert.notEqual(d.year(), 2001)
  assert.ok(!d.format().startsWith('2001-12-30'))
})
