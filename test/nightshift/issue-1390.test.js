// Written by Still Broken? from a reproducing test #1390
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default

test("format('Y') returns the year '2021' instead of a timezone offset", () => {
  const d = dayjs('2021-03-15T12:00:00Z')
  assert.equal(d.format('Y'), '2021')
})
