// Written by Still Broken? from a reproducing test #1323
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default

test('issue 1323: format("DD/MM/YYYY h:mm A") of an ISO string with +05:30 offset', () => {
  assert.equal(
    dayjs('2021-01-29T05:24:00+05:30').format('DD/MM/YYYY h:mm A'),
    '08/01/2021 5:24 PM'
  )
})
