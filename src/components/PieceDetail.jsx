import { useEffect, useRef } from 'react'

export default function PieceDetail({ piece, onClose, onComposerClick, onPeriodClick, onCategoryClick }) {
  const panelRef = useRef(null)

  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  useEffect(() => {
    panelRef.current?.focus()
  }, [piece])

  if (!piece) return null

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-50 bg-black/20 dark:bg-black/50"
        onClick={onClose}
      />

      {/* Panel */}
      <div
        ref={panelRef}
        tabIndex={-1}
        className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-white dark:bg-[#1a1a1a] border-l border-border dark:border-border-dark shadow-2xl overflow-y-auto slide-in focus:outline-none"
      >
        {/* Header */}
        <div className="sticky top-0 bg-white/95 dark:bg-[#1a1a1a]/95 backdrop-blur-sm border-b border-border dark:border-border-dark px-6 py-4 flex items-start justify-between">
          <div className="pr-4">
            <div className="flex items-center gap-2 mb-1">
              <button
                onClick={() => onPeriodClick(piece.period)}
                className="text-[10px] uppercase tracking-widest text-muted dark:text-muted-dark font-body font-medium hover:text-black dark:hover:text-white transition-colors"
              >
                {piece.period}
              </button>
              <span className="text-muted/30 dark:text-muted-dark/30">·</span>
              <span className="text-[11px] text-muted dark:text-muted-dark font-body tabular-nums">{piece.year}</span>
            </div>
            <h2 className="font-display text-xl font-semibold leading-snug">{piece.title}</h2>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-lg border border-border dark:border-border-dark hover:border-black dark:hover:border-white transition-colors text-muted dark:text-muted-dark hover:text-black dark:hover:text-white shrink-0 mt-0.5"
          >
            ×
          </button>
        </div>

        <div className="px-6 py-5 space-y-6">
          {/* Composer */}
          <div>
            <Label>Composer</Label>
            <button
              onClick={() => onComposerClick(piece.composer.name)}
              className="font-display text-lg font-semibold hover:underline decoration-1 underline-offset-2"
            >
              {piece.composer.name}
            </button>
            <p className="text-sm text-muted dark:text-muted-dark font-body mt-0.5">
              {piece.composer.nationality} · {piece.composer.birthYear}–{piece.composer.deathYear || 'present'}
            </p>
          </div>

          {/* Metadata grid */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-4">
            <div>
              <Label>Category</Label>
              <button
                onClick={() => onCategoryClick(piece.category)}
                className="text-sm font-body font-medium hover:underline decoration-1 underline-offset-2"
              >
                {piece.category}
              </button>
            </div>
            <div>
              <Label>Key</Label>
              <p className="text-sm font-body font-medium">{piece.key}</p>
            </div>
            <div>
              <Label>Duration</Label>
              <p className="text-sm font-body font-medium">{piece.duration}</p>
            </div>
            <div>
              <Label>Movements</Label>
              <p className="text-sm font-body font-medium">{piece.movements}</p>
            </div>
            <div>
              <Label>Clarinet</Label>
              <p className="text-sm font-body font-medium">{piece.clarinetType} clarinet</p>
            </div>
            <div>
              <Label>Difficulty</Label>
              <div className="flex items-center gap-1 mt-0.5">
                {[1, 2, 3, 4, 5].map(d => (
                  <span
                    key={d}
                    className={`w-2 h-2 rounded-full ${
                      d <= piece.difficulty ? 'bg-black dark:bg-white' : 'bg-border dark:bg-border-dark'
                    }`}
                  />
                ))}
                <span className="text-xs text-muted dark:text-muted-dark ml-1 font-body">
                  {piece.difficulty}/5
                </span>
              </div>
            </div>
          </div>

          {/* Instrumentation */}
          <div>
            <Label>Instrumentation</Label>
            <div className="flex flex-wrap gap-1.5 mt-1">
              {piece.instrumentation.map(inst => (
                <span
                  key={inst}
                  className="text-xs font-body border border-border dark:border-border-dark rounded px-2 py-0.5"
                >
                  {inst}
                </span>
              ))}
            </div>
          </div>

          {/* Notes */}
          {piece.notes && (
            <div>
              <Label>Notes</Label>
              <p className="text-sm font-body leading-relaxed text-muted dark:text-muted-dark mt-1">
                {piece.notes}
              </p>
            </div>
          )}

          {/* Tags */}
          {piece.tags.length > 0 && (
            <div>
              <Label>Tags</Label>
              <div className="flex flex-wrap gap-1.5 mt-1">
                {piece.tags.map(tag => (
                  <span
                    key={tag}
                    className="text-[11px] font-body bg-black/5 dark:bg-white/5 rounded-full px-2.5 py-0.5"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Links */}
          {Object.keys(piece.links).length > 0 && (
            <div>
              <Label>External Links</Label>
              <div className="flex flex-wrap gap-2 mt-1.5">
                {piece.links.imslp && (
                  <a
                    href={piece.links.imslp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-body font-medium border border-border dark:border-border-dark rounded-lg px-3 py-1.5 hover:border-black dark:hover:border-white transition-colors inline-flex items-center gap-1.5"
                  >
                    IMSLP <span className="text-muted dark:text-muted-dark">↗</span>
                  </a>
                )}
                {piece.links.youtube && (
                  <a
                    href={piece.links.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-body font-medium border border-border dark:border-border-dark rounded-lg px-3 py-1.5 hover:border-black dark:hover:border-white transition-colors inline-flex items-center gap-1.5"
                  >
                    YouTube <span className="text-muted dark:text-muted-dark">↗</span>
                  </a>
                )}
                {piece.links.publisher && (
                  <a
                    href={piece.links.publisher}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-body font-medium border border-border dark:border-border-dark rounded-lg px-3 py-1.5 hover:border-black dark:hover:border-white transition-colors inline-flex items-center gap-1.5"
                  >
                    Publisher <span className="text-muted dark:text-muted-dark">↗</span>
                  </a>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  )
}

function Label({ children }) {
  return (
    <span className="block text-[10px] uppercase tracking-widest text-muted dark:text-muted-dark font-body font-medium mb-0.5">
      {children}
    </span>
  )
}
