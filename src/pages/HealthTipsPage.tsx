import { Seo } from '@/components/common/Seo'
import { PageTransition } from '@/components/common/PageTransition'
import { PageHero } from '@/components/common/PageHero'
import { CtaSection } from '@/components/common/CtaSection'
import { DemoContentNotice, WellnessDisclaimer } from '@/components/common/WellnessDisclaimer'
import { Reveal } from '@/components/common/Reveal'
import { ArticleCard } from '@/components/articles/ArticleCard'
import { getAllArticles } from '@/utils/content'

export function HealthTipsPage() {
  const articles = getAllArticles()

  return (
    <PageTransition>
      <Seo
        title="Health Tips & Articles"
        description="Practical Ayurvedic wellness reading — seasonal care, digestion, skin and hair, and calming evening routines."
        path="/health-tips"
      />

      <PageHero
        eyebrow="Health tips"
        title="Ayurvedic wellness, made simple"
        description="Gentle, practical articles to help you bring time-honoured Ayurvedic habits into everyday life."
        breadcrumbs={[{ label: 'Health Tips' }]}
      />

      <section className="container-site py-12 sm:py-16">
        <DemoContentNotice className="mb-8" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((a, i) => (
            <Reveal key={a.id} delay={(i % 3) * 70}>
              <ArticleCard article={a} />
            </Reveal>
          ))}
        </div>
        <WellnessDisclaimer className="mt-12" />
      </section>

      <CtaSection
        title="Have a wellness question?"
        description="We’re always happy to share friendly guidance. Reach out on WhatsApp or send us a message."
      />
    </PageTransition>
  )
}

export default HealthTipsPage
