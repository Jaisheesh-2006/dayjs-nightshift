// Written by Still Broken? from a reproducing test #1415
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default
dayjs.extend(require('../../src/plugin/utc').default)

test('formatting 1910-10-25 with a -00:30 offset and parsing it again does not drift', () => {
  const expected = '1910-10-25T00:00:00-00:30'

  const first = dayjs('1910-10-25').utcOffset(-30, true)
  assert.equal(first.format(), expected)

  const second = dayjs(first.format()).utcOffset(-30)
  assert.equal(second.format(), expected)

  const third = dayjs(second.format()).utcOffset(-30)
  assert.equal(third.format(), expected)

  const fromIssue = dayjs('1910-10-25T00:00:00-00:30').utcOffset('-00:30')
  assert.equal(fromIssue.format(), expected)
})
