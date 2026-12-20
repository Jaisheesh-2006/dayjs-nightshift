// Written by Still Broken? from a reproducing test #1318
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default

test('dayjs parses 20170719T112552+0000 into the fields shown in the issue', () => {
  const d = dayjs('20170719T112552+0000')
  assert.equal(d.$y, 2017)
  assert.equal(d.$M, 6)
  assert.equal(d.$D, 19)
  assert.equal(d.$W, 3)
  assert.equal(d.$H, 11)
  assert.equal(d.$m, 25)
  assert.equal(d.$s, 52)
  assert.equal(d.$ms, 0)
})
