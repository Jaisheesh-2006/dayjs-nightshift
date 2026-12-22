// Written by Still Broken? from a reproducing test #1623
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default
const duration = require('../../src/plugin/duration').default

dayjs.extend(duration)

test('adding a duration object to a dayjs object adds one day', () => {
  const day = dayjs('2021-09-02T10:00:00')
  const modifiedDay = day.add(dayjs.duration({ days: 1 }))

  assert.notEqual(modifiedDay.format(), 'Invalid Date')
  assert.equal(modifiedDay.isValid(), true)
  assert.equal(modifiedDay.format('YYYY-MM-DD HH:mm:ss'), '2021-09-03 10:00:00')
})
