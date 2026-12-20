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

test('add(3, month) on a tz() date gives the 4th of October', () => {
  dayjs.tz.setDefault('Australia/Sydney')

  const today = dayjs('2021-07-04T02:00:00Z').tz()
  assert.equal(today.date(), 4)
  assert.equal(today.format('MMMM'), 'July')
  assert.equal(today.year(), 2021)

  const later = today.add(3, 'month')
  assert.equal(later.date(), 4)
  assert.equal(later.format('MMMM'), 'October')
  assert.equal(later.year(), 2021)
})
