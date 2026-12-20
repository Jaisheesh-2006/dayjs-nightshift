// Written by Still Broken? from a reproducing test #1223
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default

dayjs.extend(require('../../src/plugin/isBetween').default)

test('isBetween includes the start and end dates by default', () => {
  const START_DATE = '2020-10-01'
  const END_DATE = '2020-10-30'

  const candidates = ['2020-09-30', '2020-10-01', '2020-10-30', '2020-10-31']
  const inside = candidates.filter(d => dayjs(d).isBetween(START_DATE, END_DATE))

  assert.deepEqual(inside, ['2020-10-01', '2020-10-30'])
})
