// Written by Still Broken? from a reproducing test #917
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default

test('ISO8601 date with explicit -0400 timezone formats correctly (issue 917)', () => {
  const formatted = dayjs('2020-05-25T11:53:47-0400').format('dddd, MMMM D, YYYY - HH:mm')
  assert.equal(formatted, 'Monday, May 25, 2020 - 11:53')
})
