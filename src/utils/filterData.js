export function filterAndSort(pieces, { filters, searchQuery, sortBy, sortDirection }) {
  let result = pieces

  if (searchQuery) {
    const q = searchQuery.toLowerCase()
    result = result.filter(p =>
      p.title.toLowerCase().includes(q) ||
      p.composer.name.toLowerCase().includes(q) ||
      p.tags.some(t => t.toLowerCase().includes(q)) ||
      p.period.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    )
  }

  if (filters.periods.length > 0) {
    result = result.filter(p => filters.periods.includes(p.period))
  }
  if (filters.categories.length > 0) {
    result = result.filter(p => filters.categories.includes(p.category))
  }
  if (filters.difficulties.length > 0) {
    result = result.filter(p => filters.difficulties.includes(p.difficulty))
  }
  if (filters.clarinetTypes.length > 0) {
    result = result.filter(p => filters.clarinetTypes.includes(p.clarinetType))
  }

  const dir = sortDirection === 'desc' ? -1 : 1
  result.sort((a, b) => {
    switch (sortBy) {
      case 'year': return (a.year - b.year) * dir
      case 'composer': return a.composer.name.localeCompare(b.composer.name) * dir
      case 'title': return a.title.localeCompare(b.title) * dir
      case 'difficulty': return (a.difficulty - b.difficulty) * dir
      default: return 0
    }
  })

  return result
}

export function getUniqueComposers(pieces) {
  const map = new Map()
  for (const p of pieces) {
    if (!map.has(p.composer.name)) {
      map.set(p.composer.name, { ...p.composer, works: [] })
    }
    map.get(p.composer.name).works.push(p)
  }
  return Array.from(map.values()).sort((a, b) => a.name.localeCompare(b.name))
}

export function getRelatedComposers(pieces, composer) {
  const target = pieces.find(p => p.composer.name === composer)
  if (!target) return []
  return getUniqueComposers(pieces)
    .filter(c => c.name !== composer && c.works.some(w => w.period === target.period))
    .slice(0, 8)
}

export const PERIODS = ['Baroque', 'Classical', 'Romantic', 'Late Romantic', '20th Century', 'Contemporary']
export const CATEGORIES = ['Solo', 'Sonata', 'Chamber', 'Concerto', 'Orchestral Excerpt', 'Opera Excerpt']
export const CLARINET_TYPES = ['Bb', 'A', 'Eb', 'Bass', 'Basset']
export const DIFFICULTIES = [1, 2, 3, 4, 5]
