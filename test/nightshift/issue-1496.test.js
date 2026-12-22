// Written by Still Broken? from a reproducing test #1496
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default

test('isDayjs is true for a dayjs instance that is not of this copy of the Dayjs class', () => {
  // issue 1: expect true
  assert.equal(dayjs.isDayjs(dayjs()), true)

  // A plain copy of an instance's own fields has no Dayjs prototype, so it is not an
  // instanceof this copy's Dayjs class, like an instance made by another copy (window.dayjs).
  const own = dayjs('2021-05-21 11:22:33')
  const foreign = Object.assign({}, own)
  assert.equal(foreign instanceof own.constructor, false)

  // issue 1: expect true for a dayjs object from another copy
  assert.equal(dayjs.isDayjs(foreign), true)
})
