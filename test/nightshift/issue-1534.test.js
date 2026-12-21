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
  const march13 = '2021-03-13T16:00:00.000Z'
  const march14 = '2021-03-14T16:00:00.000Z'

  assert.equal(dayjs(march13).utcOffset(-4).format(fmt), '12:00 PM')
  assert.equal(dayjs(march13).utcOffset(-4).utcOffset(-4).format(fmt), '12:00 PM')
  assert.equal(
    dayjs(march13).utcOffset(-4).utcOffset(0).utcOffset(-4)
      .format(fmt),
    '12:00 PM'
  )

  assert.equal(dayjs(march14).utcOffset(-4).format(fmt), '12:00 PM')
  assert.equal(dayjs(march14).utcOffset(-4).utcOffset(-4).format(fmt), '12:00 PM')
  assert.equal(
    dayjs(march14).utcOffset(-4).utcOffset(0).utcOffset(-4)
      .format(fmt),
    '12:00 PM'
  )
})
