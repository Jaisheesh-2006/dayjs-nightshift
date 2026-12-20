// Written by Still Broken? from a reproducing test #2459
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default

dayjs.extend(require('../../src/plugin/utc').default)

test('dayjs.utc parses fractional seconds without Z correctly', () => {
  let d = dayjs.utc('2022-10-01T11:34:02.02')
  assert.equal(d.format('SSS'), '020')
  assert.equal(d.toISOString(), '2022-10-01T11:34:02.020Z')

  d = dayjs.utc('2022-10-01T11:34:02.2')
  assert.equal(d.format('SSS'), '200')
  assert.equal(d.toISOString(), '2022-10-01T11:34:02.200Z')

  d = dayjs.utc('2022-10-01T11:34:02.020')
  assert.equal(d.format('SSS'), '020')
  assert.equal(d.toISOString(), '2022-10-01T11:34:02.020Z')

  d = dayjs.utc('2022-10-01T11:34:02.02Z')
  assert.equal(d.format('SSS'), '020')
  assert.equal(d.toISOString(), '2022-10-01T11:34:02.020Z')
})
