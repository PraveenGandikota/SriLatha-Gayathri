import { Sparkles } from 'lucide-react'
import type { ArticleBlock } from '@/types'

/** Renders structured article blocks into accessible, well-formatted HTML. */
export function ArticleBody({ blocks }: { blocks: ArticleBlock[] }) {
  return (
    <div className="prose-article">
      {blocks.map((block, i) => {
        switch (block.type) {
          case 'heading':
            return <h2 key={i}>{block.text}</h2>
          case 'paragraph':
            return <p key={i}>{block.text}</p>
          case 'list':
            return (
              <ul key={i}>
                {block.items.map((item, j) => (
                  <li key={j}>{item}</li>
                ))}
              </ul>
            )
          case 'takeaway':
            return (
              <aside
                key={i}
                className="my-8 rounded-2xl border border-forest-200 bg-forest-50/70 p-6"
                aria-label={block.title}
              >
                <h3 className="mt-0 flex items-center gap-2 font-serif text-lg font-semibold text-forest-800">
                  <Sparkles className="h-5 w-5 text-turmeric-500" aria-hidden />
                  {block.title}
                </h3>
                <ul className="mb-0 mt-3">
                  {block.items.map((item, j) => (
                    <li key={j}>{item}</li>
                  ))}
                </ul>
              </aside>
            )
          default:
            return null
        }
      })}
    </div>
  )
}

export default ArticleBody
