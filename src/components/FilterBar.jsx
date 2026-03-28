import { useState } from 'react'
import { PERIODS, CATEGORIES, DIFFICULTIES, CLARINET_TYPES } from '../utils/filterData'

const DIFFICULTY_LABELS = { 1: '1', 2: '2', 3: '3', 4: '4', 5: '5' }

function FilterGroup({ label, items, activeItems, onToggle, renderLabel }) {
  return (
    <div className="flex items-center gap-1.5 flex-wrap">
      <span className="text-[10px] uppercase tracking-widest text-muted dark:text-muted-dark font-medium mr-1">{label}</span>
      {items.map(item => (
        <button
          key={item}
          onClick={() => onToggle(item)}
          className={`pill text-[11px] ${activeItems.includes(item) ? 'pill-active' : ''}`}
        >
          {renderLabel ? renderLabel(item) : item}
        </button>
      ))}
    </div>
  )
}

export default function FilterBar({ filters, onToggle, onClear, hasActiveFilters, sortBy, sortDirection, onSort, totalCount, filteredCount }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <div className="border-b border-border dark:border-border-dark bg-white dark:bg-[#141414]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        {/* Main row: Period pills + count + expand toggle */}
        <div className="flex items-center gap-3 flex-wrap">
          <FilterGroup
            label="Period"
            items={PERIODS}
            activeItems={filters.periods}
            onToggle={(v) => onToggle('periods', v)}
          />

          <div className="ml-auto flex items-center gap-3">
            <span className="text-xs text-muted dark:text-muted-dark font-body">
              {filteredCount === totalCount ? `${totalCount} works` : `${filteredCount} of ${totalCount}`}
            </span>

            {hasActiveFilters && (
              <button
                onClick={onClear}
                className="text-xs text-muted dark:text-muted-dark hover:text-black dark:hover:text-white font-body transition-colors"
              >
                Clear all
              </button>
            )}

            <button
              onClick={() => setExpanded(!expanded)}
              className="text-xs text-muted dark:text-muted-dark hover:text-black dark:hover:text-white font-body transition-colors"
            >
              {expanded ? 'Less filters' : 'More filters'}
            </button>
          </div>
        </div>

        {/* Expanded filters */}
        {expanded && (
          <div className="mt-3 pt-3 border-t border-border dark:border-border-dark space-y-2.5">
            <FilterGroup
              label="Type"
              items={CATEGORIES}
              activeItems={filters.categories}
              onToggle={(v) => onToggle('categories', v)}
            />
            <FilterGroup
              label="Difficulty"
              items={DIFFICULTIES}
              activeItems={filters.difficulties}
              onToggle={(v) => onToggle('difficulties', v)}
              renderLabel={(d) => DIFFICULTY_LABELS[d]}
            />
            <FilterGroup
              label="Clarinet"
              items={CLARINET_TYPES}
              activeItems={filters.clarinetTypes}
              onToggle={(v) => onToggle('clarinetTypes', v)}
            />

            {/* Sort controls */}
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-[10px] uppercase tracking-widest text-muted dark:text-muted-dark font-medium mr-1">Sort</span>
              {['year', 'composer', 'title', 'difficulty'].map(field => (
                <button
                  key={field}
                  onClick={() => onSort(field)}
                  className={`pill text-[11px] ${sortBy === field ? 'pill-active' : ''}`}
                >
                  {field}{sortBy === field ? (sortDirection === 'asc' ? ' ↑' : ' ↓') : ''}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
