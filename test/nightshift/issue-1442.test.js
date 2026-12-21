// Written by Still Broken? from a reproducing test #1442
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default

test('dayjs source survives String.replace, no "$&&" (should be "$ &&")', () => {
  const proto = Object.getPrototypeOf(dayjs('2021-01-01T00:00:00Z'))
  const source = Object.getOwnPropertyNames(proto)
    .filter(name => typeof proto[name] === 'function')
    .map(name => proto[name].toString())
    .join('\n')
  assert.ok(source.length > 0)

  // A framework that inlines the code through String.replace expands "$&" to the match.
  const inlined = 'MATCH'.replace('MATCH', source)
  assert.equal(inlined, source, 'the "$&" in "else $&& this.$d[$](l)" was expanded')
  assert.equal(source.includes('$&&'), false, 'found "$&&", expected "$ &&"')
})
