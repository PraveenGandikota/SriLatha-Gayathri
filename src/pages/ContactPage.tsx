import { MapPin, Phone, Mail, Clock, MessageCircle, MapPinned } from 'lucide-react'
import { siteData } from '@/data/siteData'
import { config } from '@/config/env'
import { Seo } from '@/components/common/Seo'
import { PageTransition } from '@/components/common/PageTransition'
import { PageHero } from '@/components/common/PageHero'
import { SectionHeading } from '@/components/common/SectionHeading'
import { WhatsAppButton } from '@/components/common/WhatsAppButton'
import { ContactForm } from '@/components/forms/ContactForm'
import { generalWhatsAppUrl } from '@/utils/whatsapp'
import { localBusinessJsonLd } from '@/utils/seo'

export function ContactPage() {
  const { business, faqs } = siteData
  const addr = business.address
  const mapsQuery = encodeURIComponent(
    `${business.name}, ${addr.line1}, ${addr.line2}, ${addr.city}, ${addr.state} ${addr.postalCode}`,
  )

  return (
    <PageTransition>
      <Seo
        title="Contact"
        description={`Get in touch with ${business.name} — visit our store in ${addr.city}, call, email or message us on WhatsApp.`}
        path="/contact"
        jsonLd={localBusinessJsonLd()}
      />

      <PageHero
        eyebrow="Contact us"
        title="We’d love to help"
        description="Have a question about a product or want to place an order? Reach out — we’re friendly, knowledgeable and happy to guide you."
        breadcrumbs={[{ label: 'Contact' }]}
      />

      <section className="container-site grid gap-10 py-12 sm:py-16 lg:grid-cols-5">
        {/* Details column */}
        <div className="space-y-6 lg:col-span-2">
          <div className="card p-6">
            <h2 className="font-serif text-xl font-semibold text-forest-800">Get in touch</h2>
            <ul className="mt-5 space-y-4 text-sm">
              <ContactRow icon={<MapPin className="h-5 w-5" aria-hidden />} label="Visit us">
                {addr.line1}, {addr.line2}
                <br />
                {addr.city}, {addr.state} {addr.postalCode}
              </ContactRow>
              <ContactRow icon={<Phone className="h-5 w-5" aria-hidden />} label="Call us">
                <a href={`tel:${business.phoneDial}`} className="hover:text-forest-700">
                  {business.phoneDisplay}
                </a>
              </ContactRow>
              <ContactRow icon={<Mail className="h-5 w-5" aria-hidden />} label="Email us">
                <a href={`mailto:${config.contactEmail}`} className="break-all hover:text-forest-700">
                  {config.contactEmail}
                </a>
              </ContactRow>
              <ContactRow icon={<Clock className="h-5 w-5" aria-hidden />} label="Opening hours">
                {business.hours.map((h) => (
                  <span key={h.day} className="block">
                    {h.day}: {h.hours}
                  </span>
                ))}
              </ContactRow>
            </ul>

            <div className="mt-6 rounded-2xl bg-forest-50 p-4">
              <p className="flex items-center gap-2 text-sm font-semibold text-forest-800">
                <MessageCircle className="h-4 w-4" aria-hidden />
                Prefer WhatsApp?
              </p>
              <p className="mt-1 text-xs text-charcoal-muted">
                Message us for the quickest response and easy ordering.
              </p>
              <WhatsAppButton url={generalWhatsAppUrl()} label="Chat on WhatsApp" className="mt-3 w-full" />
            </div>
          </div>

          {/* Map placeholder card — replace with an embedded map before launch. */}
          <div className="card overflow-hidden">
            <div className="flex aspect-[4/3] flex-col items-center justify-center gap-2 bg-gradient-to-br from-sage-100 to-forest-100 text-center">
              <MapPinned className="h-9 w-9 text-forest-600" aria-hidden />
              <p className="px-6 text-sm font-medium text-forest-800">
                {business.name}
                <span className="mt-1 block text-xs font-normal text-charcoal-muted">
                  {addr.city}, {addr.state}
                </span>
              </p>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline mt-1 px-4 py-2 text-xs"
              >
                Open in Google Maps
              </a>
              <p className="px-6 pt-1 text-[11px] text-charcoal-muted">
                Demo placeholder — embed the store’s exact map location before launch.
              </p>
            </div>
          </div>
        </div>

        {/* Form column */}
        <div className="lg:col-span-3">
          <div className="card p-6 sm:p-8">
            <SectionHeading
              eyebrow="Send a message"
              title="Make an enquiry"
              description="Fill in the form and we’ll get back to you as soon as we can."
              className="mb-6"
            />
            <ContactForm />
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-gradient-to-b from-cream to-forest-50/60 py-14 sm:py-20">
        <div className="container-site">
          <SectionHeading
            eyebrow="Good to know"
            title="Frequently asked questions"
            align="center"
            className="mb-10"
          />
          <div className="mx-auto max-w-3xl divide-y divide-beige/70 overflow-hidden rounded-3xl border border-beige/70 bg-white">
            {faqs.map((faq) => (
              <details key={faq.question} className="group p-5 sm:p-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-forest-800 marker:hidden">
                  {faq.question}
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-forest-50 text-forest-700 transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-charcoal-muted">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  )
}

function ContactRow({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode
  label: string
  children: React.ReactNode
}) {
  return (
    <li className="flex gap-3">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-forest-50 text-forest-700">
        {icon}
      </span>
      <div>
        <p className="font-semibold text-forest-800">{label}</p>
        <div className="mt-0.5 text-charcoal-muted">{children}</div>
      </div>
    </li>
  )
}

export default ContactPage
