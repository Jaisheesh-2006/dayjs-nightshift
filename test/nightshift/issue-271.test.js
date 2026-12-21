// Written by Still Broken? from a reproducing test #271
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default

// Issue example: set('date', 30) must give day 30 for fixed dates, as moment does.
test('Set Day to 30 on fixed dates', () => {
  const starts = [
    '2018-01-01T00:00:00.000Z',
    '2018-01-15T12:30:45.000Z',
    '2018-03-31T23:59:59.000Z',
    '2018-05-31T00:00:00.000Z',
    '2018-12-10T08:00:00.000Z'
  ]
  starts.forEach((start) => {
    const result = dayjs(start).set('date', 30)
    assert.equal(result.date(), 30, start)
  })
})
