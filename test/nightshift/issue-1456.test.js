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

test('isAfter works with dayjs.tz dates in Europe/Berlin', () => {
  if (typeof dayjs.tz.setDefault === 'function') {
    dayjs.tz.setDefault('Europe/Berlin')
  }

  const before = dayjs.tz('01.03.2021 21:00:00', 'DD.MM.YYYY HH:mm', 'Europe/Berlin')
  const after = dayjs.tz('01.03.2021 21:30:00', 'DD.MM.YYYY HH:mm', 'Europe/Berlin')

  assert.equal(after.isAfter(before), true)
  assert.equal(before.isAfter(after), false)
})
