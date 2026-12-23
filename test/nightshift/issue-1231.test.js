// Written by Still Broken? from a reproducing test #1231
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
const badMutable = require('../../src/plugin/badMutable').default

test('badMutable keeps timezone after startOf', () => {
  dayjs.extend(utc)
  dayjs.extend(timezone)
  dayjs.extend(badMutable)

  const badDayUTC = dayjs.tz('2020-01-01', 'Europe/London')
  const badDayBrazil = dayjs.tz(badDayUTC, 'America/Sao_Paulo').startOf('day')

  assert.equal(badDayUTC.format('YYYY-MM-DD HH:mm:ss'), '2020-01-01 00:00:00')
  assert.equal(badDayBrazil.format('YYYY-MM-DD HH:mm:ss'), '2019-12-31 00:00:00')
})
