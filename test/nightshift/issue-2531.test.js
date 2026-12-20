// Written by Still Broken? from a reproducing test #2531
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default

dayjs.extend(require('../../src/plugin/duration').default)

test('add with a fractional-second duration does not round the seconds up', () => {
  const startOfDay = dayjs('2024-01-01T00:00:00.000Z').startOf('day')
  const dur = dayjs.duration({ seconds: 1.5 })

  const addViaMs = startOfDay.add(dur.asMilliseconds(), 'milliseconds')
  const addViaSec = startOfDay.add(dur.asSeconds(), 'seconds')
  const addViaDur = startOfDay.add(dur)

  assert.equal(addViaSec.diff(addViaDur), 0)
  assert.equal(addViaMs.diff(addViaDur), 0)
})
