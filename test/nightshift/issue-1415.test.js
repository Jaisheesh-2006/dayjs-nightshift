// Written by Still Broken? from a reproducing test #1415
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

test('re-parsing the formatted 1910-10-25 in Europe/Lisbon does not lose minutes', () => {
  const zone = 'Europe/Lisbon'
  const first = dayjs.tz('1910-10-25', zone).format()
  assert.equal(first.startsWith('1910-10-25T00:00:00'), true)

  const second = dayjs(first).tz(zone).format()
  assert.equal(second, first)

  const third = dayjs(second).tz(zone).format()
  assert.equal(third, first)
})
