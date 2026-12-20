// Written by Still Broken? from a reproducing test #1383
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

test('format "z" gives CEST for Europe/Berlin on 2022-05-22 11:00 UTC', () => {
  const d = dayjs('2022-05-22T11:00:00Z').tz('Europe/Berlin')
  assert.equal(d.format('zzz'), 'Central European Summer Time')
  assert.equal(d.format('z'), 'CEST')
})
