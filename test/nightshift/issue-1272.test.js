// Written by Still Broken? from a reproducing test #1272
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest;
const assert = require('assert').strict;
const dayjs = require('../../src').default;

dayjs.extend(require('../../src/plugin/utc').default);
dayjs.extend(require('../../src/plugin/timezone').default);

test('daysInMonth() is 30 for April 2020 with and without an explicit timezone', () => {
  assert.strictEqual(dayjs(new Date(2020, 3, 1)).tz().daysInMonth(), 30);
  assert.strictEqual(dayjs(new Date(2020, 3, 1)).tz('America/New_York').daysInMonth(), 30);
});
