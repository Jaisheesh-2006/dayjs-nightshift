// Written by Still Broken? from a reproducing test #1496
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default

test('isDayjs is true for a dayjs object from another dayjs copy', () => {
  const own = dayjs('2021-05-21 11:22:33')
  assert.equal(own.format('YYYY-MM-DD HH:mm:ss'), '2021-05-21 11:22:33')

  // Stand-in for an instance from another dayjs copy (window.dayjs):
  // same own state, but not an instance of this copy's Dayjs class.
  const foreign = Object.assign({}, own)
  assert.equal(foreign instanceof own.constructor, false)
  assert.equal(dayjs.isDayjs(foreign), true)
})
