// Written by Still Broken? from a reproducing test #1151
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

test('tz Europe/Berlin formats 2020-08-04T12:17:00Z as 2020/08/04 14:17', () => {
  const result = dayjs('2020-08-04T12:17:00Z').tz('Europe/Berlin').format('YYYY/MM/DD HH:mm')
  assert.equal(result, '2020/08/04 14:17')
})
