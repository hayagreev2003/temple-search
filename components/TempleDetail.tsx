"use client"

import { MapPin, Clock, Star } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import type { Temple } from "@/lib/types"

interface TempleDetailProps {
  temple: Temple | null
  open: boolean
  onClose: () => void
}

export function TempleDetail({ temple, open, onClose }: TempleDetailProps) {
  if (!temple) return null

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="sm:max-w-3xl w-[90vw] max-h-[90vh] overflow-y-auto p-0">
        {/* Header */}
        <div className="bg-gradient-to-br from-orange-600 to-amber-500 p-6 rounded-t-lg">
          <DialogHeader>
            <DialogTitle className="text-white text-xl font-bold leading-tight">
              {temple.name}
            </DialogTitle>
          </DialogHeader>
          <div className="flex items-center gap-2 mt-2">
            <Badge
              variant="outline"
              className="border-white/40 bg-white/20 text-white text-xs"
            >
              {temple.popularity} Popularity
            </Badge>
            <div className="flex items-center gap-1">
              {Array.from({ length: temple.rating }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-yellow-300 text-yellow-300" />
              ))}
              <span className="text-white/80 text-sm ml-1">{temple.rating}/5</span>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-5">
          {/* Info rows */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-start gap-2">
              <MapPin className="h-4 w-4 mt-0.5 text-orange-500 shrink-0" />
              <div>
                <p className="text-xs font-medium text-stone-400 uppercase tracking-wide">Location</p>
                <p className="text-stone-800 text-sm">{temple.location}</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <MapPin className="h-4 w-4 mt-0.5 text-orange-400 shrink-0" />
              <div>
                <p className="text-xs font-medium text-stone-400 uppercase tracking-wide">State / District</p>
                <p className="text-stone-800 text-sm">{temple.state} · {temple.district}</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Clock className="h-4 w-4 mt-0.5 text-amber-500 shrink-0" />
              <div>
                <p className="text-xs font-medium text-stone-400 uppercase tracking-wide">Opening Timings</p>
                <p className="text-stone-800 text-sm">{temple.openingTimings}</p>
              </div>
            </div>
          </div>

          {/* Map */}
          <div>
            <p className="text-xs font-medium text-stone-400 uppercase tracking-wide mb-2">Location on Map</p>
            <div className="rounded-lg overflow-hidden border border-amber-100 shadow-sm">
              <iframe
                src={temple.googleMapsLink}
                width="100%"
                height="380"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`Map of ${temple.name}`}
              />
            </div>
          </div>

          {/* External link */}
          <a
            href={temple.googleMapsLink.replace("&output=embed", "")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-orange-600 hover:text-orange-700 hover:underline font-medium"
          >
            <MapPin className="h-3.5 w-3.5" />
            Open in Google Maps
          </a>
        </div>
      </DialogContent>
    </Dialog>
  )
}
