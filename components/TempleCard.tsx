"use client"

import { MapPin, Clock } from "lucide-react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Temple } from "@/lib/types"
import { cn } from "@/lib/utils"
import { popularityConfig } from "@/lib/constants"

interface TempleCardProps {
  temple: Temple
  onClick: (temple: Temple) => void
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={cn(
            "h-4 w-4",
            i < rating ? "text-amber-400 fill-amber-400" : "text-stone-200 fill-stone-200"
          )}
          viewBox="0 0 20 20"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
      <span className="ml-1 text-xs text-stone-500">{rating}.0</span>
    </div>
  )
}

export function TempleCard({ temple, onClick }: TempleCardProps) {
  return (
    <Card
      className="cursor-pointer hover:shadow-lg hover:shadow-orange-100 transition-all duration-200 hover:-translate-y-0.5 border-amber-100 bg-white group"
      onClick={() => onClick(temple)}
    >
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-stone-800 group-hover:text-orange-700 transition-colors leading-tight line-clamp-2">
            {temple.name}
          </h3>
          <Badge
            variant="outline"
            className={cn("shrink-0 text-xs font-medium", popularityConfig[temple.popularity])}
          >
            {temple.popularity}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-2">
        <div className="flex items-start gap-1.5 text-sm text-stone-600">
          <MapPin className="h-3.5 w-3.5 mt-0.5 shrink-0 text-orange-500" />
          <span className="line-clamp-1">{temple.location}, {temple.district}</span>
        </div>
        <div className="flex items-start gap-1.5 text-sm text-stone-500">
          <Clock className="h-3.5 w-3.5 mt-0.5 shrink-0 text-amber-500" />
          <span className="line-clamp-2 text-xs">{temple.openingTimings}</span>
        </div>
        <div className="pt-1">
          <StarRating rating={temple.rating} />
        </div>
        <p className="text-xs text-orange-600 font-medium group-hover:underline">View details →</p>
      </CardContent>
    </Card>
  )
}
