// Written by Still Broken? from a reproducing test #917
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default
dayjs.extend(require('../../src/plugin/utc').default)

test('ISO8601 date with explicit -0400 offset parses and formats (issue 917)', () => {
  const d = dayjs('2020-05-25T11:53:47-0400')
  assert.equal(d.isValid(), true)
  assert.equal(d.format('dddd, MMMM D, YYYY - HH:mm') === 'Invalid Date', false)
  assert.equal(
    d.utcOffset(-240).format('dddd, MMMM D, YYYY - HH:mm'),
    'Monday, May 25, 2020 - 11:53'
  )
})
