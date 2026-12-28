export function normalizeOptionalText(value: unknown): string {
  if (value === null || value === undefined) {
    return ''
  }

  const text = String(value)
  if (text.trim() === '' || text.trim().toLowerCase() === 'null') {
    return ''
  }

  return text
}

export function optionalTextToNull(value: unknown): string | number | null {
  if (typeof value === 'number') {
    return value
  }

  const text = normalizeOptionalText(value)
  return text === '' ? null : text
}
