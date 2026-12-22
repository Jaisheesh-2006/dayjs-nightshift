// Written by Still Broken? from a reproducing test #1561
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default
const customParseFormat = require('../../src/plugin/customParseFormat').default

dayjs.extend(customParseFormat)

test('issue 1561: strict customParseFormat with meridiem is valid', () => {
  const time = dayjs(
    '04:59:00.900 PM',
    ['HH:mm:ss.SSSSSSS', 'HH:mm:ss', 'HH:mm', 'h:mm A', 'h:mm:ss A', 'h:mm:ss.SSS A'],
    true
  )
  const parsed = dayjs(
    '2021-06-30T16:55+00:00',
    [
      'MM-DD-YYYY h:mm A',
      'MM-DD-YYYY h:mm:ss A',
      'MM-DD-YYYY h:mm:ss.SSSSSSSSS A',
      'YYYY-MM-DD[T]HH:mm:ss.SSSSSSSSSZ',
      'YYYY-MM-DD[T]HH:mm:ssZ',
      'YYYY-MM-DD[T]HH:mmZ'
    ],
    true
  )
  const withMeridiem = dayjs('04:59:00.900 PM', 'h:mm:ss.SSS A', true)
  const withoutMeridiem = dayjs('04:59:00.900', 'HH:mm:ss.SSS', true)

  assert.equal(withoutMeridiem.isValid(), true)
  assert.equal(withMeridiem.isValid(), true)
  assert.equal(time.isValid(), true)
  assert.equal(parsed.isValid(), true)
})
