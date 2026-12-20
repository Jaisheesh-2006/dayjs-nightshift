// Written by Still Broken? from a reproducing test #934
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default

test('JSON.stringify preserves the timezone offset of the parsed timestamp', () => {
  const timestamp = dayjs('2019-11-26T17:28:35.518+03:00')
  const actualJson = JSON.stringify(timestamp)
  const expectedJson = '"2019-11-26T17:28:35.518+03:00"'
  assert.equal(actualJson, expectedJson)
})
