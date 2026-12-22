// Written by Still Broken? from a reproducing test #1451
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

test('startOf("y") on a tz instance uses the zone offset of January 1st', () => {
  const puertoRico = 'America/Puerto_Rico'
  const base = new Date('2021-03-30T12:00:00Z')

  assert.equal(dayjs(base).tz(puertoRico).startOf('y').format(), '2021-01-01T00:00:00-04:00')
  assert.equal(dayjs(base).tz(puertoRico).startOf('y').utc()
    .format(), '2021-01-01T04:00:00Z')

  // Same rule in a zone whose offset in July differs from its offset on January 1st.
  const newYork = 'America/New_York'
  const summer = new Date('2021-07-15T12:00:00Z')

  assert.equal(dayjs(summer).tz(newYork).startOf('y').format(), '2021-01-01T00:00:00-05:00')
  assert.equal(dayjs(summer).tz(newYork).startOf('y').utc()
    .format(), '2021-01-01T05:00:00Z')
})
