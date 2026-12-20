// Written by Still Broken? from a reproducing test #1208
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
dayjs.extend(require('../../src/plugin/customParseFormat').default)

test('isSame by date stays true after converting to America/Phoenix', () => {
  const date = dayjs('2020-11-23T12:00:00-06:00', 'YYYY-MM-DDTHH:mm:ssZ')
  const equivalentDate = dayjs('2020-11-23', 'YYYY-MM-DD', true)
  const goodResult = date.isSame(equivalentDate, 'date')

  const desiredTz = 'America/Phoenix'
  const transformedTzDate = dayjs.tz(date, desiredTz)

  const badResult = transformedTzDate.isSame(equivalentDate, 'date')

  assert.equal(goodResult, true)
  assert.equal(transformedTzDate.format('YYYY-MM-DD'), '2020-11-23')
  assert.equal(badResult, true)
})
