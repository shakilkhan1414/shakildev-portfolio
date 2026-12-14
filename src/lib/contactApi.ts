export type ContactData = { name: string; email: string; message: string; company?: string }
export type ContactResult = 'ok' | 'invalid' | 'rate_limited' | 'error'

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function validate(d: ContactData): Partial<Record<'name' | 'email' | 'message', string>> {
  const errors: Partial<Record<'name' | 'email' | 'message', string>> = {}
  if (!d.name.trim()) errors.name = 'Please enter your name.'
  if (!EMAIL_RE.test(d.email.trim())) errors.email = 'Please enter a valid email.'
  if (d.message.trim().length < 10) errors.message = 'Please write at least 10 characters.'
  else if (d.message.length > 5000) errors.message = 'Please keep it under 5000 characters.'
  return errors
}

export async function sendContact(data: ContactData): Promise<ContactResult> {
  try {
    const res = await fetch('/contact.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...data, company: data.company ?? '' }),
    })
    if (res.ok) return 'ok'
    if (res.status === 422) return 'invalid'
    if (res.status === 429) return 'rate_limited'
    return 'error'
  } catch {
    return 'error'
  }
}
