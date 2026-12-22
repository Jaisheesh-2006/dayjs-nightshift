// Written by Still Broken? from a reproducing test #1492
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

test('strict parse with YYYY-MM-DDTHH:mm:ss.SSSZZ is valid for any ISO offset', () => {
  const format = 'YYYY-MM-DDTHH:mm:ss.SSSZZ';
  [
    '2021-04-28T00:00:00.000+0000',
    '2021-04-28T05:30:00.000+0530',
    '2021-04-27T19:00:00.000-0500'
  ].forEach((input) => {
    assert.equal(dayjs(input, format, true).isValid(), true, input)
  })
})
