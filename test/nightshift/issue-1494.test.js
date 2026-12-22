// Written by Still Broken? from a reproducing test #1494
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default
const isSameOrAfter = require('../../src/plugin/isSameOrAfter').default

test('dayjs.extend(window.isSameOrAfter) gives no error (issue 1494)', () => {
  // The UMD build has no property named isSameOrAfter, so window.isSameOrAfter is undefined
  const windowIsSameOrAfter = isSameOrAfter.isSameOrAfter
  let outcome = 'no error'
  try {
    dayjs.extend(windowIsSameOrAfter)
  } catch (e) {
    outcome = e.message
  }
  // The issue reports "Cannot read property '$i' of undefined" and expects "no error"
  assert.equal(outcome, 'no error')
})
