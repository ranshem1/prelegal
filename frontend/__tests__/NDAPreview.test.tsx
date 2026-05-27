import { render, screen } from '@testing-library/react'
import NDAPreview from '@/components/NDAPreview'
import { NDAFormData } from '@/lib/types'

// jsPDF and html2canvas are not needed for unit tests
jest.mock('jspdf', () => ({ default: jest.fn() }))
jest.mock('html2canvas', () => ({ default: jest.fn() }))

const sampleData: NDAFormData = {
  purpose: 'Evaluating a potential partnership.',
  effectiveDate: '2026-01-15',
  mndaTermType: 'years',
  mndaTermYears: 2,
  confidentialityTermType: 'years',
  confidentialityTermYears: 3,
  governingLaw: 'Delaware',
  jurisdiction: 'New Castle, DE',
  party1: {
    company: 'Acme Corp',
    printName: 'Alice Smith',
    title: 'CEO',
    noticeAddress: 'alice@acme.com',
    signature: null,
  },
  party2: {
    company: 'Beta LLC',
    printName: 'Bob Jones',
    title: 'CTO',
    noticeAddress: 'bob@beta.com',
    signature: null,
  },
}

describe('NDAPreview', () => {
  it('renders the NDA preview document', () => {
    render(<NDAPreview data={sampleData} />)
    expect(screen.getByTestId('nda-preview')).toBeInTheDocument()
  })

  it('displays the purpose', () => {
    render(<NDAPreview data={sampleData} />)
    expect(screen.getAllByText('Evaluating a potential partnership.').length).toBeGreaterThan(0)
  })

  it('displays the effective date', () => {
    render(<NDAPreview data={sampleData} />)
    expect(screen.getAllByText('2026-01-15').length).toBeGreaterThan(0)
  })

  it('displays MNDA term in years', () => {
    render(<NDAPreview data={sampleData} />)
    expect(screen.getByText('2 year(s) from the Effective Date')).toBeInTheDocument()
  })

  it('displays "Until terminated" for until_terminated term type', () => {
    render(<NDAPreview data={{ ...sampleData, mndaTermType: 'until_terminated' }} />)
    expect(screen.getByText('Until terminated by either party')).toBeInTheDocument()
  })

  it('displays confidentiality term in years', () => {
    render(<NDAPreview data={sampleData} />)
    expect(screen.getByText('3 year(s) from the Effective Date')).toBeInTheDocument()
  })

  it('displays "In perpetuity" for perpetuity confidentiality term', () => {
    render(<NDAPreview data={{ ...sampleData, confidentialityTermType: 'perpetuity' }} />)
    expect(screen.getByText('In perpetuity')).toBeInTheDocument()
  })

  it('displays governing law and jurisdiction', () => {
    render(<NDAPreview data={sampleData} />)
    expect(screen.getAllByText(/Delaware/).length).toBeGreaterThan(0)
    expect(screen.getAllByText(/New Castle, DE/).length).toBeGreaterThan(0)
  })

  it('displays party information', () => {
    render(<NDAPreview data={sampleData} />)
    expect(screen.getByText('Acme Corp')).toBeInTheDocument()
    expect(screen.getByText('Alice Smith')).toBeInTheDocument()
    expect(screen.getByText('Beta LLC')).toBeInTheDocument()
    expect(screen.getByText('Bob Jones')).toBeInTheDocument()
  })

  it('shows the Download PDF button', () => {
    render(<NDAPreview data={sampleData} />)
    expect(screen.getByRole('button', { name: /download pdf/i })).toBeInTheDocument()
  })

  it('renders party signatures when provided', () => {
    const dataWithSig = {
      ...sampleData,
      party1: { ...sampleData.party1, signature: 'data:image/png;base64,abc' },
    }
    render(<NDAPreview data={dataWithSig} />)
    const sig = screen.getByAltText('Party 1 signature')
    expect(sig).toBeInTheDocument()
    expect(sig).toHaveAttribute('src', 'data:image/png;base64,abc')
  })
})
