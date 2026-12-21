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

test('dayjs.duration(date1.diff(date2)) creates a duration for the same span', () => {
  const date1 = dayjs('2019-01-25')
  const date2 = dayjs('2018-06-05')
  const diff = date1.diff(date2)
  assert.equal(typeof dayjs.duration, 'function')
  const created = dayjs.duration(diff)
  assert.equal(dayjs.isDuration(created), true)
  assert.equal(created.asMilliseconds(), diff)
  assert.equal(created.milliseconds(), 0)
  assert.equal(created.valueOf(), diff)
  assert.equal(created.add(1, 'day').asMilliseconds(), (diff + (24 * 60 * 60 * 1000)))
})
