'use client'

import { useRef, useState, useCallback } from 'react'
import ReactSignatureCanvas from 'react-signature-canvas'

interface SignaturePadProps {
  value: string | null
  onChange: (dataUrl: string | null) => void
  label: string
}

export default function SignaturePad({ value, onChange, label }: SignaturePadProps) {
  const sigRef = useRef<ReactSignatureCanvas>(null)
  const [mode, setMode] = useState<'draw' | 'upload'>('draw')
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleClear = useCallback(() => {
    sigRef.current?.clear()
    onChange(null)
  }, [onChange])

  const handleEnd = useCallback(() => {
    if (sigRef.current && !sigRef.current.isEmpty()) {
      onChange(sigRef.current.toDataURL('image/png'))
    }
  }, [onChange])

  const handleUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      onChange(ev.target?.result as string)
    }
    reader.readAsDataURL(file)
  }, [onChange])

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">{label}</label>
      <div className="flex gap-2 mb-2">
        <button
          type="button"
          onClick={() => setMode('draw')}
          className={`px-3 py-1 text-sm rounded border ${mode === 'draw' ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-600 border-gray-300'}`}
        >
          Draw
        </button>
        <button
          type="button"
          onClick={() => setMode('upload')}
          className={`px-3 py-1 text-sm rounded border ${mode === 'upload' ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-600 border-gray-300'}`}
        >
          Upload
        </button>
      </div>

      {mode === 'draw' ? (
        <div>
          <div className="border border-gray-300 rounded bg-white">
            <ReactSignatureCanvas
              ref={sigRef}
              penColor="black"
              canvasProps={{
                width: 400,
                height: 120,
                className: 'w-full rounded',
                'data-testid': `signature-canvas-${label}`,
              }}
              onEnd={handleEnd}
            />
          </div>
          <button
            type="button"
            onClick={handleClear}
            className="mt-1 text-xs text-red-500 hover:underline"
          >
            Clear
          </button>
        </div>
      ) : (
        <div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleUpload}
            className="block text-sm text-gray-600 file:mr-3 file:py-1 file:px-3 file:rounded file:border-0 file:bg-blue-50 file:text-blue-700"
            data-testid={`signature-upload-${label}`}
          />
        </div>
      )}

      {value && mode === 'upload' && (
        <div className="mt-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={value} alt="Uploaded signature" className="h-16 border border-gray-200 rounded" />
          <button
            type="button"
            onClick={() => { onChange(null); if (fileInputRef.current) fileInputRef.current.value = '' }}
            className="mt-1 text-xs text-red-500 hover:underline"
          >
            Remove
          </button>
        </div>
      )}
    </div>
  )
}
