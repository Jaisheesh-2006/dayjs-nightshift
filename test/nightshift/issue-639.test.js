// Written by Still Broken? from a reproducing test #639
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default

test('set("month", number).set("year", number) gives the same result as the issue expects', () => {
  const expMonth = 1
  const expYear = 2020
  assert.equal(typeof expMonth, 'number')
  assert.equal(typeof expYear, 'number')
  const expirationDate = dayjs('2019-01-31T12:00:00')
    .set('month', expMonth)
    .set('year', expYear)
    .format('MMMM, YYYY')
  const fromStrings = dayjs('2019-01-31T12:00:00')
    .set('month', String(expMonth))
    .set('year', String(expYear))
    .format('MMMM, YYYY')
  assert.equal(expirationDate, 'February, 2020')
  assert.equal(fromStrings, expirationDate)
})
