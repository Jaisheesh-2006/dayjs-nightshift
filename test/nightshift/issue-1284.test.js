// Written by Still Broken? from a reproducing test #1284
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
dayjs.extend(require('../../src/plugin/localizedFormat').default)

test('UTC date can be formatted in the Moscow timezone (GMT+0300)', () => {
  const date = dayjs.utc('2020-12-20T23:30:00.000')
  assert.equal(date.format(), '2020-12-20T23:30:00Z')

  const moscow = date.tz('Europe/Moscow')
  assert.equal(moscow.format(), '2020-12-21T02:30:00+03:00')
  assert.equal(moscow.format('LLL'), 'December 21, 2020 2:30 AM')
})
