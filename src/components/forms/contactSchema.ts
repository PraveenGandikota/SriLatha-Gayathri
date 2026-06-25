import { z } from 'zod'
import { siteData } from '@/data/siteData'

export const INQUIRY_TYPES = [
  'Product inquiry',
  'Order assistance',
  'General question',
  'Store visit',
  'Other',
] as const

// Product options come straight from centralized data (plus a generic option).
export const PRODUCT_OPTIONS = ['Not sure yet', ...siteData.products.map((p) => p.name)] as const

export const contactSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Please enter your full name')
    .max(80, 'Name is too long'),
  phone: z
    .string()
    .trim()
    .min(7, 'Please enter a valid phone number')
    .max(20, 'Phone number is too long')
    .regex(/^[+\d][\d\s-]{6,}$/, 'Please enter a valid phone number'),
  email: z.string().trim().email('Please enter a valid email address'),
  inquiryType: z.enum(INQUIRY_TYPES, {
    errorMap: () => ({ message: 'Please select an inquiry type' }),
  }),
  product: z.string().trim().min(1, 'Please choose an option'),
  message: z
    .string()
    .trim()
    .min(10, 'Please tell us a little more (at least 10 characters)')
    .max(1000, 'Message is too long'),
  consent: z.literal(true, {
    errorMap: () => ({ message: 'Please confirm you consent to be contacted' }),
  }),
})

export type ContactFormValues = z.infer<typeof contactSchema>
