// Written by Still Broken? from a reproducing test #1456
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

test('isAfter works with dayjs.tz dates', () => {
  dayjs.tz.setDefault('Europe/Berlin')

  const before = dayjs.tz('01.03.2021 20:00:00', 'MM.DD.YYYY HH:mm', 'Europe/Berlin')
  const after = dayjs.tz('01.03.2021 20:30:00', 'MM.DD.YYYY HH:mm', 'Europe/Berlin') // 30 minutes later

  assert.equal(after.isAfter(before), true)
  assert.equal(before.isAfter(after), false)
  assert.equal(before.format(), '2021-01-03T20:00:00+01:00')
  assert.equal(after.format(), '2021-01-03T20:30:00+01:00')
})
