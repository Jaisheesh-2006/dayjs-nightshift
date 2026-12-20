// Written by Still Broken? from a reproducing test #1227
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
dayjs.extend(require('../../src/plugin/customParseFormat').default)

test('dayjs() constructor carries the default timezone set by dayjs.tz.setDefault', () => {
  dayjs.tz.setDefault('America/New_York')

  const d = dayjs('20/11/2020', 'DD/MM/YYYY')
  const viaTz = dayjs.tz('20/11/2020', 'DD/MM/YYYY', 'America/New_York')

  assert.equal(d.format('DD/MM/YYYY'), '20/11/2020')
  assert.equal(d.$x.$timezone, 'America/New_York')
  assert.equal(d.utcOffset(), viaTz.utcOffset())
  assert.equal(d.valueOf(), viaTz.valueOf())
})
