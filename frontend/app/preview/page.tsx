'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import NDAPreview from '@/components/NDAPreview'
import { NDAFormData, NDA_STORAGE_KEY, DEFAULT_FORM_DATA } from '@/lib/types'

export default function PreviewPage() {
  const [data, setData] = useState<NDAFormData | null>(null)

  useEffect(() => {
    try {
      const stored = localStorage.getItem(NDA_STORAGE_KEY)
      setData(stored ? JSON.parse(stored) : DEFAULT_FORM_DATA)
    } catch {
      setData(DEFAULT_FORM_DATA)
    }
  }, [])

  if (!data) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-500">Loading…</p>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">NDA Preview</h1>
            <p className="mt-1 text-gray-600">Review your completed Mutual NDA before downloading.</p>
          </div>
          <Link
            href="/"
            className="text-sm text-blue-600 hover:underline"
          >
            ← Edit
          </Link>
        </div>
        <NDAPreview data={data} />
      </div>
    </main>
  )
}
