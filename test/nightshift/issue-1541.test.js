// Written by Still Broken? from a reproducing test #1541
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default

test('new dayjs.Dayjs() does not throw the error from issue #1541', () => {
  const errorText = (make) => {
    try {
      make()
      return 'no error'
    } catch (e) {
      return String(e)
    }
  }
  const issueError = 'TypeError: dayjs.Dayjs is not a constructor'
  assert.notEqual(errorText(() => new dayjs.Dayjs()), issueError)
})
