import { useState, useCallback } from 'react'
import type { FormState, ValidationRules } from '../types'
import { sanitizeEmail } from '../utils/sanitize'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const RULES: ValidationRules = {
  email: {
    required: true,
    pattern: EMAIL_REGEX,
    maxLength: 254,
  },
}

function validate(name: string, value: string): string | null {
  const rule = RULES[name]
  if (!rule) return null

  const trimmed = value.trim()

  if (rule.required && !trimmed) return 'Este campo es requerido'
  if (rule.minLength && trimmed.length < rule.minLength)
    return `Mínimo ${rule.minLength} caracteres`
  if (rule.maxLength && trimmed.length > rule.maxLength)
    return `Máximo ${rule.maxLength} caracteres`
  if (rule.pattern && !rule.pattern.test(trimmed))
    return 'Formato inválido'

  return null
}

export function useFormValidation() {
  const [values, setValues] = useState<FormState>({
    email: { value: '', error: null },
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const { name, value } = e.target
      const sanitized = name === 'email' ? sanitizeEmail(value) : value.trim()
      setValues((prev) => ({
        ...prev,
        [name]: {
          value: sanitized,
          error: submitted ? validate(name, sanitized) : null,
        },
      }))
    },
    [submitted]
  )

  const handleSubmit = useCallback(
    (e: React.FormEvent<HTMLFormElement>, onValid: (email: string) => void) => {
      e.preventDefault()
      setSubmitted(true)

      const emailError = validate('email', values.email.value)
      setValues((prev) => ({
        ...prev,
        email: { ...prev.email, error: emailError },
      }))

      if (!emailError) {
        onValid(values.email.value)
      }
    },
    [values]
  )

  const reset = useCallback(() => {
    setValues({ email: { value: '', error: null } })
    setSubmitted(false)
  }, [])

  const isValid = Object.values(values).every((f) => !f.error && f.value)

  return { values, handleChange, handleSubmit, reset, isValid }
}
