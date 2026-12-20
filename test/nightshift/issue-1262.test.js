// Written by Still Broken? from a reproducing test #1262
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

test('endOf month in Europe/Prague respects daylight saving', () => {
  assert.equal(
    dayjs('2021-02-25T22:00:00.000Z').tz('Europe/Prague').endOf('month').toISOString(),
    '2021-02-28T22:59:59.999Z'
  )
  assert.equal(
    dayjs('2021-03-25T22:00:00.000Z').tz('Europe/Prague').endOf('month').toISOString(),
    '2021-03-31T21:59:59.999Z'
  )
})
