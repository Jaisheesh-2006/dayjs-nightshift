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

test('pre-1911 Portuguese date keeps its wall-clock time when its formatted output is parsed again', () => {
  const zone = 'Europe/Lisbon'
  const wall = 'YYYY-MM-DDTHH:mm:ss'

  const first = dayjs.tz('1910-10-25', zone)
  assert.equal(first.format(wall), '1910-10-25T00:00:00')

  const second = dayjs(first.format()).tz(zone)
  assert.equal(second.format(wall), '1910-10-25T00:00:00')

  const third = dayjs(second.format()).tz(zone)
  assert.equal(third.format(wall), '1910-10-25T00:00:00')
})
