// Written by Still Broken? from a reproducing test #1534
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default

dayjs.extend(require('../../src/plugin/utc').default)

test('repeated utcOffset(-4) does not shift formatted time across DST boundary', () => {
  const fmt = 'h:mm A'
  const cases = {
    '13th 1xUTC offset': dayjs('2021-03-13T16:00:00.000Z').utcOffset(-4).format(fmt),
    '13th 2xUTC offset': dayjs('2021-03-13T16:00:00.000Z').utcOffset(-4).utcOffset(-4).format(fmt),
    '13th Change UTC offset': dayjs('2021-03-13T16:00:00.000Z')
      .utcOffset(-4)
      .utcOffset(0)
      .utcOffset(-4)
      .format(fmt),
    '14th 1xUTC offset': dayjs('2021-03-14T16:00:00.000Z').utcOffset(-4).format(fmt),
    '14th 2xUTC offset': dayjs('2021-03-14T16:00:00.000Z').utcOffset(-4).utcOffset(-4).format(fmt),
    '14th Change UTC offset': dayjs('2021-03-14T16:00:00.000Z')
      .utcOffset(-4)
      .utcOffset(0)
      .utcOffset(-4)
      .format(fmt)
  }
  Object.keys(cases).forEach((name) => {
    assert.equal(cases[name], '12:00 PM', name)
  })
})
