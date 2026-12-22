// Written by Still Broken? from a reproducing test #1226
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
const calendar = require('../../src/plugin/calendar').default

dayjs.extend(calendar)

test('calendar formats a date relative to today (16/11/2020)', () => {
  test.mock.timers.enable({ apis: ['Date'], now: new Date('2020-11-16T12:00:00Z') })

  const formats = {
    sameDay: '[Today]',
    nextDay: '[Tomorrow]',
    nextWeek: 'dddd',
    lastDay: '[Yesterday]',
    lastWeek: '[Last] dddd',
    sameElse: 'DD/MM/YYYY'
  }
  const cases = [
    ['2020-11-17', 'Tomorrow'],
    ['2020-11-15', 'Yesterday'],
    ['2020-11-18', 'Wednesday'],
    ['2020-11-19', 'Thursday'],
    ['2020-11-14', 'Last Saturday'],
    ['2020-12-25', '25/12/2020']
  ]

  const actual = cases.map(([date]) => dayjs(date).calendar(dayjs(), formats))
  const expected = cases.map(([, text]) => text)

  assert.deepEqual(actual, expected)
})
