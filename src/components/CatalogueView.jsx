import PieceCard from './PieceCard'

export default function CatalogueView({ pieces, onSelect }) {
  if (pieces.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="font-display text-lg text-muted dark:text-muted-dark italic">No works match your filters</p>
        <p className="text-sm text-muted/60 dark:text-muted-dark/60 font-body mt-2">Try broadening your search or clearing filters</p>
      </div>
    )
  }

  return (
    <div className="view-enter grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {pieces.map(piece => (
        <PieceCard key={piece.id} piece={piece} onClick={onSelect} />
      ))}
    </div>
  )
}
