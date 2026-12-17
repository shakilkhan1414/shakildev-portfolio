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
  expect(JSON.parse(init.body)).toMatchObject({ name: "Ada", email: "ada@example.com", message: "Hello, I have a role for you.", hp_field: "" })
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

it('gives up after 15 seconds on a stalled connection instead of spinning forever', async () => {
  vi.useFakeTimers({ shouldAdvanceTime: true })
  fetchMock.mockImplementation((_url: string, init: RequestInit) =>
    new Promise((_, reject) => init.signal?.addEventListener('abort', () => reject(new DOMException('timeout', 'TimeoutError')))))
  render(<Contact />)
  fill('Ada', 'ada@example.com', 'Hello, I have a role for you.')
  submit()
  await vi.advanceTimersByTimeAsync(15100)
  expect(await screen.findByText("Couldn't send. Try again or email me directly.")).toBeInTheDocument()
  vi.useRealTimers()
})

it('uses a non-autofillable honeypot field', () => {
  render(<Contact />)
  expect(document.querySelector('input[name="company"]')).toBeNull()
  const hp = document.querySelector('input[name="hp_field"]')
  expect(hp).not.toBeNull()
  expect(screen.getByLabelText('Leave this empty')).toBe(hp)
})

it('lists GitHub among the contact channels', () => {
  render(<Contact />)
  expect(screen.getByRole('link', { name: /github/i })).toHaveAttribute('href', 'https://github.com/shakilkhan1414')
})

it('lists Facebook among the contact channels', () => {
  render(<Contact />)
  const fb = screen.getByRole('link', { name: /facebook/i })
  expect(fb).toHaveAttribute('href', 'https://www.facebook.com/shakil.khan.1414/')
  expect(fb).toHaveAttribute('rel', expect.stringContaining('noopener'))
})

it('limits the name and email fields to what the server accepts', () => {
  render(<Contact />)
  expect(screen.getByLabelText(/name/i)).toHaveAttribute('maxLength', '100')
  expect(screen.getByLabelText(/email/i)).toHaveAttribute('maxLength', '200')
})
