import { describe, expect, it } from 'vitest'
import { normalizeOptionalText, optionalTextToNull } from '@/utils/optionalField'

describe('optionalField', () => {
  it('normalizes null-like values to empty string', () => {
    expect(normalizeOptionalText(null)).toBe('')
    expect(normalizeOptionalText(undefined)).toBe('')
    expect(normalizeOptionalText('')).toBe('')
    expect(normalizeOptionalText('null')).toBe('')
    expect(normalizeOptionalText('Null')).toBe('')
    expect(normalizeOptionalText('2020-01-01')).toBe('2020-01-01')
  })

  it('converts empty optional values to null', () => {
    expect(optionalTextToNull('')).toBeNull()
    expect(optionalTextToNull('null')).toBeNull()
    expect(optionalTextToNull('2020-01-01')).toBe('2020-01-01')
  })
})
