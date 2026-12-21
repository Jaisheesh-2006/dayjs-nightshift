// Written by Still Broken? from a reproducing test #1442
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default

test('minified dayjs is safe in String.replace: no "$&" such as "else $&& this.$d[$](l)"', () => {
  const proto = Object.getPrototypeOf(dayjs('2021-01-01T00:00:00Z'))
  const sources = [dayjs.toString()];
  [proto, dayjs].forEach((target) => {
    Object.getOwnPropertyNames(target).forEach((name) => {
      const desc = Object.getOwnPropertyDescriptor(target, name)
      if (desc && (typeof desc.value === 'function')) {
        sources.push(desc.value.toString())
      }
    })
  })
  const source = sources.join('\n')
  assert.ok(source.length > 0)

  // A framework that inlines the module with String.replace gets "$&" expanded to the match.
  const inlined = '@@MATCH@@'.replace('@@MATCH@@', source)
  assert.equal(inlined.includes('@@MATCH@@'), false, 'source was altered by "$&" expansion')
  assert.equal(inlined, source)

  // The issue's snippet is "else $&& this.$d[$](l)"; the sequence "$&&" must not appear.
  assert.equal(source.includes('$&&'), false, 'found "$&&" in the source')
})
