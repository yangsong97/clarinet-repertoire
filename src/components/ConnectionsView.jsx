import { useMemo } from 'react'
import { getUniqueComposers, getRelatedComposers, PERIODS, CATEGORIES } from '../utils/filterData'
import PieceCard from './PieceCard'

export default function ConnectionsView({ allPieces, context, onContextChange, onSelect }) {
  const composers = useMemo(() => getUniqueComposers(allPieces), [allPieces])

  // If no context, show entry points
  if (!context) {
    return (
      <div className="view-enter space-y-10">
        {/* Composers */}
        <section>
          <h2 className="font-display text-xl font-semibold mb-4">Composers</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
            {composers.map(c => (
              <button
                key={c.name}
                onClick={() => onContextChange({ type: 'composer', value: c.name })}
                className="text-left border border-border dark:border-border-dark rounded-lg px-4 py-3 hover:border-black dark:hover:border-white transition-all group"
              >
                <span className="font-display text-sm font-semibold group-hover:underline decoration-1 underline-offset-2">
                  {c.name}
                </span>
                <span className="block text-[11px] text-muted dark:text-muted-dark font-body mt-0.5">
                  {c.works.length} {c.works.length === 1 ? 'work' : 'works'} · {c.nationality}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Periods */}
        <section>
          <h2 className="font-display text-xl font-semibold mb-4">Periods</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {PERIODS.map(period => {
              const count = allPieces.filter(p => p.period === period).length
              return (
                <button
                  key={period}
                  onClick={() => onContextChange({ type: 'period', value: period })}
                  className="text-left border border-border dark:border-border-dark rounded-lg px-4 py-3 hover:border-black dark:hover:border-white transition-all group"
                >
                  <span className="font-display text-sm font-semibold group-hover:underline decoration-1 underline-offset-2">{period}</span>
                  <span className="block text-[11px] text-muted dark:text-muted-dark font-body mt-0.5">{count} works</span>
                </button>
              )
            })}
          </div>
        </section>

        {/* Categories */}
        <section>
          <h2 className="font-display text-xl font-semibold mb-4">Categories</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {CATEGORIES.map(cat => {
              const count = allPieces.filter(p => p.category === cat).length
              if (count === 0) return null
              return (
                <button
                  key={cat}
                  onClick={() => onContextChange({ type: 'category', value: cat })}
                  className="text-left border border-border dark:border-border-dark rounded-lg px-4 py-3 hover:border-black dark:hover:border-white transition-all group"
                >
                  <span className="font-display text-sm font-semibold group-hover:underline decoration-1 underline-offset-2">{cat}</span>
                  <span className="block text-[11px] text-muted dark:text-muted-dark font-body mt-0.5">{count} works</span>
                </button>
              )
            })}
          </div>
        </section>
      </div>
    )
  }

  return <ContextView allPieces={allPieces} context={context} onContextChange={onContextChange} onSelect={onSelect} />
}

function ContextView({ allPieces, context, onContextChange, onSelect }) {
  const { type, value } = context

  const works = useMemo(() => {
    switch (type) {
      case 'composer': return allPieces.filter(p => p.composer.name === value)
      case 'period': return allPieces.filter(p => p.period === value)
      case 'category': return allPieces.filter(p => p.category === value)
      default: return []
    }
  }, [allPieces, type, value])

  const related = useMemo(() => {
    if (type === 'composer') {
      return getRelatedComposers(allPieces, value)
    }
    if (type === 'period') {
      return getUniqueComposers(works)
    }
    if (type === 'category') {
      const periods = [...new Set(works.map(w => w.period))]
      return periods.map(p => ({ name: p, count: works.filter(w => w.period === p).length }))
    }
    return []
  }, [allPieces, works, type, value])

  const composerInfo = type === 'composer' ? works[0]?.composer : null

  return (
    <div className="view-enter">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 mb-6 text-sm font-body">
        <button
          onClick={() => onContextChange(null)}
          className="text-muted dark:text-muted-dark hover:text-black dark:hover:text-white transition-colors"
        >
          Connections
        </button>
        <span className="text-muted/30 dark:text-muted-dark/30">→</span>
        <span className="font-medium">{value}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Main content */}
        <div className="lg:col-span-3">
          {/* Context header */}
          <div className="mb-6">
            <span className="text-[10px] uppercase tracking-widest text-muted dark:text-muted-dark font-body font-medium">
              {type}
            </span>
            <h2 className="font-display text-2xl font-semibold mt-1">{value}</h2>
            {composerInfo && (
              <p className="text-sm text-muted dark:text-muted-dark font-body mt-1">
                {composerInfo.nationality} · {composerInfo.birthYear}–{composerInfo.deathYear || 'present'}
              </p>
            )}
            <p className="text-sm text-muted dark:text-muted-dark font-body mt-1">
              {works.length} {works.length === 1 ? 'work' : 'works'}
            </p>
          </div>

          {/* Works */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {works.map(piece => (
              <PieceCard key={piece.id} piece={piece} onClick={onSelect} />
            ))}
          </div>
        </div>

        {/* Sidebar: Related */}
        <div className="lg:col-span-1">
          <h3 className="text-[10px] uppercase tracking-widest text-muted dark:text-muted-dark font-body font-medium mb-3">
            {type === 'composer' ? 'Related Composers' : type === 'period' ? 'Composers' : 'Periods'}
          </h3>
          <div className="space-y-1.5">
            {related.map(item => (
              <button
                key={item.name}
                onClick={() => onContextChange({
                  type: type === 'category' ? 'period' : 'composer',
                  value: item.name,
                })}
                className="block w-full text-left border border-border dark:border-border-dark rounded-lg px-3 py-2 hover:border-black dark:hover:border-white transition-all text-sm font-body"
              >
                <span className="font-medium">{item.name}</span>
                <span className="text-muted dark:text-muted-dark ml-2 text-xs">
                  {item.works ? `${item.works.length} works` : item.count ? `${item.count} works` : ''}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
