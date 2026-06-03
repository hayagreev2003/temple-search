"use client"

import { Star } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import type { Temple } from "@/lib/types"
import { cn } from "@/lib/utils"
import { popularityConfig } from "@/lib/constants"

interface TempleTableProps {
  temples: Temple[]
  onSelect: (temple: Temple) => void
}

export function TempleTable({ temples, onSelect }: TempleTableProps) {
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
    <div className="overflow-x-auto rounded-lg border border-amber-100 bg-white shadow-sm">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-amber-100 bg-amber-50 text-left text-stone-600">
            <th className="px-4 py-3 font-semibold">Temple</th>
            <th className="px-4 py-3 font-semibold">Location</th>
            <th className="px-4 py-3 font-semibold">District</th>
            <th className="px-4 py-3 font-semibold">State</th>
            <th className="px-4 py-3 font-semibold whitespace-nowrap">Timings</th>
            <th className="px-4 py-3 font-semibold">Rating</th>
            <th className="px-4 py-3 font-semibold">Popularity</th>
          </tr>
        </thead>
        <tbody>
          {temples.map((temple) => (
            <tr
              key={temple.id}
              onClick={() => onSelect(temple)}
              className="cursor-pointer border-b border-stone-100 last:border-0 transition-colors hover:bg-orange-50"
            >
              <td className="px-4 py-3 font-medium text-stone-800">{temple.name}</td>
              <td className="px-4 py-3 text-stone-600">{temple.location}</td>
              <td className="px-4 py-3 text-stone-600">{temple.district}</td>
              <td className="px-4 py-3 text-stone-600">{temple.state}</td>
              <td className="px-4 py-3 text-xs text-stone-500">{temple.openingTimings}</td>
              <td className="px-4 py-3">
                <span className="flex items-center gap-1 text-stone-600">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  {temple.rating}.0
                </span>
              </td>
              <td className="px-4 py-3">
                <Badge
                  variant="outline"
                  className={cn("text-xs font-medium", popularityConfig[temple.popularity])}
                >
                  {temple.popularity}
                </Badge>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
