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

test('tz add(3, month) keeps the 4th of the month (July 4th -> October 4th)', () => {
  dayjs.tz.setDefault('Australia/Sydney');

  ['2021-07-03T14:30:00Z', '2021-07-04T02:00:00Z', '2021-07-04T13:30:00Z'].forEach((iso) => {
    const today = dayjs.utc(iso).tz()
    assert.equal(today.month(), 6)
    assert.equal(today.date(), 4)

    const later = today.add(3, 'month')
    assert.equal(later.month(), 9)
    assert.equal(later.date(), 4)
  })
})
