import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, vi } from 'vitest'
import { Contact } from './Contact'

const fetchMock = vi.fn()
vi.stubGlobal('fetch', fetchMock)
afterEach(() => fetchMock.mockReset())

function fill(name: string, email: string, message: string) {
  fireEvent.change(screen.getByLabelText(/name/i), { target: { value: name } })
  fireEvent.change(screen.getByLabelText(/email/i), { target: { value: email } })
  fireEvent.change(screen.getByLabelText(/message/i), { target: { value: message } })
}
const submit = () => fireEvent.click(screen.getByRole('button', { name: /send message/i }))

it('shows inline errors and does not send when fields are invalid', async () => {
  render(<Contact />)
  fill('', 'not-an-email', 'hi')
  submit()
  expect(await screen.findByText('Please enter your name.')).toBeInTheDocument()
  expect(screen.getByText('Please enter a valid email.')).toBeInTheDocument()
  expect(screen.getByText('Please write at least 10 characters.')).toBeInTheDocument()
  expect(fetchMock).not.toHaveBeenCalled()
})

it('sends valid input as JSON to /contact.php, then shows success and resets', async () => {
  fetchMock.mockResolvedValue(new Response(JSON.stringify({ ok: true }), { status: 200 }))
  render(<Contact />)
  fill('Ada', 'ada@example.com', 'Hello, I have a role for you.')
  submit()
  expect(await screen.findByText(/thanks, ada/i)).toBeInTheDocument()
  const [url, init] = fetchMock.mock.calls[0]
  expect(url).toBe('/contact.php')
  expect(JSON.parse(init.body)).toMatchObject({ name: 'Ada', email: 'ada@example.com', message: 'Hello, I have a role for you.', company: '' })
})

it('shows a retry message and re-enables the button when the network fails', async () => {
  fetchMock.mockRejectedValue(new TypeError('Failed to fetch'))
  render(<Contact />)
  fill('Ada', 'ada@example.com', 'Hello, I have a role for you.')
  submit()
  expect(await screen.findByText("Couldn't send. Try again or email me directly.")).toBeInTheDocument()
  await waitFor(() => expect(screen.getByRole('button', { name: /send message/i })).toBeEnabled())
})

it('explains when the server rate-limits', async () => {
  fetchMock.mockResolvedValue(new Response(JSON.stringify({ ok: false, error: 'rate_limited' }), { status: 429 }))
  render(<Contact />)
  fill('Ada', 'ada@example.com', 'Hello, I have a role for you.')
  submit()
  expect(await screen.findByText(/too many messages/i)).toBeInTheDocument()
})
