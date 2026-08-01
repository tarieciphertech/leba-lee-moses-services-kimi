import { useState } from 'react'
import { motion } from 'framer-motion'
import PipeDivider from '@/components/PipeDivider'
import { useSEO } from '@/hooks/useSEO'
import { Droplets, Wrench, Search, Users } from '@/components/icons'

type Category = 'all' | 'plumbing' | 'equipment' | 'before-after' | 'team'

const CATEGORIES: { key: Category; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'plumbing', label: 'Plumbing Projects' },
  { key: 'equipment', label: 'Detection Equipment' },
  { key: 'before-after', label: 'Before / After' },
  { key: 'team', label: 'Our Team' },
]

const ITEMS: { id: number; category: Exclude<Category, 'all'>; title: string; icon: typeof Droplets }[] = [
  { id: 1, category: 'plumbing', title: 'Geyser installation, Aerodrome', icon: Wrench },
  { id: 2, category: 'equipment', title: 'Acoustic leak detection kit', icon: Search },
  { id: 3, category: 'before-after', title: 'Burst pipe repair, Monarch', icon: Droplets },
  { id: 4, category: 'team', title: 'Field team on callout', icon: Users },
  { id: 5, category: 'plumbing', title: 'Commercial pipework upgrade', icon: Wrench },
  { id: 6, category: 'equipment', title: 'Digital drainage inspection camera', icon: Search },
  { id: 7, category: 'before-after', title: 'Water tank restoration', icon: Droplets },
  { id: 8, category: 'team', title: 'Technician training day', icon: Users },
  { id: 9, category: 'plumbing', title: 'Residential bathroom retrofit', icon: Wrench },
]

export default function Gallery() {
  useSEO({
    title: 'Gallery | Leba Lee Moses Services',
    description:
      'Browse plumbing projects, water detection equipment, before/after repairs and our team at work in Francistown, Botswana.',
  })

  const [filter, setFilter] = useState<Category>('all')
  const visible = filter === 'all' ? ITEMS : ITEMS.filter((i) => i.category === filter)

  return (
    <div>
      <section className="bg-flow-gradient py-20 sm:py-24">
        <div className="container-page text-center">
          <span className="eyebrow text-conserve-light">Our work</span>
          <h1 className="mx-auto mt-3 max-w-2xl text-4xl font-bold text-white sm:text-5xl">Gallery</h1>
          <p className="mx-auto mt-5 max-w-xl text-lg text-white/65">
            A look at plumbing projects, detection equipment, repairs, and the team behind the work.
          </p>
        </div>
      </section>

      <PipeDivider />

      <section className="bg-white py-16 sm:py-20">
        <div className="container-page">
          <div className="flex flex-wrap justify-center gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c.key}
                onClick={() => setFilter(c.key)}
                className={`rounded-full px-4 py-2 font-display text-sm font-medium transition-colors ${
                  filter === c.key
                    ? 'bg-current text-white'
                    : 'bg-mist text-depth-900/60 hover:bg-current/10 hover:text-current'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-3">
            {visible.map((item, i) => (
              <motion.figure
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35, delay: (i % 6) * 0.05 }}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-gradient-to-br from-current-dark via-current to-conserve"
              >
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-white/90">
                  <item.icon className="h-9 w-9" />
                  <span className="px-4 text-center font-mono text-[11px] uppercase tracking-wide text-white/60">
                    Placeholder image
                  </span>
                </div>
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 text-sm font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">
                  {item.title}
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
