// Written by Still Broken? from a reproducing test #1558
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default
const utc = require('../../src/plugin/utc').default
const timezone = require('../../src/plugin/timezone').default
const advancedFormat = require('../../src/plugin/advancedFormat').default
const localizedFormat = require('../../src/plugin/localizedFormat').default

dayjs.extend(utc)
dayjs.extend(timezone)
dayjs.extend(advancedFormat)
dayjs.extend(localizedFormat)

test('format of an invalid date with a z token returns Invalid Date instead of throwing', () => {
  const throws = (fn) => { try { fn(); return false } catch (error) { return true } }
  assert.equal(throws(() => dayjs(null).format('lll')), false)
  assert.equal(throws(() => dayjs(null).format('lll z')), false)
  assert.equal(dayjs(null).format('lll'), 'Invalid Date')
  assert.equal(dayjs(null).format('lll z'), 'Invalid Date')
})
