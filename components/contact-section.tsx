'use client'

import { useEffect, useState } from 'react'
import {
  CheckCircle2,
  Clock,
  Globe,
  Loader2,
  MapPin,
  Send,
} from 'lucide-react'

const departments = [
  'General & Partnerships',
  'Connectivity & Telecom',
  'Trade, Consumer & Agro',
  'Engineering & Interiors',
  'Institutional & Contracting',
  'Healthcare & Pharmacy',
]

export function ContactSection() {
  const [name, setName] = useState('')
  const [organization, setOrganization] = useState('')
  const [email, setEmail] = useState('')
  const [department, setDepartment] = useState(departments[0])
  const [message, setMessage] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return
    const params = new URLSearchParams(window.location.search)
    const dept = params.get('dept')
    if (dept && departments.includes(dept)) {
      setDepartment(dept)
    }
  }, [])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!name.trim() || !email.trim() || !message.trim()) return

    setError(null)
    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY

    if (!accessKey) {
      setError(
        'Email delivery is not configured yet. Add NEXT_PUBLIC_WEB3FORMS_KEY to enable live submissions.',
      )
      return
    }

    setSubmitting(true)
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `[Circle Enterprise] ${department} inquiry from ${name}`,
          from_name: name,
          email,
          organization: organization || 'Not provided',
          department,
          message,
        }),
      })

      const data = (await res.json()) as { success?: boolean; message?: string }
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Unable to send inquiry right now.')
      }
      setSubmitted(true)
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to send inquiry right now. Please try again.',
      )
    } finally {
      setSubmitting(false)
    }
  }

  const handleReset = () => {
    setName('')
    setOrganization('')
    setEmail('')
    setMessage('')
    setSubmitted(false)
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10 xl:gap-12">
      {/* Left Corporate Desk Column */}
      <div className="lg:col-span-5">
        <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-accent sm:gap-3 sm:text-[12px]">
          <span className="tabular-nums">05</span>
          <span className="h-[1px] w-5 bg-accent sm:w-6" aria-hidden="true" />
          <span className="text-muted-foreground">Corporate Inquiries</span>
        </p>

        <h2
          id="contact-title"
          className="mt-3 font-serif text-[27px] font-semibold leading-[1.08] tracking-[-0.02em] text-foreground sm:mt-4 sm:text-[clamp(32px,4vw,48px)]"
        >
          Connect with{' '}
          <em className="serif-em text-accent">Circle Enterprise.</em>
        </h2>

        <p className="mt-4 max-w-[430px] text-[13.5px] leading-[1.68] text-muted-foreground sm:text-[15px] sm:leading-[1.75]">
          For commercial partnerships, trade distribution, enterprise
          connectivity, engineering mandates, or institutional supply, reach our
          corporate desk in Dhaka.
        </p>

        {/* Corporate Office Details */}
        <div className="mt-6 grid grid-cols-1 border-l border-t border-border sm:mt-8">
          <div className="flex items-start gap-3.5 border-b border-r border-border bg-surface/65 p-4 sm:p-5">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                Headquarters
              </p>
              <p className="mt-1 text-[13.5px] font-semibold text-foreground sm:text-[14px]">
                Dhaka, Bangladesh
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 border-b border-r border-border bg-surface/65 p-4 sm:p-5">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                Business Hours
              </p>
              <p className="mt-1 text-[13.5px] font-semibold text-foreground sm:text-[14px]">
                Sunday – Thursday · 9:30 AM – 6:00 PM BST
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 border-b border-r border-border bg-surface/65 p-4 sm:p-5">
            <Globe className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                Operating Footprint
              </p>
              <p className="mt-1 text-[13.5px] font-semibold text-foreground sm:text-[14px]">
                10 Companies · 06 Sectors · Nationwide Bangladesh
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Inquiry Form Column */}
      <div className="lg:col-span-7">
        <div className="border border-border-strong bg-surface p-5 shadow-[0_20px_60px_rgba(16,36,56,0.05)] sm:p-8 lg:p-9">
          {submitted ? (
            <div className="py-8 text-center sm:py-12">
              <div className="mx-auto grid h-12 w-12 place-items-center border border-accent/60 bg-background text-accent">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-serif text-[26px] font-semibold text-foreground sm:text-[30px]">
                Inquiry Recorded
              </h3>
              <p className="mx-auto mt-3 max-w-md text-[14px] leading-[1.7] text-muted-foreground">
                Thank you, <span className="font-semibold text-foreground">{name}</span>.
                Your inquiry for{' '}
                <span className="font-semibold text-foreground">{department}</span>{' '}
                has been prepared for the Circle Enterprise corporate desk.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="mt-7 inline-flex items-center gap-2 border border-primary bg-primary px-5 py-2.5 text-[12.5px] font-semibold tracking-[0.02em] text-background transition-colors hover:border-accent hover:bg-accent cursor-pointer"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inquiry-name"
                    className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-foreground"
                  >
                    Full Name <span className="text-accent">*</span>
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="mt-2 w-full border border-border-strong bg-background/70 px-3.5 py-2.5 text-[13.5px] text-foreground placeholder:text-muted-foreground/60 transition-colors focus:border-accent focus:bg-surface focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-org"
                    className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-foreground"
                  >
                    Company / Organization
                  </label>
                  <input
                    id="inquiry-org"
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="Organization name"
                    className="mt-2 w-full border border-border-strong bg-background/70 px-3.5 py-2.5 text-[13.5px] text-foreground placeholder:text-muted-foreground/60 transition-colors focus:border-accent focus:bg-surface focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inquiry-email"
                    className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-foreground"
                  >
                    Work Email <span className="text-accent">*</span>
                  </label>
                  <input
                    id="inquiry-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="mt-2 w-full border border-border-strong bg-background/70 px-3.5 py-2.5 text-[13.5px] text-foreground placeholder:text-muted-foreground/60 transition-colors focus:border-accent focus:bg-surface focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-dept"
                    className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-foreground"
                  >
                    Department / Sector
                  </label>
                  <select
                    id="inquiry-dept"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="mt-2 w-full border border-border-strong bg-background/70 px-3.5 py-2.5 text-[13.5px] text-foreground transition-colors focus:border-accent focus:bg-surface focus:outline-none"
                  >
                    {departments.map((dept) => (
                      <option key={dept} value={dept}>
                        {dept}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="inquiry-message"
                  className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-foreground"
                >
                  Inquiry Details <span className="text-accent">*</span>
                </label>
                <textarea
                  id="inquiry-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share how Circle Enterprise or one of our operating companies can assist you..."
                  className="mt-2 w-full resize-none border border-border-strong bg-background/70 px-3.5 py-2.5 text-[13.5px] leading-[1.6] text-foreground placeholder:text-muted-foreground/60 transition-colors focus:border-accent focus:bg-surface focus:outline-none"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="border border-red-300 bg-red-50/80 px-3.5 py-2.5 text-[12.5px] text-red-800"
                >
                  {error}
                </p>
              )}

              <div className="flex flex-col items-start justify-between gap-3 pt-1 sm:flex-row sm:items-center">
                <p className="text-[11.5px] text-muted-foreground">
                  Directed to the relevant Circle Enterprise operating desk.
                </p>
                <button
                  type="submit"
                  disabled={submitting}
                  className="group inline-flex w-full items-center justify-center gap-2 bg-primary px-6 py-3 text-[12.5px] font-semibold tracking-[0.02em] text-background transition-all duration-300 hover:bg-accent disabled:opacity-60 sm:w-auto cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>Submit Inquiry</span>
                      <Send className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
