// Written by Still Broken? from a reproducing test #1516
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default
dayjs.extend(require('../../src/plugin/duration').default)

test('Duration toISOString keeps signs of mixed positive and negative units', () => {
  assert.equal(dayjs.duration('P6M3D').toISOString(), 'P6M3D')
  assert.equal(dayjs.duration('-P6M3D').toISOString(), '-P6M3D')
  assert.ok(['-P6M-3D', 'P-6M3D'].includes(dayjs.duration('P-6M3D').toISOString()))
  assert.equal(dayjs.duration('P6M-3D').toISOString(), 'P6M-3D')

  assert.equal(dayjs.duration({ months: 6, days: 3 }).toISOString(), 'P6M3D')
  assert.equal(dayjs.duration({ months: -6, days: -3 }).toISOString(), '-P6M3D')
  assert.ok(['-P6M-3D', 'P-6M3D'].includes(dayjs.duration({ months: -6, days: 3 }).toISOString()))
  assert.equal(dayjs.duration({ months: 6, days: -3 }).toISOString(), 'P6M-3D')

  assert.equal(dayjs.duration('P6M4D').toISOString(), 'P6M4D')
  assert.equal(dayjs.duration('-P6M-4D').toISOString(), '-P6M-4D')
  assert.equal(dayjs.duration('P6M-4D').toISOString(), 'P6M-4D')
  assert.equal(dayjs.duration('-P6M4D').toISOString(), '-P6M4D')

  assert.equal(dayjs.duration('PT3H2M').toISOString(), 'PT3H2M')
  assert.equal(dayjs.duration('-PT3H-2M').toISOString(), '-PT3H-2M')
  assert.equal(dayjs.duration('PT3H-2M').toISOString(), 'PT3H-2M')
  assert.equal(dayjs.duration('-PT3H2M').toISOString(), '-PT3H2M')

  assert.equal(dayjs.duration({ months: 6, days: 4 }).toISOString(), 'P6M4D')
  assert.equal(dayjs.duration({ months: -6, days: 4 }).toISOString(), '-P6M-4D')
  assert.equal(dayjs.duration({ months: 6, days: -4 }).toISOString(), 'P6M-4D')
  assert.equal(dayjs.duration({ months: -6, days: -4 }).toISOString(), '-P6M4D')

  assert.equal(dayjs.duration({ hours: 3, minutes: 2 }).toISOString(), 'PT3H2M')
  assert.equal(dayjs.duration({ hours: -3, minutes: 2 }).toISOString(), '-PT3H-2M')
  assert.equal(dayjs.duration({ hours: 3, minutes: -2 }).toISOString(), 'PT3H-2M')
  assert.equal(dayjs.duration({ hours: -3, minutes: -2 }).toISOString(), '-PT3H2M')
})
