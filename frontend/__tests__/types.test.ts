import { DEFAULT_FORM_DATA, NDA_STORAGE_KEY } from '@/lib/types'

describe('NDA types and defaults', () => {
  it('DEFAULT_FORM_DATA has all required fields', () => {
    expect(DEFAULT_FORM_DATA.purpose).toBeTruthy()
    expect(DEFAULT_FORM_DATA.effectiveDate).toBeTruthy()
    expect(DEFAULT_FORM_DATA.mndaTermType).toBe('years')
    expect(DEFAULT_FORM_DATA.mndaTermYears).toBe(1)
    expect(DEFAULT_FORM_DATA.confidentialityTermType).toBe('years')
    expect(DEFAULT_FORM_DATA.confidentialityTermYears).toBe(1)
  })

  it('DEFAULT_FORM_DATA parties are initialised empty', () => {
    expect(DEFAULT_FORM_DATA.party1.company).toBe('')
    expect(DEFAULT_FORM_DATA.party2.company).toBe('')
    expect(DEFAULT_FORM_DATA.party1.signature).toBeNull()
    expect(DEFAULT_FORM_DATA.party2.signature).toBeNull()
  })

  it('NDA_STORAGE_KEY is a non-empty string', () => {
    expect(typeof NDA_STORAGE_KEY).toBe('string')
    expect(NDA_STORAGE_KEY.length).toBeGreaterThan(0)
  })
})
