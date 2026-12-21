// Written by Still Broken? from a reproducing test #1249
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

dayjs.extend(require('../../src/plugin/utc').default)
dayjs.extend(require('../../src/plugin/timezone').default)

test('dayjs().tz().toDate() with default Asia/Shanghai is the same instant as dayjs()', () => {
  test.mock.timers.enable({ apis: ['Date'], now: new Date('2020-12-04T15:45:37+01:00') })

  const format = 'ddd MMM DD YYYY HH:mm:ss'
  const plain = dayjs(dayjs().toDate()).tz('Europe/Paris').format(format)

  dayjs.tz.setDefault('Asia/Shanghai')

  const zoned = dayjs(dayjs().tz().toDate()).tz('Europe/Paris').format(format)

  assert.equal(plain, 'Fri Dec 04 2020 15:45:37')
  assert.equal(zoned, 'Fri Dec 04 2020 15:45:37')
})
