import DOMPurify from 'dompurify'

const SAFE_CONFIG = {
  ALLOWED_TAGS: ['b', 'i', 'em', 'strong', 'span'],
  ALLOWED_ATTR: [] as string[],
} satisfies Parameters<typeof DOMPurify.sanitize>[1]

export function sanitizeHTML(dirty: string): string {
  return String(DOMPurify.sanitize(dirty, SAFE_CONFIG))
}

export function sanitizeText(input: string): string {
  return input
    .trim()
    .replace(/[<>]/g, '')
    .slice(0, 500)
}

export function sanitizeEmail(email: string): string {
  return email.trim().toLowerCase().slice(0, 254)
}
