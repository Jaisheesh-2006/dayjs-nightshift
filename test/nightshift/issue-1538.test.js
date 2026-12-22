// Written by Still Broken? from a reproducing test #1538
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default
const duration = require('../../src/plugin/duration').default

dayjs.extend(duration)

test('dayjs.duration builds a duration object from a diff', () => {
  const date1 = dayjs('2019-01-25')
  const date2 = dayjs('2018-06-05')
  assert.equal(typeof dayjs.duration, 'function')
  const created = dayjs.duration(date1.diff(date2))
  assert.equal(typeof created, 'object')
  assert.equal(dayjs.isDuration(created), true)
  assert.equal(created.years(), 0)
  assert.equal(created.months(), 7)
  assert.equal(created.days(), 24)
})
