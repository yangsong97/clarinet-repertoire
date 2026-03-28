import { useRef, useEffect, useMemo, useState } from 'react'
import { PERIODS } from '../utils/filterData'

const PERIOD_RANGES = [
  { name: 'Baroque', start: 1700, end: 1750 },
  { name: 'Classical', start: 1750, end: 1820 },
  { name: 'Romantic', start: 1820, end: 1900 },
  { name: 'Late Romantic', start: 1880, end: 1920 },
  { name: '20th Century', start: 1900, end: 2000 },
  { name: 'Contemporary', start: 2000, end: 2030 },
]

const TIMELINE_START = 1700
const TIMELINE_END = 2030
const PX_PER_YEAR = 12

export default function TimelineView({ pieces, onSelect }) {
  const scrollRef = useRef(null)
  const [hoveredPiece, setHoveredPiece] = useState(null)
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 })

  const totalWidth = (TIMELINE_END - TIMELINE_START) * PX_PER_YEAR

  // Group pieces by year to stack them
  const stacked = useMemo(() => {
    const byYear = {}
    for (const p of pieces) {
      const yr = p.year
      if (!byYear[yr]) byYear[yr] = []
      byYear[yr].push(p)
    }
    return byYear
  }, [pieces])

  // Scroll to Classical era on mount
  useEffect(() => {
    if (scrollRef.current) {
      const classicalPos = (1780 - TIMELINE_START) * PX_PER_YEAR
      scrollRef.current.scrollLeft = classicalPos - 200
    }
  }, [])

  const handleMouseEnter = (piece, e) => {
    setHoveredPiece(piece)
    const rect = e.currentTarget.getBoundingClientRect()
    const scrollRect = scrollRef.current.getBoundingClientRect()
    setTooltipPos({
      x: rect.left - scrollRect.left + scrollRef.current.scrollLeft + rect.width / 2,
      y: rect.top - scrollRect.top - 8,
    })
  }

  // Decade markers
  const decades = []
  for (let y = TIMELINE_START; y <= TIMELINE_END; y += 10) {
    decades.push(y)
  }

  if (pieces.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="font-display text-lg text-muted dark:text-muted-dark italic">No works match your filters</p>
      </div>
    )
  }

  return (
    <div className="view-enter">
      <div
        ref={scrollRef}
        className="timeline-scroll overflow-x-auto overflow-y-hidden pb-4"
      >
        <div className="relative" style={{ width: totalWidth, minHeight: 320 }}>
          {/* Period bands */}
          {PERIOD_RANGES.map((pr, i) => {
            const left = (pr.start - TIMELINE_START) * PX_PER_YEAR
            const width = (pr.end - pr.start) * PX_PER_YEAR
            const shades = [
              'bg-black/[0.02] dark:bg-white/[0.02]',
              'bg-black/[0.04] dark:bg-white/[0.04]',
              'bg-black/[0.02] dark:bg-white/[0.02]',
              'bg-black/[0.03] dark:bg-white/[0.03]',
              'bg-black/[0.04] dark:bg-white/[0.04]',
              'bg-black/[0.02] dark:bg-white/[0.02]',
            ]
            return (
              <div
                key={pr.name}
                className={`absolute top-0 bottom-0 ${shades[i]}`}
                style={{ left, width }}
              >
                <span className="absolute top-2 left-3 text-[10px] uppercase tracking-widest text-muted/40 dark:text-muted-dark/40 font-body font-medium">
                  {pr.name}
                </span>
              </div>
            )
          })}

          {/* Decade lines */}
          {decades.map(yr => {
            const left = (yr - TIMELINE_START) * PX_PER_YEAR
            return (
              <div key={yr} className="absolute top-0 bottom-0" style={{ left }}>
                <div className="h-full border-l border-border/50 dark:border-border-dark/50" />
                <span className="absolute bottom-1 left-1 text-[9px] text-muted/40 dark:text-muted-dark/40 font-body tabular-nums">
                  {yr}
                </span>
              </div>
            )
          })}

          {/* Axis line */}
          <div className="absolute left-0 right-0 top-[180px] h-px bg-border dark:bg-border-dark" />

          {/* Pieces */}
          {Object.entries(stacked).map(([year, yearPieces]) => {
            const left = (parseInt(year) - TIMELINE_START) * PX_PER_YEAR
            return yearPieces.map((piece, idx) => (
              <button
                key={piece.id}
                onClick={() => onSelect(piece)}
                onMouseEnter={(e) => handleMouseEnter(piece, e)}
                onMouseLeave={() => setHoveredPiece(null)}
                className="absolute w-3 h-3 -ml-1.5 rounded-full bg-black dark:bg-white hover:scale-150 transition-transform border-2 border-white dark:border-[#141414] z-10"
                style={{
                  left,
                  top: 174 - idx * 18,
                }}
              />
            ))
          })}

          {/* Tooltip */}
          {hoveredPiece && (
            <div
              className="absolute z-30 pointer-events-none bg-black dark:bg-white text-white dark:text-black rounded-md px-3 py-1.5 text-xs font-body shadow-lg -translate-x-1/2 -translate-y-full whitespace-nowrap"
              style={{
                left: tooltipPos.x,
                top: tooltipPos.y,
              }}
            >
              <span className="font-semibold">{hoveredPiece.title}</span>
              <span className="text-white/60 dark:text-black/60 ml-1.5">{hoveredPiece.composer.name}, {hoveredPiece.year}</span>
            </div>
          )}
        </div>
      </div>

      {/* Legend */}
      <div className="mt-4 flex items-center gap-4 text-[10px] text-muted dark:text-muted-dark font-body uppercase tracking-widest">
        <span>← Scroll to explore · Click any dot to see details →</span>
      </div>
    </div>
  )
}
