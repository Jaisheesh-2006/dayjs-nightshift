// Written by Still Broken? from a reproducing test #1241
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default
const customParseFormat = require('../../src/plugin/customParseFormat').default
const utc = require('../../src/plugin/utc').default

dayjs.extend(customParseFormat)
dayjs.extend(utc)

test('dayjs.utc accepts a dayjs object and keeps its date', () => {
  const plainDate = '2018-02-20T23:59:59.000Z'
  const obj = dayjs(plainDate)
  const offsetObj = dayjs(plainDate).utcOffset(60)
  const utcObj = dayjs.utc(plainDate)
  assert.equal(dayjs.utc(plainDate).toISOString(), plainDate)
  assert.equal(dayjs.utc(obj).toISOString(), plainDate)
  assert.equal(dayjs.utc(obj).format('YYYY-MM-DD HH:mm:ss'), '2018-02-20 23:59:59')
  assert.equal(dayjs.utc(obj).valueOf(), obj.valueOf())
  assert.equal(dayjs.utc(obj).isUTC(), true)
  assert.equal(dayjs.utc(offsetObj).toISOString(), plainDate)
  assert.equal(dayjs.utc(utcObj).toISOString(), plainDate)
  assert.equal(dayjs(plainDate).utc().toISOString(), plainDate)
  assert.equal(dayjs(obj).utc().toISOString(), plainDate)
  assert.equal(dayjs.utc(obj.toDate()).toISOString(), plainDate)
})
