// Written by Still Broken? from a reproducing test #1366
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default
const weekOfYear = require('../../src/plugin/weekOfYear').default
const updateLocale = require('../../src/plugin/updateLocale').default

dayjs.extend(weekOfYear)
dayjs.extend(updateLocale)

test('the week holding 2021-01-01 is week 1, for any week start', () => {
  [0, 1, 2, 3, 4, 6].forEach((weekStart) => {
    dayjs.updateLocale('en', { weekStart })

    const first = dayjs('2021').startOf('week')
    const label = `weekStart ${weekStart}`
    assert.equal(first.week(), 1, `${label}: week of ${first.format('YYYY-MM-DD')}`)
    assert.equal(
      first.week(1).format('YYYY-MM-DD'),
      first.format('YYYY-MM-DD'),
      `${label}: week(1) of ${first.format('YYYY-MM-DD')}`
    )

    const last = dayjs('2021').endOf('week').startOf('day')
    const lastDec = dayjs('2020-12-31')
    assert.equal(lastDec.week(), 1, `${label}: week of 2020-12-31`)
    assert.equal(last.week(1).format('YYYY-MM-DD'), last.format('YYYY-MM-DD'), label)
  })

  dayjs.updateLocale('en', { weekStart: 1 })
  assert.equal(dayjs('2021').day(1).week(1).format('YYYY-MM-DD'), '2020-12-28')
})
