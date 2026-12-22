// Written by Still Broken? from a reproducing test #1444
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

dayjs.extend(require('../../src/plugin/utc').default)
dayjs.extend(require('../../src/plugin/timezone').default)

test('tz("America/New_York").startOf("month") and other manipulations stay valid', () => {
  // 02:00 UTC on April 1st is still March 31st in New York
  test.mock.timers.enable({ apis: ['Date'], now: new Date('2021-04-01T02:00:00Z') })

  const zoned = dayjs().tz('America/New_York')
  const date = zoned.startOf('month')

  assert.notEqual(date.format(), 'Invalid Date')
  assert.equal(date.isValid(), true)
  assert.equal(date.format().slice(0, 19), '2021-03-01T00:00:00')
  assert.equal(date.month(), zoned.month())
  assert.equal(date.date(), 1)
  assert.equal(date.hour(), 0);

  ['day', 'week', 'year', 'hour'].forEach((unit) => {
    assert.equal(zoned.startOf(unit).isValid(), true, `startOf ${unit}`)
    assert.equal(zoned.endOf(unit).isValid(), true, `endOf ${unit}`)
  })
  assert.equal(zoned.add(1, 'day').isValid(), true)
  assert.equal(zoned.subtract(1, 'month').isValid(), true)
})
