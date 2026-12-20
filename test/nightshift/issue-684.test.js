// Written by Still Broken? from a reproducing test #684
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default

test('issue 684: diff in day between 2019-09-28T23:00:00 and 2019-09-29T00:00:00', () => {
  const start = dayjs('2019-09-28T23:00:00')
  const end = dayjs('2019-09-29T00:00:00')
  assert.equal(end.diff(start, 'day'), 1)
  assert.equal(end.diff(start, 'hour'), 1)
  assert.equal(end.diff(start, 'minute') % 60, 0)
})
