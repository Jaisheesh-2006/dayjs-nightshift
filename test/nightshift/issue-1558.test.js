// Written by Still Broken? from a reproducing test #1558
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
dayjs.extend(require('../../src/plugin/localizedFormat').default)
dayjs.extend(require('../../src/plugin/advancedFormat').default)

function run(fmt) {
  try {
    return dayjs(null).format(fmt)
  } catch (e) {
    return `threw ${String(e && e.name)}: ${String(e && e.message)}`
  }
}

test('format on dayjs(null) returns "Invalid Date" instead of throwing', () => {
  assert.equal(run('lll'), 'Invalid Date')
  assert.equal(run('lll z'), 'Invalid Date')
})
