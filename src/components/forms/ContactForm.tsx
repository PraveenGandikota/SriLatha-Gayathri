import { cloneElement, isValidElement, useState, type ReactElement } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Loader2, CheckCircle2, AlertTriangle, Send, Info } from 'lucide-react'
import { config } from '@/config/env'
import {
  contactSchema,
  INQUIRY_TYPES,
  PRODUCT_OPTIONS,
  type ContactFormValues,
} from './contactSchema'

type SubmitState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'success'; demo: boolean }
  | { status: 'error'; message: string }

export function ContactForm() {
  const [submit, setSubmit] = useState<SubmitState>({ status: 'idle' })

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      fullName: '',
      phone: '',
      email: '',
      inquiryType: 'Product inquiry',
      product: 'Not sure yet',
      message: '',
      consent: false as unknown as true,
    },
  })

  const onSubmit = async (values: ContactFormValues) => {
    setSubmit({ status: 'submitting' })

    // DEMO MODE: no Formspree endpoint configured. We do NOT pretend a real
    // message was sent — we clearly label the success as a local demo.
    if (!config.hasFormspree) {
      await new Promise((r) => setTimeout(r, 700))
      setSubmit({ status: 'success', demo: true })
      reset()
      return
    }

    try {
      const res = await fetch(config.formspreeEndpoint, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      })
      if (!res.ok) throw new Error(`Request failed (${res.status})`)
      setSubmit({ status: 'success', demo: false })
      reset()
    } catch {
      setSubmit({
        status: 'error',
        message:
          'We couldn’t send your message just now. Please try again, or reach us directly on WhatsApp or by phone.',
      })
    }
  }

  // Success panel
  if (submit.status === 'success') {
    return (
      <div
        role="status"
        className="flex flex-col items-center gap-3 rounded-3xl border border-forest-200 bg-forest-50 p-8 text-center"
      >
        <CheckCircle2 className="h-12 w-12 text-forest-600" aria-hidden />
        <h3 className="font-serif text-2xl font-semibold text-forest-800">Thank you!</h3>
        {submit.demo ? (
          <p className="max-w-md text-sm text-charcoal-light">
            <span className="font-semibold">Demo mode:</span> your details were validated but{' '}
            <span className="font-semibold">not actually sent</span>, because no form endpoint is
            configured yet. Connect a Formspree endpoint to receive real enquiries.
          </p>
        ) : (
          <p className="max-w-md text-sm text-charcoal-light">
            Your enquiry has been sent. We’ll get back to you as soon as we can — usually within one
            business day.
          </p>
        )}
        <button
          type="button"
          onClick={() => setSubmit({ status: 'idle' })}
          className="btn-outline mt-2"
        >
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      {/* Demo-mode banner */}
      {!config.hasFormspree && (
        <div className="flex gap-3 rounded-2xl border border-turmeric-200 bg-turmeric-50/70 p-4 text-sm text-charcoal-light">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-turmeric-700" aria-hidden />
          <p>
            <span className="font-semibold">Demo mode:</span> the form is fully functional but no
            email endpoint is connected yet, so submissions won’t be delivered. Set{' '}
            <code className="rounded bg-white px-1 py-0.5 text-xs">VITE_FORMSPREE_ENDPOINT</code> to
            go live.
          </p>
        </div>
      )}

      {submit.status === 'error' && (
        <div role="alert" className="flex gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
          <p>{submit.message}</p>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" htmlFor="fullName" error={errors.fullName?.message} required>
          <input
            id="fullName"
            type="text"
            autoComplete="name"
            aria-invalid={!!errors.fullName}
            {...register('fullName')}
            className={inputClass(!!errors.fullName)}
            placeholder="e.g. Lakshmi Rao"
          />
        </Field>

        <Field label="Phone number" htmlFor="phone" error={errors.phone?.message} required>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            aria-invalid={!!errors.phone}
            {...register('phone')}
            className={inputClass(!!errors.phone)}
            placeholder="e.g. +91 98765 43210"
          />
        </Field>
      </div>

      <Field label="Email address" htmlFor="email" error={errors.email?.message} required>
        <input
          id="email"
          type="email"
          autoComplete="email"
          aria-invalid={!!errors.email}
          {...register('email')}
          className={inputClass(!!errors.email)}
          placeholder="you@example.com"
        />
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Inquiry type" htmlFor="inquiryType" error={errors.inquiryType?.message} required>
          <select
            id="inquiryType"
            aria-invalid={!!errors.inquiryType}
            {...register('inquiryType')}
            className={inputClass(!!errors.inquiryType)}
          >
            {INQUIRY_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Product of interest" htmlFor="product" error={errors.product?.message} required>
          <select
            id="product"
            aria-invalid={!!errors.product}
            {...register('product')}
            className={inputClass(!!errors.product)}
          >
            {PRODUCT_OPTIONS.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field label="Message" htmlFor="message" error={errors.message?.message} required>
        <textarea
          id="message"
          rows={5}
          aria-invalid={!!errors.message}
          {...register('message')}
          className={inputClass(!!errors.message)}
          placeholder="How can we help you today?"
        />
      </Field>

      {/* Consent */}
      <div>
        <label htmlFor="consent" className="flex cursor-pointer items-start gap-3">
          <input
            id="consent"
            type="checkbox"
            aria-invalid={!!errors.consent}
            {...register('consent')}
            className="mt-1 h-4 w-4 shrink-0 rounded border-beige text-forest-700 focus:ring-forest-500"
          />
          <span className="text-sm text-charcoal-light">
            I consent to being contacted about my enquiry.{' '}
            <span className="text-red-600">*</span>
          </span>
        </label>
        {errors.consent && (
          <p className="mt-1.5 text-xs font-medium text-red-600" role="alert">
            {errors.consent.message}
          </p>
        )}
      </div>

      <button type="submit" disabled={isSubmitting} className="btn-primary w-full py-3.5 text-base">
        {isSubmitting ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" aria-hidden />
            Sending…
          </>
        ) : (
          <>
            <Send className="h-4 w-4" aria-hidden />
            Send enquiry
          </>
        )}
      </button>
    </form>
  )
}

function inputClass(hasError: boolean): string {
  return `w-full rounded-xl border bg-white px-4 py-3 text-sm text-charcoal shadow-soft placeholder:text-charcoal-muted focus:outline-none ${
    hasError ? 'border-red-400 focus:border-red-500' : 'border-beige focus:border-forest-400'
  }`
}

function Field({
  label,
  htmlFor,
  error,
  required,
  children,
}: {
  label: string
  htmlFor: string
  error?: string
  required?: boolean
  children: React.ReactNode
}) {
  const errorId = `${htmlFor}-error`
  // Associate the error message with the form control itself for assistive tech.
  const control =
    error && isValidElement(children)
      ? cloneElement(children as ReactElement<{ 'aria-describedby'?: string }>, {
          'aria-describedby': errorId,
        })
      : children
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-medium text-charcoal">
        {label}
        {required && <span className="text-red-600"> *</span>}
      </label>
      {control}
      {error && (
        <p id={errorId} role="alert" className="mt-1.5 text-xs font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  )
}

export default ContactForm
