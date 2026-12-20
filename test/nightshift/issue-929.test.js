// Written by Still Broken? from a reproducing test #929
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default

dayjs.extend(require('../../src/plugin/customParseFormat').default)

test('strict customParseFormat does not return Invalid Date for ZZ offsets', () => {
  const format = 'YYYY-MM-DD HH:mm:ss ZZ'
  const inputs = [
    '2018-03-01 00:01:00 +0000',
    '2018-04-01 00:01:00 +0000',
    '2018-03-01 00:01:00 +0600',
    '2018-04-01 00:01:00 -0200'
  ]
  inputs.forEach((input) => {
    const parsed = dayjs(input, format, true)
    assert.notEqual(String(parsed.$d), 'Invalid Date', `${input} parsed as Invalid Date`)
  })

  const bad = dayjs('2018-04-01 00:01:00 -0200', format, true)
  assert.equal(bad.$y, 2018)
  assert.equal(bad.$M, 3)
  assert.equal(bad.$D, 1)
})
