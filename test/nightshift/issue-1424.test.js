// Written by Still Broken? from a reproducing test #1424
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
const customParseFormat = require('../../src/plugin/customParseFormat').default

dayjs.extend(customParseFormat)

test('strict parsing accepts month-year and 12-hour times that are valid', () => {
  test.mock.timers.enable({ apis: ['Date'], now: new Date('2021-05-31T12:00:00Z') })

  const cases = [
    ['March-2021', 'MMMM-YYYY'],
    ['10:00:00 AM', 'hh:mm:ss A'],
    ['April-2021', 'MMMM-YYYY'],
    ['February-2021', 'MMMM-YYYY'],
    ['December-2021', 'MMMM-YYYY'],
    ['12:00:00 AM', 'hh:mm:ss A'],
    ['12:30:00 PM', 'hh:mm:ss A'],
    ['10:00:00 am', 'hh:mm:ss a'],
    ['09:15:00 PM', 'hh:mm:ss A']
  ]

  const failures = cases
    .filter(c => dayjs(c[0], c[1], true).isValid() !== true)
    .map(c => `${c[0]} / ${c[1]}`)

  assert.deepEqual(failures, [])
  assert.equal(dayjs('March-2021', 'MMMM-YYYY', true).isValid(), true)
  assert.equal(dayjs('10:00:00 AM', 'hh:mm:ss A', true).isValid(), true)
})
