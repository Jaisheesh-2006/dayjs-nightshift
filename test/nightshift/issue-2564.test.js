// Written by Still Broken? from a reproducing test #2564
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

dayjs.extend(utc)
dayjs.extend(timezone)

test('dayjs.tz(...).add(1, month) keeps the day of the month', () => {
  dayjs.tz.setDefault('UTC')

  assert.equal(
    dayjs.tz('2024-01-15').add(1, 'month').toISOString(),
    '2024-02-15T00:00:00.000Z'
  );

  [
    ['America/Sao_Paulo', '2024-02-15T03:00:00.000Z'],
    ['America/New_York', '2024-02-15T05:00:00.000Z'],
    ['Asia/Tokyo', '2024-02-14T15:00:00.000Z']
  ].forEach(([zone, expected]) => {
    assert.equal(dayjs.tz('2024-01-15', zone).add(1, 'month').toISOString(), expected)
  })
})
