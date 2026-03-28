export default function PieceCard({ piece, onClick }) {
  return (
    <button
      onClick={() => onClick(piece)}
      className="group text-left w-full border border-border dark:border-border-dark rounded-lg p-4 hover:border-black dark:hover:border-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm bg-white dark:bg-card-dark"
    >
      <div className="flex items-baseline justify-between gap-2 mb-1.5">
        <span className="text-[10px] uppercase tracking-widest text-muted dark:text-muted-dark font-body font-medium">
          {piece.period}
        </span>
        <span className="text-[11px] text-muted dark:text-muted-dark font-body tabular-nums">
          {piece.year}
        </span>
      </div>

      <h3 className="font-display text-base font-semibold leading-snug mb-1 group-hover:underline decoration-1 underline-offset-2">
        {piece.title}
      </h3>

      <p className="text-sm text-muted dark:text-muted-dark font-body">
        {piece.composer.name}
      </p>

      <div className="flex items-center justify-between mt-3">
        <span className="text-[10px] uppercase tracking-widest text-muted/60 dark:text-muted-dark/60 font-body">
          {piece.category}
        </span>
        <div className="flex gap-0.5">
          {[1, 2, 3, 4, 5].map(d => (
            <span
              key={d}
              className={`w-1.5 h-1.5 rounded-full ${
                d <= piece.difficulty
                  ? 'bg-black dark:bg-white'
                  : 'bg-border dark:bg-border-dark'
              }`}
            />
          ))}
        </div>
      </div>
    </button>
  )
}
