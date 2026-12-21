// Written by Still Broken? from a reproducing test #1534
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default
const utc = require('../../src/plugin/utc').default

dayjs.extend(utc)

test('repeated utcOffset(-4) keeps the formatted time at 12:00 PM', () => {
  const fmt = 'h:mm A'
  const result = {
    '13th 1xUTC offset': dayjs('2021-03-13T16:00:00.000Z').utcOffset(-4).format(fmt),
    '13th 2xUTC offset': dayjs('2021-03-13T16:00:00.000Z')
      .utcOffset(-4)
      .utcOffset(-4)
      .format(fmt),
    '13th Change UTC offset': dayjs('2021-03-13T16:00:00.000Z')
      .utcOffset(-4)
      .utcOffset(0)
      .utcOffset(-4)
      .format(fmt),
    '14th 1xUTC offset': dayjs('2021-03-14T16:00:00.000Z').utcOffset(-4).format(fmt),
    '14th 2xUTC offset': dayjs('2021-03-14T16:00:00.000Z')
      .utcOffset(-4)
      .utcOffset(-4)
      .format(fmt),
    '14th Change UTC offset': dayjs('2021-03-14T16:00:00.000Z')
      .utcOffset(-4)
      .utcOffset(0)
      .utcOffset(-4)
      .format(fmt)
  }
  assert.deepEqual(result, {
    '13th 1xUTC offset': '12:00 PM',
    '13th 2xUTC offset': '12:00 PM',
    '13th Change UTC offset': '12:00 PM',
    '14th 1xUTC offset': '12:00 PM',
    '14th 2xUTC offset': '12:00 PM',
    '14th Change UTC offset': '12:00 PM'
  })
})
