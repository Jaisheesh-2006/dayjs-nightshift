// Written by Still Broken? from a reproducing test #1590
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

test('calendar loop from the issue stops once day is no longer before endDay', () => {
  test.mock.timers.enable({ apis: ['Date'], now: new Date('2021-08-15T12:00:00Z') })

  const calendar = []
  const today = dayjs()
  const startDay = today.clone().startOf('month').startOf('week')
  const endDay = today.clone().endOf('month').endOf('week')

  const day = startDay.clone().subtract(1, 'day')

  // Same loop as the issue; the length bound only keeps a runaway loop from hanging the test.
  while (day.isBefore(endDay, 'day') && calendar.length < 1000) {
    calendar.push(Array(7)
      .fill(0)
      .map(() => day.add(1, 'day').clone()))
  }

  assert.equal(day.isBefore(endDay, 'day'), false)
})
