// Written by Still Broken? from a reproducing test #929
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest;
const assert = require('assert').strict;
const dayjs = require('../../src').default;

dayjs.extend(require('../../src/plugin/customParseFormat').default);
dayjs.extend(require('../../src/plugin/utc').default);

test('strict parsing with ZZ returns the date written in the string', () => {
  const format = 'YYYY-MM-DD HH:mm:ss ZZ';
  const cases = [
    ['2018-03-01 00:01:00 +0000', 0],
    ['2018-04-01 00:01:00 +0000', 0],
    ['2018-03-01 00:01:00 +0600', 360],
    ['2018-04-01 00:01:00 -0200', -120]
  ];
  cases.forEach(([input, offset]) => {
    const parsed = dayjs(input, format, true);
    assert.equal(parsed.utcOffset(offset).format(format), input);
  });
});
