// Written by Still Broken? from a reproducing test #670
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default
dayjs.extend(require('../../src/plugin/advancedFormat').default)
dayjs.extend(require('../../src/plugin/customParseFormat').default)

test('issue 670: Dutch locale passed to dayjs parsing gives augustus 28ste', () => {
  // register locally so the global locale stays 'en'
  dayjs.locale({
    name: 'nl',
    weekdays: 'zondag_maandag_dinsdag_woensdag_donderdag_vrijdag_zaterdag'.split('_'),
    months: 'januari_februari_maart_april_mei_juni_juli_augustus_september_oktober_november_december'.split('_'),
    ordinal: n => `[${n}${(n === 1 || n === 8 || n >= 20) ? 'ste' : 'de'}]`
  }, undefined, true)

  // how the pickers' date adapter builds dates: dayjs(value, format, locale)
  const date = dayjs('28 augustus 2019', 'D MMMM YYYY', 'nl')
  assert.equal(date.isValid(), true)
  assert.equal(date.format('MMMM Do'), 'augustus 28ste')
  assert.equal(date.format('MMMM'), 'augustus')
})
