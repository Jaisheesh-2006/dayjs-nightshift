// Written by Still Broken? from a reproducing test #673
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default

test('dayjs().toDate() gives the local time of GMT+08:00, not the GMT time', () => {
  const date = dayjs(new Date(76)).toDate()
  const match = /GMT([+-]\d\d)(\d\d)/.exec(date.toString())
  assert.equal(`GMT${match[1]}:${match[2]}`, 'GMT+08:00')
  assert.equal(date.getHours(), 8)
})
