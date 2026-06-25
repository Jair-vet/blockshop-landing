export interface ParallaxConfig {
  speed: number
  direction?: 'vertical' | 'horizontal'
}

export interface FormField {
  value: string
  error: string | null
}

export interface FormState {
  email: FormField
}

export interface ValidationRule {
  required?: boolean
  pattern?: RegExp
  maxLength?: number
  minLength?: number
}

export interface ValidationRules {
  [key: string]: ValidationRule
}

export interface Feature {
  id: number
  title: string
  description: string
  icon: string
}
