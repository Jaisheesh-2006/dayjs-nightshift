// Written by Still Broken? from a reproducing test #1606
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

test('tz(Etc/GMT or UTC).hour(12).unix() gives 12:00 GMT', () => {
  ['Etc/GMT', 'UTC'].forEach((zone) => {
    assert.equal(dayjs('2021-08-14').tz(zone).hour(12).unix(), 1628942400, zone)
  })
})
