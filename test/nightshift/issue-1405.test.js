// Written by Still Broken? from a reproducing test #1405
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default

dayjs.extend(require('../../src/plugin/minMax').default)

test('dayjs.max accepts mixed string and Dayjs arguments', () => {
  const expected = dayjs('2021-01-01')

  const first = dayjs.max('2021-01-01', dayjs('2020-01-01'))
  assert.equal(dayjs.isDayjs(first), true)
  assert.equal(first.valueOf(), expected.valueOf())

  const second = dayjs.max('2020-01-01', dayjs('2021-01-01'))
  assert.equal(dayjs.isDayjs(second), true)
  assert.equal(second.valueOf(), expected.valueOf())

  const third = dayjs.max(dayjs('2021-01-01'), '2020-01-01')
  assert.equal(dayjs.isDayjs(third), true)
  assert.equal(third.valueOf(), expected.valueOf())
})
