// Written by Still Broken? from a reproducing test #1530
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default
const objectSupport = require('../../src/plugin/objectSupport').default
const utc = require('../../src/plugin/utc').default

dayjs.extend(objectSupport)
dayjs.extend(utc)

test('objectSupport does not conflict with the utc constructor', () => {
  const time = '2021-02-28 19:40:10'
  const d = dayjs.utc(dayjs(time))
  assert.equal(d.toISOString(), dayjs(time).toISOString())
  assert.equal(d.format('YYYY-MM-DD HH:mm:ss'), time)
})
