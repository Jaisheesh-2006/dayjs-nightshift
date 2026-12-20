// Written by Still Broken? from a reproducing test #2266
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

test('setting minute in a timezone keeps the hour', () => {
  let testTime = dayjs('2023-03-23T10:23:09Z').tz('Europe/Dublin')
  assert.equal(testTime.format('YYYY-MM-DDTHH:mm:ssZ[Z]'), '2023-03-23T10:23:09+00:00Z')
  testTime = testTime.minute(0)
  assert.equal(testTime.format('YYYY-MM-DDTHH:mm:ssZ[Z]'), '2023-03-23T10:00:09+00:00Z')
})
