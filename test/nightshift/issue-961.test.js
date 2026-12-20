// Written by Still Broken? from a reproducing test #961
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default

test('Latin locale "la" provides the Roman Catholic weekday names', () => {
  assert.equal(dayjs.locale('la'), 'la')
  const expected = [
    'Dominica',
    'feria secunda',
    'feria tertia',
    'feria quarta',
    'feria quinta',
    'feria sexta',
    'Sabbato'
  ]
  // 2020-01-05 is a Sunday
  const actual = expected.map((_, i) => dayjs('2020-01-05').add(i, 'day').locale('la').format('dddd'))
  assert.deepEqual(actual, expected)
})
