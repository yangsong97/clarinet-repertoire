import { useState, useMemo, useCallback } from 'react'
import { filterAndSort } from '../utils/filterData'

export function useFilters(allPieces) {
  const [filters, setFilters] = useState({
    periods: [],
    categories: [],
    difficulties: [],
    clarinetTypes: [],
  })
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('year')
  const [sortDirection, setSortDirection] = useState('asc')

  const toggleFilter = useCallback((key, value) => {
    setFilters(prev => {
      const arr = prev[key]
      return {
        ...prev,
        [key]: arr.includes(value) ? arr.filter(v => v !== value) : [...arr, value],
      }
    })
  }, [])

  const clearFilters = useCallback(() => {
    setFilters({ periods: [], categories: [], difficulties: [], clarinetTypes: [] })
    setSearchQuery('')
  }, [])

  const handleSort = useCallback((field) => {
    setSortBy(prev => {
      if (prev === field) {
        setSortDirection(d => d === 'asc' ? 'desc' : 'asc')
        return field
      }
      setSortDirection('asc')
      return field
    })
  }, [])

  const filtered = useMemo(
    () => filterAndSort(allPieces, { filters, searchQuery, sortBy, sortDirection }),
    [allPieces, filters, searchQuery, sortBy, sortDirection]
  )

  const hasActiveFilters = filters.periods.length > 0 ||
    filters.categories.length > 0 ||
    filters.difficulties.length > 0 ||
    filters.clarinetTypes.length > 0 ||
    searchQuery.length > 0

  return {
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
  }
}
