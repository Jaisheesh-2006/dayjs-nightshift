// Written by Still Broken? from a reproducing test #1189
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

test('isSame day is false for UTC dates on 2020-10-13 and 2020-10-12', () => {
  const a = '2020-10-13T03:30:00.000Z'
  const b = '2020-10-12T04:53:43.427Z'
  assert.strictEqual(dayjs(a).isSame(b, 'day'), false)
  assert.strictEqual(dayjs(a).tz('UTC').isSame(b, 'day'), false)
  assert.strictEqual(dayjs(a).tz('UTC').isSame(dayjs(b).tz('UTC'), 'day'), false)
  assert.strictEqual(dayjs(b).tz('UTC').isSame(a, 'day'), false)
  assert.strictEqual(dayjs(a).isSame(dayjs(b).tz('UTC'), 'day'), false)
  assert.strictEqual(dayjs(b).isSame(dayjs(a).tz('UTC'), 'day'), false)
})
