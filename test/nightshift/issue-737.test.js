// Written by Still Broken? from a reproducing test #737
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default
const customParseFormat = require('../../src/plugin/customParseFormat').default

dayjs.extend(customParseFormat)

test('customParseFormat marks out-of-range dates from the issue as invalid', () => {
  const dayjsDate = dayjs('00/00/0000 00:00', 'MM/DD/YYYY HH:mm')
  const otherDayjsDate = dayjs('54/42/0000 00:00', 'MM/DD/YYYY HH:mm')

  assert.equal(dayjsDate.isValid(), false)
  assert.equal(otherDayjsDate.isValid(), false)
})
