import { useRef, useEffect } from 'react'

const VIEWS = [
  { id: 'catalogue', label: 'Catalogue' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'connections', label: 'Connections' },
]

export default function Navbar({ activeView, onViewChange, searchQuery, onSearchChange, darkMode, onToggleDark }) {
  const inputRef = useRef(null)

  useEffect(() => {
    const handler = (e) => {
      if (e.key === '/' && document.activeElement?.tagName !== 'INPUT') {
        e.preventDefault()
        inputRef.current?.focus()
      }
      if (e.key === 'Escape') inputRef.current?.blur()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  return (
    <header className="sticky top-0 z-40 bg-white/90 dark:bg-[#141414]/90 backdrop-blur-md border-b border-border dark:border-border-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 gap-4">
          {/* Title */}
          <h1
            className="font-display text-xl font-semibold tracking-tight cursor-pointer shrink-0 italic"
            onClick={() => onViewChange('catalogue')}
          >
            Clarinet Repertoire
          </h1>

          {/* View tabs */}
          <nav className="hidden sm:flex items-center gap-6">
            {VIEWS.map(v => (
              <button
                key={v.id}
                onClick={() => onViewChange(v.id)}
                className={`view-tab ${activeView === v.id ? 'view-tab-active' : ''}`}
              >
                {v.label}
              </button>
            ))}
          </nav>

          {/* Search + dark toggle */}
          <div className="flex items-center gap-3">
            <div className="relative">
              <input
                ref={inputRef}
                type="text"
                placeholder="Search…"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-40 sm:w-52 bg-transparent border border-border dark:border-border-dark rounded-lg px-3 py-1.5 text-sm font-body placeholder:text-muted/50 dark:placeholder:text-muted-dark/50 focus:outline-none focus:border-black dark:focus:border-white transition-colors"
              />
              <kbd className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] text-muted dark:text-muted-dark font-body border border-border dark:border-border-dark rounded px-1 pointer-events-none">
                /
              </kbd>
            </div>

            <button
              onClick={onToggleDark}
              className="w-8 h-8 flex items-center justify-center rounded-lg border border-border dark:border-border-dark hover:border-black dark:hover:border-white transition-colors text-sm"
              aria-label="Toggle dark mode"
            >
              {darkMode ? '☀' : '☾'}
            </button>
          </div>
        </div>

        {/* Mobile tabs */}
        <nav className="sm:hidden flex items-center gap-4 pb-2 -mt-1">
          {VIEWS.map(v => (
            <button
              key={v.id}
              onClick={() => onViewChange(v.id)}
              className={`view-tab text-xs ${activeView === v.id ? 'view-tab-active' : ''}`}
            >
              {v.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  )
}
