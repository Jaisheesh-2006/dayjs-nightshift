// Written by Still Broken? from a reproducing test #1035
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

test('issue 1035: with the Pacific clock in the 12AM hour, the Chicago day is Wednesday', () => {
  // 12:52 AM in Los Angeles (PDT) on 2020-09-09 is 07:52 UTC
  test.mock.timers.enable({ apis: ['Date'], now: new Date('2020-09-09T07:52:00Z') })

  const pacificNow = dayjs().tz('America/Los_Angeles').format('YYYY-MM-DD HH:mm')

  const result = dayjs
    .tz(pacificNow, 'America/Los_Angeles')
    .day(2)
    .hour(23)
    .minute(1)
    .tz('America/Chicago')
    .format('dddd h:mm A [America/Chicago]')

  assert.equal(result.split(' ')[0], 'Wednesday')
})
