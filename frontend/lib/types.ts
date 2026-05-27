export type MNDATermType = 'years' | 'until_terminated'
export type ConfidentialityTermType = 'years' | 'perpetuity'

export interface PartyInfo {
  company: string
  printName: string
  title: string
  noticeAddress: string
  signature: string | null
}

export interface NDAFormData {
  purpose: string
  effectiveDate: string
  mndaTermType: MNDATermType
  mndaTermYears: number
  confidentialityTermType: ConfidentialityTermType
  confidentialityTermYears: number
  governingLaw: string
  jurisdiction: string
  party1: PartyInfo
  party2: PartyInfo
}

export const DEFAULT_FORM_DATA: NDAFormData = {
  purpose: 'Evaluating whether to enter into a business relationship with the other party.',
  effectiveDate: new Date().toISOString().split('T')[0],
  mndaTermType: 'years',
  mndaTermYears: 1,
  confidentialityTermType: 'years',
  confidentialityTermYears: 1,
  governingLaw: '',
  jurisdiction: '',
  party1: { company: '', printName: '', title: '', noticeAddress: '', signature: null },
  party2: { company: '', printName: '', title: '', noticeAddress: '', signature: null },
}

export const NDA_STORAGE_KEY = 'nda_form_data'
