import { validate } from './contactApi'

const ok = { name: 'Ada', email: 'ada@example.com', message: 'Hello, I have a role for you.' }

it('accepts a normal message', () => {
  expect(validate(ok)).toEqual({})
})

it('matches the server limits: name up to 100 characters, email up to 200', () => {
  expect(validate({ ...ok, name: 'a'.repeat(100) }).name).toBeUndefined()
  expect(validate({ ...ok, name: 'a'.repeat(101) }).name).toMatch(/100 characters/)
  expect(validate({ ...ok, email: `${'a'.repeat(190)}@example.com` }).email).toMatch(/200 characters/)
})

it('rejects addresses the server would refuse, before sending', () => {
  for (const e of ['a..b@example.com', '.a@example.com', 'a@exa_mple.com', 'a@-example.com', 'a b@example.com'])
    expect(validate({ ...ok, email: e }).email, e).toBe('Please enter a valid email.')
  expect(validate({ ...ok, email: "o'brien+jobs@mail.example.co.uk" }).email).toBeUndefined()
})

it('explains accented-letter addresses instead of a generic error', () => {
  expect(validate({ ...ok, email: 'jörg@müller.de' }).email).toMatch(/accented letters/)
})

it('counts message length like the server (trimmed, emoji count as one)', () => {
  expect(validate({ ...ok, message: '😀'.repeat(10) }).message).toBeUndefined()
  expect(validate({ ...ok, message: `   ${'x'.repeat(5000)}   ` }).message).toBeUndefined()
  expect(validate({ ...ok, message: 'x'.repeat(5001) }).message).toMatch(/5000/)
})
