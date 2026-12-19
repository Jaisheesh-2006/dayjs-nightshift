import dayjs from '../src'

it('gate check: failing assertion', () => {
  expect(dayjs('2020-01-01').year()).toBe(1999)
})
