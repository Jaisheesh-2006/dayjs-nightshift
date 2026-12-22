// Written by Still Broken? from a reproducing test #1518
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default

dayjs.extend(require('../../src/plugin/utc').default)
dayjs.extend(require('../../src/plugin/timezone').default)

test('startOf("day").unix() in Europe/Budapest is not 1:00:00 on 17 March 2021', () => {
  const date = dayjs(1615997700000).tz('Europe/Budapest')
  const pattern = 'dddd, D MMMM YYYY H:mm:ss'

  assert.equal(date.format(pattern), 'Wednesday, 17 March 2021 17:15:00')

  const startOfDay = date.startOf('day').unix()
  const shown = dayjs((startOfDay * 1000)).tz('Europe/Budapest').format(pattern)

  assert.notEqual(shown, 'Wednesday, 17 March 2021 1:00:00')
})
