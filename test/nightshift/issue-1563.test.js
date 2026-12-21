// Written by Still Broken? from a reproducing test #1563
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default

dayjs.extend(require('../../src/plugin/utc').default)
dayjs.extend(require('../../src/plugin/timezone').default)

test('tz date plus 3 months stays on the 4th of the month', () => {
  dayjs.tz.setDefault('Australia/Sydney');

  [
    '2021-07-03T14:30:00Z',
    '2021-07-03T20:00:00Z',
    '2021-07-04T02:00:00Z',
    '2021-07-04T08:00:00Z',
    '2021-07-04T13:30:00Z'
  ].forEach((instant) => {
    const today = dayjs(instant).tz()
    assert.equal(today.date(), 4)
    assert.equal(today.month(), 6)
    assert.equal(today.year(), 2021)

    const later = today.add(3, 'month')
    assert.equal(later.date(), 4)
    assert.equal(later.month(), 9)
    assert.equal(later.year(), 2021)
  })
})
