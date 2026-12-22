// Written by Still Broken? from a reproducing test #1550
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default
const customParseFormat = require('../../src/plugin/customParseFormat').default
const isoWeek = require('../../src/plugin/isoWeek').default

dayjs.extend(customParseFormat)
dayjs.extend(isoWeek)

test('isoWeek(n) keeps the year 2021 set by dayjs("21", "YY")', () => {
  const weeks = [
    [22, 'May 31, 2021', 'June 6, 2021'],
    [23, 'June 7, 2021', 'June 13, 2021'],
    [24, 'June 14, 2021', 'June 20, 2021']
  ]
  weeks.forEach((row) => {
    const week = row[0]
    const d = dayjs('21', 'YY').isoWeek(week)
    assert.equal(d.startOf('isoWeek').format('MMMM D, YYYY'), row[1], `start of week ${week}`)
    assert.equal(d.endOf('isoWeek').format('MMMM D, YYYY'), row[2], `end of week ${week}`)
  })
})
