// Written by Still Broken? from a reproducing test #1271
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

test('adding days in Europe/London across the DST change keeps local midnight', () => {
  const date1 = dayjs.tz('2020-10-24', 'Europe/London').add(2, 'day').toISOString()
  const date2 = dayjs.tz('2020-10-26', 'Europe/London').toISOString()

  assert.equal(date2, '2020-10-26T00:00:00.000Z')
  assert.equal(date1, date2)
})
