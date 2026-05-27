import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import NDAForm from '@/components/NDAForm'

const mockPush = jest.fn()
jest.mock('next/navigation', () => ({ useRouter: () => ({ push: mockPush }) }))

// react-signature-canvas requires a canvas API not available in jsdom
jest.mock('@/components/SignaturePad', () => {
  return function MockSignaturePad({ label }: { label: string }) {
    return <div data-testid={`mock-signature-${label}`}>{label}</div>
  }
})

describe('NDAForm', () => {
  beforeEach(() => {
    mockPush.mockClear()
    Storage.prototype.setItem = jest.fn()
  })

  it('renders all key form sections', () => {
    render(<NDAForm />)
    expect(screen.getByText('Purpose')).toBeInTheDocument()
    expect(screen.getByText('Dates & Terms')).toBeInTheDocument()
    expect(screen.getAllByText(/Governing Law/).length).toBeGreaterThan(0)
    expect(screen.getByText('Parties')).toBeInTheDocument()
  })

  it('renders Party 1 and Party 2 sections', () => {
    render(<NDAForm />)
    expect(screen.getByText('Party 1')).toBeInTheDocument()
    expect(screen.getByText('Party 2')).toBeInTheDocument()
  })

  it('pre-fills purpose with default value', () => {
    render(<NDAForm />)
    const purposeField = screen.getByRole('textbox', { name: /how confidential information may be used/i })
    expect(purposeField).toHaveValue('Evaluating whether to enter into a business relationship with the other party.')
  })

  it('renders MNDA term radio buttons', () => {
    render(<NDAForm />)
    expect(screen.getByText(/expires after/i)).toBeInTheDocument()
    expect(screen.getByText(/continues until terminated/i)).toBeInTheDocument()
  })

  it('renders confidentiality term radio buttons', () => {
    render(<NDAForm />)
    expect(screen.getByText(/protected for/i)).toBeInTheDocument()
    expect(screen.getByText(/in perpetuity/i)).toBeInTheDocument()
  })

  it('shows Preview NDA submit button', () => {
    render(<NDAForm />)
    expect(screen.getByRole('button', { name: /preview nda/i })).toBeInTheDocument()
  })

  it('saves form data to localStorage and navigates on submit', async () => {
    render(<NDAForm />)
    fireEvent.change(screen.getByPlaceholderText('Delaware'), { target: { value: 'California' } })
    fireEvent.change(screen.getByPlaceholderText('New Castle, DE'), { target: { value: 'San Francisco, CA' } })
    fireEvent.click(screen.getByRole('button', { name: /preview nda/i }))
    await waitFor(() => {
      expect(localStorage.setItem).toHaveBeenCalledWith(
        'nda_form_data',
        expect.stringContaining('California'),
      )
      expect(mockPush).toHaveBeenCalledWith('/preview')
    })
  })
})
