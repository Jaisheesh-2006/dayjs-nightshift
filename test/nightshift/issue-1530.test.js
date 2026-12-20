// Written by Still Broken? from a reproducing test #1530
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default

dayjs.extend(require('../../src/plugin/objectSupport').default)
dayjs.extend(require('../../src/plugin/utc').default)

test('objectSupport should not conflict with the utc constructor', () => {
  const time = '2021-02-28T18:40:10.000Z'
  const d = dayjs.utc(dayjs(time))
  assert.equal(d.toISOString(), '2021-02-28T18:40:10.000Z')
})
