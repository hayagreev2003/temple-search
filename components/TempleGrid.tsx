import type { Temple } from "@/lib/types"
import { TempleCard } from "./TempleCard"

interface TempleGridProps {
  temples: Temple[]
  onSelect: (temple: Temple) => void
}

export function TempleGrid({ temples, onSelect }: TempleGridProps) {
  if (temples.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <span className="text-5xl mb-4">🛕</span>
        <p className="text-stone-500 text-lg">No temples found matching your search.</p>
        <p className="text-stone-400 text-sm mt-1">Try adjusting your filters or search terms.</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {temples.map((temple) => (
        <TempleCard key={temple.id} temple={temple} onClick={onSelect} />
      ))}
    </div>
  )
}
