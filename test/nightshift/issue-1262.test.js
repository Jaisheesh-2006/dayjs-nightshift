// Written by Still Broken? from a reproducing test #1262
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default
const utc = require('../../src/plugin/utc').default
const timezone = require('../../src/plugin/timezone').default

dayjs.extend(utc)
dayjs.extend(timezone)

test('endOf month in Europe/Prague respects daylight saving', () => {
  const feb = dayjs('2021-02-25T22:00:00.000Z').tz('Europe/Prague').endOf('month')
  assert.equal(feb.toISOString(), '2021-02-28T22:59:59.999Z')

  const mar = dayjs('2021-03-25T22:00:00.000Z').tz('Europe/Prague').endOf('month')
  assert.equal(mar.toISOString(), '2021-03-31T21:59:59.999Z')
})
