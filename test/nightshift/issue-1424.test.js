// Written by Still Broken? from a reproducing test #1424
const MockDate = require('mockdate')

const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1]),
  mock: {
    timers: {
      enable: ({ now = 0 } = {}) => MockDate.set(now),
      reset: () => MockDate.reset()
    }
  }
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default
const customParseFormat = require('../../src/plugin/customParseFormat').default

dayjs.extend(customParseFormat)

test('strict parsing of month-year and 12-hour time is valid on the 31st', () => {
  test.mock.timers.enable({ apis: ['Date'], now: new Date('2020-10-31T12:00:00Z') })

  assert.equal(dayjs('March-2021', 'MMMM-YYYY').isValid(), true)
  assert.equal(dayjs('10:00:00 AM', 'hh:mm:ss A').isValid(), true)

  assert.equal(dayjs('March-2021', 'MMMM-YYYY', true).isValid(), true)
  assert.equal(dayjs('10:00:00 AM', 'hh:mm:ss A', true).isValid(), true)

  assert.equal(dayjs('April-2021', 'MMMM-YYYY', true).isValid(), true)
  assert.equal(dayjs('February-2021', 'MMMM-YYYY', true).isValid(), true)
})
