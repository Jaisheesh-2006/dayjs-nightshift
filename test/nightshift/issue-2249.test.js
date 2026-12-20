// Written by Still Broken? from a reproducing test #2249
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

test('D MMMM parses 2 января, 2 ноября and 2 декабря into the same year', () => {
  const standalone = ['январь', 'февраль', 'март', 'апрель', 'май', 'июнь', 'июль', 'август', 'сентябрь', 'октябрь', 'ноябрь', 'декабрь']
  const genitive = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря']
  dayjs.locale({ name: 'ru-proof', months: standalone.concat(genitive) })

  assert.equal(dayjs('2023 2 января', 'YYYY D MMMM').toDate().toISOString(), '2023-01-02T00:00:00.000Z')
  assert.equal(dayjs('2023 2 ноября', 'YYYY D MMMM').toDate().toISOString(), '2023-11-02T00:00:00.000Z')
  assert.equal(dayjs('2023 2 декабря', 'YYYY D MMMM').toDate().toISOString(), '2023-12-02T00:00:00.000Z')
})
