// Written by Still Broken? from a reproducing test #1434
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default

test('German locale shows the dot in the abbreviated month "Feb." with Do MMM', () => {
  dayjs.locale('de', {
    name: 'de',
    weekdays: 'Sonntag_Montag_Dienstag_Mittwoch_Donnerstag_Freitag_Samstag'.split('_'),
    months: 'Januar_Februar_März_April_Mai_Juni_Juli_August_September_Oktober_November_Dezember'.split('_'),
    ordinal: n => `${n}.`
  })
  const d = dayjs('2021-02-03T12:00:00Z').locale('de')
  assert.equal(d.format('MMM'), 'Feb.')
  assert.equal(d.format('Do MMM'), '3. Feb.')
})
