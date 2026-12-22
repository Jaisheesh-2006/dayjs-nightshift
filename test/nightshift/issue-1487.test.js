// Written by Still Broken? from a reproducing test #1487
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default

dayjs.extend(require('../../src/plugin/utc').default)
dayjs.extend(require('../../src/plugin/timezone').default)

test('tz("Asia/Tokyo") keeps format and toDate consistent with the Tokyo clock', () => {
  const sampleDate = new Date('2021-05-01T00:00:00+09:00')
  const tokyo = dayjs(sampleDate).tz('Asia/Tokyo')

  assert.equal(tokyo.format('YYYY/M'), '2021/5')
  assert.equal(tokyo.toDate().getTime(), 1619794800000)

  const start = tokyo.startOf('day')
  assert.equal(start.format('YYYY/M/D HH:mm'), '2021/5/1 00:00')
  assert.equal(start.toDate().getTime(), 1619794800000)

  const end = tokyo.endOf('day')
  assert.equal(end.format('YYYY/M/D HH:mm:ss'), '2021/5/1 23:59:59')
  assert.equal(end.toDate().getTime(), 1619881199999)
})
