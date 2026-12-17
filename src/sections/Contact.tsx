import { AnimatePresence, motion } from 'motion/react'
import { useState, type FormEvent } from 'react'
import { Section } from '../components/layout/Section'
import { Icon, type IconName } from '../components/ui/Icon'
import { profile } from '../content'
import { LIMITS, sendContact, validate, type ContactData } from '../lib/contactApi'

type Status = 'idle' | 'sending' | 'ok' | 'error' | 'rate_limited' | 'invalid'
const empty: ContactData = { name: '', email: '', message: '', hp_field: '' }

const channels: { icon: IconName; label: string; value: string; href: string }[] = [
  { icon: 'mail', label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { icon: 'phone', label: 'Phone', value: profile.phone, href: `tel:${profile.phone}` },
  { icon: 'linkedin', label: 'LinkedIn', value: 'in/shakilkhan19', href: 'https://www.linkedin.com/in/shakilkhan19' },
  { icon: 'github', label: 'GitHub', value: 'shakilkhan1414', href: 'https://github.com/shakilkhan1414' },
  { icon: 'facebook', label: 'Facebook', value: 'shakil.khan.1414', href: 'https://www.facebook.com/shakil.khan.1414/' },
  { icon: 'fiverr', label: 'Fiverr', value: 'shakil_khan_19', href: 'https://www.fiverr.com/shakil_khan_19' },
]

const field =
  'w-full rounded-xl border border-line bg-bg/60 px-4 py-3 text-text placeholder:text-muted/60 outline-none transition focus:border-cyan/70 focus:ring-2 focus:ring-cyan/20'

export function Contact() {
  const [data, setData] = useState<ContactData>(empty)
  const [errors, setErrors] = useState<ReturnType<typeof validate>>({})
  const [status, setStatus] = useState<Status>('idle')
  const [sentTo, setSentTo] = useState('')

  const set = (k: keyof ContactData) => (e: { target: { value: string } }) => setData((d) => ({ ...d, [k]: e.target.value }))

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    const v = validate(data)
    setErrors(v)
    if (Object.keys(v).length) return
    setStatus('sending')
    const result = await sendContact(data)
    if (result === 'ok') {
      setSentTo(data.name.trim().split(/\s+/)[0])
      setData(empty)
    }
    setStatus(result)
  }

  return (
    <Section
      id="contact"
      kicker="Contact"
      title={<>Let&apos;s build something <span className="text-gradient">great</span></>}
      intro="Hiring for a remote or relocation role, or have a project in mind? Send a message and I will get back to you soon."
    >
      <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <ul className="grid min-w-0 grid-cols-[minmax(0,1fr)] content-start gap-3">
          {channels.map((c) => (
            <li key={c.label}>
              <a
                href={c.href}
                target={c.href.startsWith('mailto:') ? undefined : '_blank'}
                rel={c.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                className="group glass flex items-center gap-4 rounded-2xl p-4 transition hover:border-cyan/50"
              >
                <span className="grid size-11 place-items-center rounded-xl bg-gradient-to-br from-cyan/20 to-violet/20 text-cyan ring-1 ring-cyan/20">
                  <Icon name={c.icon} className="size-5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs uppercase tracking-wider text-muted">{c.label}</span>
                  <span className="block truncate font-medium text-text">{c.value}</span>
                </span>
                <Icon name="arrowUpRight" className="ml-auto size-4 text-muted transition group-hover:text-cyan" />
              </a>
            </li>
          ))}
          <li className="glass flex items-center gap-4 rounded-2xl p-4">
            <span className="grid size-11 place-items-center rounded-xl bg-gradient-to-br from-cyan/20 to-violet/20 text-cyan ring-1 ring-cyan/20">
              <Icon name="geo" className="size-5" />
            </span>
            <span>
              <span className="block text-xs uppercase tracking-wider text-muted">Location</span>
              <span className="block font-medium text-text">{profile.location} · Open to remote & relocation</span>
            </span>
          </li>
        </ul>

        <form onSubmit={onSubmit} noValidate className="glass relative overflow-hidden rounded-3xl p-6 sm:p-8">
          <div className="pointer-events-none absolute -right-20 -top-20 size-60 rounded-full bg-violet/20 blur-3xl" />
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="c-name" className="mb-1.5 block text-sm font-medium text-text">Name</label>
              <input id="c-name" name="name" autoComplete="name" maxLength={LIMITS.name} value={data.name} onChange={set('name')} className={field} placeholder="Your name"
                aria-invalid={!!errors.name} aria-describedby={errors.name ? 'c-name-err' : undefined} />
              {errors.name && <p id="c-name-err" className="mt-1.5 text-sm text-pink">{errors.name}</p>}
            </div>
            <div>
              <label htmlFor="c-email" className="mb-1.5 block text-sm font-medium text-text">Email</label>
              <input id="c-email" name="email" type="email" autoComplete="email" maxLength={LIMITS.email} value={data.email} onChange={set('email')} className={field} placeholder="you@company.com"
                aria-invalid={!!errors.email} aria-describedby={errors.email ? 'c-email-err' : undefined} />
              {errors.email && <p id="c-email-err" className="mt-1.5 text-sm text-pink">{errors.email}</p>}
            </div>
          </div>
          <div className="mt-5">
            <label htmlFor="c-message" className="mb-1.5 block text-sm font-medium text-text">Message</label>
            <textarea id="c-message" name="message" rows={6} maxLength={5000} value={data.message} onChange={set('message')} className={`${field} resize-y`}
              placeholder="Tell me about the role or project…" aria-invalid={!!errors.message} aria-describedby={errors.message ? 'c-msg-err' : undefined} />
            {errors.message && <p id="c-msg-err" className="mt-1.5 text-sm text-pink">{errors.message}</p>}
          </div>
          {/* honeypot: hidden from people, tempting for bots */}
          <div aria-hidden="true" className="absolute left-[-10000px] top-auto size-px overflow-hidden">
            <label htmlFor="c-hp">Leave this empty</label>
            <input id="c-hp" name="hp_field" tabIndex={-1} autoComplete="off" value={data.hp_field} onChange={set('hp_field')} />
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <button
              type="submit"
              disabled={status === 'sending'}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan to-violet px-7 py-3 font-semibold text-bg shadow-[0_0_30px_-8px_rgba(34,211,238,0.8)] transition hover:brightness-110 disabled:cursor-wait disabled:opacity-70"
            >
              {status === 'sending' ? (
                <span className="size-4 animate-spin rounded-full border-2 border-bg/40 border-t-bg" aria-hidden="true" />
              ) : (
                <Icon name="send" className="size-4" />
              )}
              Send message
            </button>
            <div aria-live="polite" className="text-sm">
              <AnimatePresence mode="wait">
                {status === 'ok' && (
                  <motion.p key="ok" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-green">
                    Thanks, {sentTo}! Your message is on its way. I&apos;ll reply soon.
                  </motion.p>
                )}
                {status === 'error' && (
                  <motion.p key="err" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-pink">
                    Couldn&apos;t send. Try again or email me directly.
                  </motion.p>
                )}
                {status === 'rate_limited' && (
                  <motion.p key="rl" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-pink">
                    Too many messages from your connection. Please try again in a few minutes.
                  </motion.p>
                )}
                {status === 'invalid' && (
                  <motion.p key="inv" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-pink">
                    Please check the fields and try again.
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </div>
        </form>
      </div>
    </Section>
  )
}
