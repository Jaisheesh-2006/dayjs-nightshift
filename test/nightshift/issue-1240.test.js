// Written by Still Broken? from a reproducing test #1240
const nodeTest = Object.assign((name, ...rest) => global.it(name, rest[rest.length - 1]), {
  test: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  it: (name, ...rest) => global.it(name, rest[rest.length - 1]),
  describe: (name, ...rest) => global.describe(name, rest[rest.length - 1])
})

// Runs in Etc/GMT-8, the zone of the verdict. Jest gives tests a copy of process,
// so TZ is set on the real one and put back after this file.
const zoneProcess = require('module').createRequire(__filename)('process')

const savedZone = {}

beforeAll(() => {
  savedZone.tz = zoneProcess.env.TZ
  savedZone.resolved = Intl.DateTimeFormat().resolvedOptions().timeZone
  zoneProcess.env.TZ = 'Etc/GMT-8'
})

afterAll(() => {
  zoneProcess.env.TZ = savedZone.tz === undefined ? savedZone.resolved : savedZone.tz
  if (savedZone.tz === undefined) delete zoneProcess.env.TZ
})

const test = nodeTest
const assert = require('assert').strict
const dayjs = require('../../src').default

dayjs.extend(require('../../src/plugin/devHelper').default)

test('dayjs(undefined).isValid() shows a devHelper warning mentioning undefined', (t) => {
  const warn = t.mock.method(console, 'warn', () => {})
  const valid = dayjs(undefined).isValid()
  const messages = warn.mock.calls.map(call => call.arguments.join(' '))
  assert.equal(valid, true)
  assert.equal(messages.length > 0, true, 'expected a development warning for undefined')
  assert.equal(
    messages.some(message => message.toLowerCase().includes('undefined')),
    true
  )
})
