'use client'

import { useRef, useCallback, useState } from 'react'
import { NDAFormData } from '@/lib/types'

function formatMNDATermType(form: NDAFormData): string {
  if (form.mndaTermType === 'years') {
    return `${form.mndaTermYears} year(s) from the Effective Date`
  }
  return 'Until terminated by either party'
}

function formatConfidentialityTerm(form: NDAFormData): string {
  if (form.confidentialityTermType === 'years') {
    return `${form.confidentialityTermYears} year(s) from the Effective Date`
  }
  return 'In perpetuity'
}

interface NDAPreviewProps {
  data: NDAFormData
}

export default function NDAPreview({ data }: NDAPreviewProps) {
  const previewRef = useRef<HTMLDivElement>(null)
  const [downloading, setDownloading] = useState(false)

  const handleDownloadPDF = useCallback(async () => {
    if (!previewRef.current) return
    setDownloading(true)
    try {
      const [{ default: jsPDF }, { default: html2canvas }] = await Promise.all([
        import('jspdf'),
        import('html2canvas'),
      ])
      const canvas = await html2canvas(previewRef.current, { scale: 2, useCORS: true })
      const imgData = canvas.toDataURL('image/png')
      const pdf = new jsPDF('p', 'mm', 'a4')
      const pageWidth = pdf.internal.pageSize.getWidth()
      const pageHeight = pdf.internal.pageSize.getHeight()
      const imgWidth = pageWidth
      const imgHeight = (canvas.height * imgWidth) / canvas.width
      let heightLeft = imgHeight
      let position = 0
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight)
      heightLeft -= pageHeight
      while (heightLeft > 0) {
        position = heightLeft - imgHeight
        pdf.addPage()
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight)
        heightLeft -= pageHeight
      }
      pdf.save('mutual-nda.pdf')
    } finally {
      setDownloading(false)
    }
  }, [])

  return (
    <div>
      <div className="flex justify-end mb-6">
        <button
          onClick={handleDownloadPDF}
          disabled={downloading}
          className="bg-green-600 hover:bg-green-700 disabled:opacity-60 text-white font-medium px-6 py-2 rounded-lg transition-colors"
        >
          {downloading ? 'Generating PDF…' : 'Download PDF'}
        </button>
      </div>

      <div
        ref={previewRef}
        className="bg-white border border-gray-200 rounded-lg p-10 text-sm leading-relaxed font-serif max-w-4xl mx-auto"
        data-testid="nda-preview"
      >
        <h1 className="text-2xl font-bold text-center mb-2">Mutual Non-Disclosure Agreement</h1>
        <p className="text-center text-xs text-gray-500 mb-8">
          This MNDA consists of this Cover Page and the Common Paper Mutual NDA Standard Terms Version 1.0.
        </p>

        {/* Cover Page */}
        <section className="mb-8 space-y-5">
          <h2 className="text-lg font-bold border-b border-gray-300 pb-1">Cover Page</h2>

          <div>
            <p className="font-semibold">Purpose</p>
            <p className="text-gray-700 mt-1">{data.purpose}</p>
          </div>

          <div>
            <p className="font-semibold">Effective Date</p>
            <p className="text-gray-700 mt-1">{data.effectiveDate}</p>
          </div>

          <div>
            <p className="font-semibold">MNDA Term</p>
            <p className="text-gray-700 mt-1">{formatMNDATermType(data)}</p>
          </div>

          <div>
            <p className="font-semibold">Term of Confidentiality</p>
            <p className="text-gray-700 mt-1">{formatConfidentialityTerm(data)}</p>
          </div>

          <div>
            <p className="font-semibold">Governing Law &amp; Jurisdiction</p>
            <p className="text-gray-700 mt-1">
              Governing Law: {data.governingLaw}
              <br />
              Jurisdiction: {data.jurisdiction}
            </p>
          </div>
        </section>

        {/* Signature Table */}
        <section className="mb-10">
          <h2 className="text-lg font-bold border-b border-gray-300 pb-1 mb-4">Signatures</h2>
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr>
                <th className="text-left py-2 pr-4 w-1/4" />
                <th className="text-center py-2 px-4 border border-gray-300 w-[37.5%]">Party 1</th>
                <th className="text-center py-2 px-4 border border-gray-300 w-[37.5%]">Party 2</th>
              </tr>
            </thead>
            <tbody>
              {[
                { label: 'Company', key: 'company' },
                { label: 'Print Name', key: 'printName' },
                { label: 'Title', key: 'title' },
                { label: 'Notice Address', key: 'noticeAddress' },
              ].map(({ label, key }) => (
                <tr key={key}>
                  <td className="font-medium py-2 pr-4">{label}</td>
                  <td className="py-2 px-4 border border-gray-300">
                    {data.party1[key as keyof typeof data.party1] as string}
                  </td>
                  <td className="py-2 px-4 border border-gray-300">
                    {data.party2[key as keyof typeof data.party2] as string}
                  </td>
                </tr>
              ))}
              <tr>
                <td className="font-medium py-2 pr-4">Signature</td>
                <td className="py-2 px-4 border border-gray-300 h-16">
                  {data.party1.signature && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={data.party1.signature} alt="Party 1 signature" className="h-12" />
                  )}
                </td>
                <td className="py-2 px-4 border border-gray-300 h-16">
                  {data.party2.signature && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={data.party2.signature} alt="Party 2 signature" className="h-12" />
                  )}
                </td>
              </tr>
              <tr>
                <td className="font-medium py-2 pr-4">Date</td>
                <td className="py-2 px-4 border border-gray-300">{data.effectiveDate}</td>
                <td className="py-2 px-4 border border-gray-300">{data.effectiveDate}</td>
              </tr>
            </tbody>
          </table>
        </section>

        {/* Standard Terms */}
        <section className="space-y-4 text-xs text-gray-700 border-t border-gray-300 pt-6">
          <h2 className="text-base font-bold">Standard Terms</h2>

          <p>
            <strong>1. Introduction.</strong> This Mutual Non-Disclosure Agreement (&ldquo;MNDA&rdquo;) allows each party
            (&ldquo;Disclosing Party&rdquo;) to disclose or make available information in connection with the{' '}
            <em>{data.purpose}</em> which (1) the Disclosing Party identifies to the receiving party (&ldquo;Receiving
            Party&rdquo;) as &ldquo;confidential&rdquo;, &ldquo;proprietary&rdquo;, or the like or (2) should be
            reasonably understood as confidential or proprietary due to its nature and the circumstances of its
            disclosure (&ldquo;Confidential Information&rdquo;).
          </p>

          <p>
            <strong>2. Use and Protection of Confidential Information.</strong> The Receiving Party shall: (a) use
            Confidential Information solely for the <em>{data.purpose}</em>; (b) not disclose Confidential Information
            to third parties without the Disclosing Party&apos;s prior written approval; and (c) protect Confidential
            Information using at least the same protections the Receiving Party uses for its own similar information but
            no less than a reasonable standard of care.
          </p>

          <p>
            <strong>3. Exceptions.</strong> The Receiving Party&apos;s obligations in this MNDA do not apply to
            information that it can demonstrate: (a) is or becomes publicly available through no fault of the Receiving
            Party; (b) it rightfully knew or possessed prior to receipt from the Disclosing Party without
            confidentiality restrictions; (c) it rightfully obtained from a third party without confidentiality
            restrictions; or (d) it independently developed without using or referencing the Confidential Information.
          </p>

          <p>
            <strong>4. Disclosures Required by Law.</strong> The Receiving Party may disclose Confidential Information
            to the extent required by law, provided it gives the Disclosing Party reasonable advance notice.
          </p>

          <p>
            <strong>5. Term and Termination.</strong> This MNDA commences on the Effective Date ({data.effectiveDate})
            and expires after{' '}
            {data.mndaTermType === 'years'
              ? `${data.mndaTermYears} year(s)`
              : 'it is terminated by either party'}
            . The Receiving Party&apos;s confidentiality obligations survive for{' '}
            {data.confidentialityTermType === 'years'
              ? `${data.confidentialityTermYears} year(s) from the Effective Date`
              : 'perpetuity'}
            .
          </p>

          <p>
            <strong>6. Return or Destruction of Confidential Information.</strong> Upon expiration or termination, the
            Receiving Party will cease using and destroy or return all Confidential Information.
          </p>

          <p>
            <strong>7. Proprietary Rights.</strong> The Disclosing Party retains all intellectual property rights in
            its Confidential Information.
          </p>

          <p>
            <strong>8. Disclaimer.</strong> ALL CONFIDENTIAL INFORMATION IS PROVIDED &ldquo;AS IS&rdquo;, WITHOUT
            WARRANTIES.
          </p>

          <p>
            <strong>9. Governing Law and Jurisdiction.</strong> This MNDA is governed by the laws of the State of{' '}
            <strong>{data.governingLaw}</strong>. Any legal proceedings must be instituted in the courts located in{' '}
            <strong>{data.jurisdiction}</strong>.
          </p>

          <p>
            <strong>10. Equitable Relief.</strong> A breach of this MNDA may cause irreparable harm. The Disclosing
            Party is entitled to seek equitable relief including an injunction.
          </p>

          <p>
            <strong>11. General.</strong> Neither party may assign this MNDA without the prior written consent of the
            other party, except in connection with a merger or acquisition. This MNDA constitutes the entire agreement
            regarding its subject matter.
          </p>

          <p className="text-gray-400 pt-2">
            Common Paper Mutual Non-Disclosure Agreement Version 1.0 — free to use under CC BY 4.0.
          </p>
        </section>
      </div>
    </div>
  )
}
