// Written by Still Broken? from a reproducing test #2266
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

dayjs.extend(require('../../src/plugin/utc').default)
dayjs.extend(require('../../src/plugin/timezone').default)

test('minute(0) in a time zone changes only the minute', () => {
  test.mock.timers.enable({ apis: ['Date'], now: new Date('2023-03-23T10:23:09Z') })
  const fmt = 'YYYY-MM-DDTHH:mm:ssZ[Z]'

  const testTime = dayjs().tz('Europe/Dublin')
  assert.equal(testTime.format(fmt), '2023-03-23T10:23:09+00:00Z')
  assert.equal(testTime.minute(0).format(fmt), '2023-03-23T10:00:09+00:00Z')

  // Same rule in summer, when the process zone offset differs from the issue's March date.
  test.mock.timers.reset()
  test.mock.timers.enable({ apis: ['Date'], now: new Date('2023-07-23T10:23:09Z') })
  const summer = dayjs().tz('Europe/Dublin')
  assert.equal(summer.format(fmt), '2023-07-23T11:23:09+01:00Z')
  assert.equal(summer.minute(0).format(fmt), '2023-07-23T11:00:09+01:00Z')
})
