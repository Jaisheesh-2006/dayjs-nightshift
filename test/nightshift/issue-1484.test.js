// Written by Still Broken? from a reproducing test #1484
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default

test('dayjs.extend accepts a plugin module with a default export and foo() returns foo', () => {
  const foo = {
    default: (option, dayjsClass) => {
      dayjsClass.prototype.foo = () => 'foo'
    }
  }
  let result
  try {
    dayjs.extend(foo)
    result = dayjs(0).foo()
  } catch (e) {
    result = e.message
  }
  assert.equal(result, 'foo')
})
