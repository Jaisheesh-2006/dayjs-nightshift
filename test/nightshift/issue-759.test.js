// Written by Still Broken? from a reproducing test #759
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default
const utc = require('../../src/plugin/utc').default

dayjs.extend(utc)

test('dayjs made from a Date object keeps the milliseconds of 1575441029123', () => {
  const fromNumber = dayjs(1575441029123)
  const date = new Date(1575441029123)
  const pairs = [
    [dayjs(date), fromNumber],
    [dayjs.utc(date), dayjs.utc(1575441029123)],
    [dayjs(date).utc(), fromNumber.utc()],
    [dayjs(date).startOf('second').add(123, 'millisecond'), fromNumber],
    [dayjs(date).set('second', 29), fromNumber]
  ]
  pairs.forEach((pair) => {
    const made = pair[0]
    const expected = pair[1]
    assert.equal(made.format('SSS'), '123')
    assert.equal(made.format('SSS'), expected.format('SSS'))
    assert.equal(made.millisecond(), 123)
    assert.equal(made.valueOf(), 1575441029123)
    assert.equal(made.toISOString(), expected.toISOString())
    assert.equal(made.toJSON(), expected.toJSON())
    assert.equal(made.diff(expected, 'millisecond'), 0)
    assert.equal(made.isSame(expected), true)
  })
})
