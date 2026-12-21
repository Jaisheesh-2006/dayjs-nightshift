// Written by Still Broken? from a reproducing test #2531
const MockDate = require('mockdate')

const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1]),
  mock: {
    timers: {
      enable: ({ now = 0 } = {}) => MockDate.set(now),
      reset: () => MockDate.reset()
    }
  }
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default
const duration = require('../../src/plugin/duration').default

dayjs.extend(duration)

test('add with a duration of 1.5 seconds keeps the fractional second', () => {
  test.mock.timers.enable({ apis: ['Date'], now: new Date('2020-10-15T12:00:00Z') })

  const startOfDay = dayjs().startOf('day')
  const dur = dayjs.duration({ seconds: 1.5 })

  const addViaMs = startOfDay.add(dur.asMilliseconds(), 'milliseconds')
  const addViaSec = startOfDay.add(dur.asSeconds(), 'seconds')
  const addViaDur = startOfDay.add(dur)

  assert.equal(addViaSec.diff(addViaDur), 0)
  assert.equal(addViaMs.diff(addViaDur), 0)
})
