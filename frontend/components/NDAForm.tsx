'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import SignaturePad from './SignaturePad'
import { NDAFormData, PartyInfo, DEFAULT_FORM_DATA, NDA_STORAGE_KEY } from '@/lib/types'

function PartySection({
  title,
  party,
  onChange,
}: {
  title: string
  party: PartyInfo
  onChange: (updated: PartyInfo) => void
}) {
  const field = (key: keyof PartyInfo, label: string, placeholder?: string) => (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      {key === 'noticeAddress' ? (
        <textarea
          rows={2}
          value={party[key] as string}
          onChange={(e) => onChange({ ...party, [key]: e.target.value })}
          placeholder={placeholder}
          className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      ) : (
        <input
          type="text"
          value={party[key] as string}
          onChange={(e) => onChange({ ...party, [key]: e.target.value })}
          placeholder={placeholder}
          className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      )}
    </div>
  )

  return (
    <div className="border border-gray-200 rounded-lg p-4 space-y-4">
      <h3 className="font-semibold text-gray-800">{title}</h3>
      {field('company', 'Company Name', 'Acme Corp')}
      {field('printName', 'Print Name', 'Jane Smith')}
      {field('title', 'Title', 'CEO')}
      {field('noticeAddress', 'Notice Address (email or postal)', 'jane@acme.com')}
      <SignaturePad
        label={`${title} Signature`}
        value={party.signature}
        onChange={(sig) => onChange({ ...party, signature: sig })}
      />
    </div>
  )
}

export default function NDAForm() {
  const [form, setForm] = useState<NDAFormData>(DEFAULT_FORM_DATA)
  const router = useRouter()

  const set = <K extends keyof NDAFormData>(key: K, value: NDAFormData[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }))

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    localStorage.setItem(NDA_STORAGE_KEY, JSON.stringify(form))
    router.push('/preview')
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Purpose */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-gray-800 border-b pb-2">Purpose</h2>
        <div>
          <label htmlFor="purpose" className="block text-sm font-medium text-gray-700 mb-1">
            How Confidential Information may be used
          </label>
          <textarea
            id="purpose"
            rows={3}
            value={form.purpose}
            onChange={(e) => set('purpose', e.target.value)}
            required
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </section>

      {/* Dates & Terms */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-gray-800 border-b pb-2">Dates &amp; Terms</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Effective Date</label>
            <input
              type="date"
              value={form.effectiveDate}
              onChange={(e) => set('effectiveDate', e.target.value)}
              required
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">MNDA Term</label>
          <div className="space-y-1">
            <label className="flex items-center gap-2 text-sm">
              <input
                type="radio"
                name="mndaTermType"
                checked={form.mndaTermType === 'years'}
                onChange={() => set('mndaTermType', 'years')}
              />
              Expires after
              <input
                type="number"
                min={1}
                max={20}
                value={form.mndaTermYears}
                onChange={(e) => set('mndaTermYears', Number(e.target.value))}
                disabled={form.mndaTermType !== 'years'}
                className="w-16 border border-gray-300 rounded px-2 py-1 text-sm disabled:opacity-40 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              year(s) from Effective Date
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="radio"
                name="mndaTermType"
                checked={form.mndaTermType === 'until_terminated'}
                onChange={() => set('mndaTermType', 'until_terminated')}
              />
              Continues until terminated
            </label>
          </div>
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">Term of Confidentiality</label>
          <div className="space-y-1">
            <label className="flex items-center gap-2 text-sm">
              <input
                type="radio"
                name="confidentialityTermType"
                checked={form.confidentialityTermType === 'years'}
                onChange={() => set('confidentialityTermType', 'years')}
              />
              Protected for
              <input
                type="number"
                min={1}
                max={20}
                value={form.confidentialityTermYears}
                onChange={(e) => set('confidentialityTermYears', Number(e.target.value))}
                disabled={form.confidentialityTermType !== 'years'}
                className="w-16 border border-gray-300 rounded px-2 py-1 text-sm disabled:opacity-40 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              year(s) from Effective Date
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="radio"
                name="confidentialityTermType"
                checked={form.confidentialityTermType === 'perpetuity'}
                onChange={() => set('confidentialityTermType', 'perpetuity')}
              />
              In perpetuity
            </label>
          </div>
        </div>
      </section>

      {/* Governing Law */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-gray-800 border-b pb-2">Governing Law &amp; Jurisdiction</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Governing Law (State)</label>
            <input
              type="text"
              value={form.governingLaw}
              onChange={(e) => set('governingLaw', e.target.value)}
              placeholder="Delaware"
              required
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Jurisdiction</label>
            <input
              type="text"
              value={form.jurisdiction}
              onChange={(e) => set('jurisdiction', e.target.value)}
              placeholder="New Castle, DE"
              required
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </section>

      {/* Parties */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-gray-800 border-b pb-2">Parties</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <PartySection
            title="Party 1"
            party={form.party1}
            onChange={(p) => set('party1', p)}
          />
          <PartySection
            title="Party 2"
            party={form.party2}
            onChange={(p) => set('party2', p)}
          />
        </div>
      </section>

      <div className="flex justify-end">
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-8 py-3 rounded-lg transition-colors"
        >
          Preview NDA
        </button>
      </div>
    </form>
  )
}
