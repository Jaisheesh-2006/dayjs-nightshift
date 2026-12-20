// Written by Still Broken? from a reproducing test #1261
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default

dayjs.extend(require('../../src/plugin/customParseFormat').default)
dayjs.extend(require('../../src/plugin/utc').default)
dayjs.extend(require('../../src/plugin/objectSupport').default)

test("dayjs('18:40:44', 'HH:mm:ss') parses a time string without year, month and day", () => {
  const variants = [
    dayjs('18:40:44', 'HH:mm:ss'),
    dayjs('18:40:44', 'HH:mm:ss', 'en'),
    dayjs('18:40:44', 'HH:mm:ss', true),
    dayjs.utc('18:40:44', 'HH:mm:ss')
  ]
  variants.forEach((d) => {
    assert.equal(d.isValid(), true)
    assert.equal(d.$H, 18)
    assert.equal(d.$m, 40)
    assert.equal(d.$s, 44)
    assert.equal(d.$ms, 0)
    assert.equal(d.format('HH:mm:ss'), '18:40:44')
  })
})
