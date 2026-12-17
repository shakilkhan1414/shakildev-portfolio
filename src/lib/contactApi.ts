/** hp_field is the honeypot: hidden from people, deliberately non-semantic so browsers never autofill it. */
export type ContactData = { name: string; email: string; message: string; hp_field?: string }
type ContactResult = 'ok' | 'invalid' | 'rate_limited' | 'error'

/**
 * Roughly what the server's PHP FILTER_VALIDATE_EMAIL accepts: ASCII only, dot-separated local part without empty
 * parts, and a domain of letters, digits and inner hyphens ending in a 2+ letter TLD. Checking the same rules here means
 * a visitor never passes the form only to get a vague error back from the server.
 */
const EMAIL_RE = /^[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+(\.[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+)*@([A-Za-z0-9]([A-Za-z0-9-]*[A-Za-z0-9])?\.)+[A-Za-z]{2,}$/
/** Server limits (public/contact.php). */
export const LIMITS = { name: 100, email: 200, messageMin: 10, messageMax: 5000 }
/** Length in characters as PHP's mb_strlen counts them (an emoji is one, not two). */
const chars = (s: string) => [...s].length

export function validate(d: ContactData): Partial<Record<'name' | 'email' | 'message', string>> {
  const errors: Partial<Record<'name' | 'email' | 'message', string>> = {}
  const name = d.name.trim()
  const email = d.email.trim()
  const message = d.message.trim()
  if (!name) errors.name = 'Please enter your name.'
  else if (chars(name) > LIMITS.name) errors.name = `Please keep your name under ${LIMITS.name} characters.`
  if (chars(email) > LIMITS.email) errors.email = `Please keep the email under ${LIMITS.email} characters.`
  else if (/[^\x00-\x7f]/.test(email)) errors.email = 'Please use an email address without accented letters.'
  else if (!EMAIL_RE.test(email)) errors.email = 'Please enter a valid email.'
  if (chars(message) < LIMITS.messageMin) errors.message = 'Please write at least 10 characters.'
  else if (chars(message) > LIMITS.messageMax) errors.message = 'Please keep it under 5000 characters.'
  return errors
}

export async function sendContact(data: ContactData, timeoutMs = 15000): Promise<ContactResult> {
  // Manual abort (not AbortSignal.timeout) for older Safari support.
  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(), timeoutMs)
  try {
    const res = await fetch('/contact.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...data, hp_field: data.hp_field ?? '' }),
      signal: ctrl.signal,
    })
    if (res.ok) return 'ok'
    if (res.status === 422) return 'invalid'
    if (res.status === 429) return 'rate_limited'
    return 'error'
  } catch {
    return 'error'
  } finally {
    clearTimeout(timer)
  }
}
