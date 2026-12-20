// Written by Still Broken? from a reproducing test #1237
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest;
const assert = require('assert').strict;
const dayjs = require('../../src').default;

test('dayjs parses years 0000 and 0001 correctly', () => {
  const d1 = dayjs('0001-01-01', 'YYYY-MM-DD');
  assert.equal(d1.year(), 1);
  assert.equal(d1.month(), 0);
  assert.equal(d1.date(), 1);

  const d0 = dayjs('0000-01-01', 'YYYY-MM-DD');
  assert.equal(d0.year(), 0);
  assert.equal(d0.month(), 0);
  assert.equal(d0.date(), 1);
});
