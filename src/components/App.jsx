import { useState, useEffect, useCallback } from 'react'
import repertoire from '../data/repertoire.json'
import { useFilters } from '../hooks/useFilters'
import Navbar from './Navbar'
import FilterBar from './FilterBar'
import CatalogueView from './CatalogueView'
import TimelineView from './TimelineView'
import ConnectionsView from './ConnectionsView'
import PieceDetail from './PieceDetail'

export default function App() {
  const [activeView, setActiveView] = useState('catalogue')
  const [darkMode, setDarkMode] = useState(() => {
    const stored = localStorage.getItem('darkMode')
    if (stored !== null) return stored === 'true'
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })
  const [selectedPiece, setSelectedPiece] = useState(null)
  const [connectionsContext, setConnectionsContext] = useState(null)

  const {
    filters,
    searchQuery,
    setSearchQuery,
    sortBy,
    sortDirection,
    toggleFilter,
    clearFilters,
    handleSort,
    filtered,
    hasActiveFilters,
  } = useFilters(repertoire)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)
    localStorage.setItem('darkMode', darkMode)
  }, [darkMode])

  const handleViewChange = useCallback((view) => {
    setActiveView(view)
    if (view !== 'connections') setConnectionsContext(null)
  }, [])

  const navigateToConnections = useCallback((ctx) => {
    setConnectionsContext(ctx)
    setActiveView('connections')
    setSelectedPiece(null)
  }, [])

  return (
    <div className="min-h-screen bg-white dark:bg-[#141414] text-black dark:text-white transition-colors duration-300">
      <Navbar
        activeView={activeView}
        onViewChange={handleViewChange}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        darkMode={darkMode}
        onToggleDark={() => setDarkMode(d => !d)}
      />

      <FilterBar
        filters={filters}
        onToggle={toggleFilter}
        onClear={clearFilters}
        hasActiveFilters={hasActiveFilters}
        sortBy={sortBy}
        sortDirection={sortDirection}
        onSort={handleSort}
        totalCount={repertoire.length}
        filteredCount={filtered.length}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {activeView === 'catalogue' && (
          <CatalogueView pieces={filtered} onSelect={setSelectedPiece} />
        )}
        {activeView === 'timeline' && (
          <TimelineView pieces={filtered} onSelect={setSelectedPiece} />
        )}
        {activeView === 'connections' && (
          <ConnectionsView
            allPieces={repertoire}
            context={connectionsContext}
            onContextChange={setConnectionsContext}
            onSelect={setSelectedPiece}
          />
        )}
      </main>

      <PieceDetail
        piece={selectedPiece}
        onClose={() => setSelectedPiece(null)}
        onComposerClick={(name) => navigateToConnections({ type: 'composer', value: name })}
        onPeriodClick={(period) => navigateToConnections({ type: 'period', value: period })}
        onCategoryClick={(cat) => navigateToConnections({ type: 'category', value: cat })}
      />
    </div>
  )
}
