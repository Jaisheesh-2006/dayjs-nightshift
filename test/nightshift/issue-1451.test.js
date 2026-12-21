// Written by Still Broken? from a reproducing test #1451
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

test('startOf("y") with timezone and utc (issue 1451)', () => {
  const tz = 'America/Puerto_Rico'
  const now = new Date('2021-03-30T12:00:00Z')

  assert.equal(dayjs(now, tz).startOf('y').format(), '2021-01-01T00:00:00-04:00')
  assert.equal(dayjs(now, tz).startOf('y').utc().format(), '2021-01-01T04:00:00Z')
  assert.equal(dayjs(now).tz(tz).startOf('y').format(), '2021-01-01T00:00:00-04:00')
  assert.equal(dayjs(now).tz(tz).startOf('y').utc()
    .format(), '2021-01-01T04:00:00Z')
})
