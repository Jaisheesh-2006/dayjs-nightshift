// Written by Still Broken? from a reproducing test #1541
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default

test('new dayjs.Dayjs() does not fail with "dayjs.Dayjs is not a constructor"', () => {
  let outcome = ''
  try {
    const demo = new dayjs.Dayjs()
    outcome = String(demo.isValid())
  } catch ({ message }) {
    outcome = message
  }
  assert.notEqual(outcome, 'dayjs.Dayjs is not a constructor')
})
