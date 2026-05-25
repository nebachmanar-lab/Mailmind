'use client'

import { FormEvent, useState } from 'react'
import { emailsApi } from '@/lib/api'

interface AddEmailModalProps {
  onAdded: () => void
  onClose: () => void
}

export function AddEmailModal({ onAdded, onClose }: AddEmailModalProps) {
  const [form, setForm] = useState({
    sender: '',
    subject: '',
    body: '',
  })
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitting(true)
    setError('')

    try {
      await emailsApi.create(form)
      onAdded()
    } catch (err) {
      console.error('Failed to add email:', err)
      setError('Unable to save this email right now.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 backdrop-blur-md">
      <div className="w-full max-w-xl rounded-[28px] border border-white/10 bg-[#25344f] p-6 text-white shadow-[0_25px_80px_rgba(0,0,0,0.45)]">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.32em] text-white/45">Inbox seed</p>
            <h2 className="mt-2 text-2xl font-medium tracking-[-0.04em]">Add a sample email</h2>
            <p className="mt-2 text-sm leading-6 text-white/60">
              Create a thread so MailMind can triage, summarize and draft against real content.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/70 transition hover:bg-white/10 hover:text-white"
          >
            Close
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <label className="block">
            <span className="mb-2 block text-sm text-white/70">Sender</span>
            <input
              required
              value={form.sender}
              onChange={(event) => setForm((current) => ({ ...current, sender: event.target.value }))}
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition focus:border-[#d5b893] focus:bg-white/10"
              placeholder="sarah@client.com"
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-sm text-white/70">Subject</span>
            <input
              required
              value={form.subject}
              onChange={(event) => setForm((current) => ({ ...current, subject: event.target.value }))}
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition focus:border-[#d5b893] focus:bg-white/10"
              placeholder="Re: launch timeline"
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-sm text-white/70">Body</span>
            <textarea
              required
              rows={7}
              value={form.body}
              onChange={(event) => setForm((current) => ({ ...current, body: event.target.value }))}
              className="w-full rounded-3xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition focus:border-[#d5b893] focus:bg-white/10"
              placeholder="Paste the email content here..."
            />
          </label>

          {error ? <p className="text-sm text-[#d5b893]">{error}</p> : null}

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-white/10 px-4 py-2 text-sm text-white/65 transition hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="rounded-full bg-[#d5b893] px-5 py-2.5 text-sm font-medium text-[#25344f] transition hover:bg-[#f7efe4] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {submitting ? 'Saving...' : 'Add email'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
