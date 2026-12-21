// Written by Still Broken? from a reproducing test #639
const MockDate = require('mockdate')

const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1]),
  mock: {
    timers: {
      enable: ({ now = 0 } = {}) => MockDate.set(now),
      reset: () => MockDate.reset()
    }
  }
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default

test('set("month", number).set("year", number) matches string arguments', () => {
  test.mock.timers.enable({ apis: ['Date'], now: new Date('2020-10-15T12:00:00Z') })
  const now = dayjs()
  const expMonth = now.month()
  const expYear = now.year()
  assert.equal(typeof expMonth, 'number')
  assert.equal(typeof expYear, 'number')
  const expirationDate = dayjs()
    .set('month', expMonth)
    .set('year', expYear)
    .format('MMMM, YYYY')
  const fromStrings = dayjs()
    .set('month', String(expMonth))
    .set('year', String(expYear))
    .format('MMMM, YYYY')
  assert.equal(expirationDate, now.format('MMMM, YYYY'))
  assert.equal(expirationDate, fromStrings)
})
