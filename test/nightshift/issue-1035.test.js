// Written by Still Broken? from a reproducing test #1035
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

test('issue 1035: tz conversion from a 12AM-hour local time lands on Wednesday', () => {
  const result = dayjs
    .tz('2020-09-09 00:30', 'America/Los_Angeles')
    .day(2)
    .hour(23)
    .minute(1)
    .tz('America/Chicago')
    .format('dddd')

  assert.equal(result, 'Wednesday')
})
