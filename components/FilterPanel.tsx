"use client"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Button } from "@/components/ui/button"
import type { FilterState } from "@/hooks/useTempleFilter"

interface FilterPanelProps {
  filters: FilterState
  uniqueStates: string[]
  uniqueDistricts: string[]
  updateFilter: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void
  resetFilters: () => void
}

const POPULARITY_OPTIONS = ["High", "Medium", "Low"] as const
// const TIMING_OPTIONS = ["Morning", "All Day"] as const  // timing filter hidden

export function FilterPanel({
  filters,
  uniqueStates,
  uniqueDistricts,
  updateFilter,
  resetFilters,
}: FilterPanelProps) {
  const hasActiveFilters =
    filters.state || filters.district || filters.minRating > 0 || filters.popularity || filters.timing

  return (
    <div className="flex flex-wrap gap-3 items-end">
      {/* State */}
      <div className="flex flex-col gap-1 min-w-[160px]">
        <label className="text-xs font-medium text-stone-500 uppercase tracking-wide">State</label>
        <Select value={filters.state} onValueChange={(v) => updateFilter("state", v ?? "")}>
          <SelectTrigger className="bg-white border-amber-200 text-stone-800 focus:ring-orange-500">
            <SelectValue>{filters.state || "All States"}</SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="">All States</SelectItem>
            {uniqueStates.map((s) => (
              <SelectItem key={s} value={s}>{s}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* District */}
      <div className="flex flex-col gap-1 min-w-[160px]">
        <label className="text-xs font-medium text-stone-500 uppercase tracking-wide">District</label>
        <Select
          value={filters.district}
          onValueChange={(v) => updateFilter("district", v ?? "")}
          disabled={uniqueDistricts.length === 0}
        >
          <SelectTrigger className="bg-white border-amber-200 text-stone-800 focus:ring-orange-500">
            <SelectValue>{filters.district || "All Districts"}</SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="">All Districts</SelectItem>
            {uniqueDistricts.map((d) => (
              <SelectItem key={d} value={d}>{d}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Popularity */}
      <div className="flex flex-col gap-1 min-w-[140px]">
        <label className="text-xs font-medium text-stone-500 uppercase tracking-wide">Popularity</label>
        <Select value={filters.popularity} onValueChange={(v) => updateFilter("popularity", (v ?? "") as FilterState["popularity"])}>
          <SelectTrigger className="bg-white border-amber-200 text-stone-800 focus:ring-orange-500">
            <SelectValue>{filters.popularity || "Any"}</SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="">Any</SelectItem>
            {POPULARITY_OPTIONS.map((p) => (
              <SelectItem key={p} value={p}>{p}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Timing filter — hidden, low value-add
      <div className="flex flex-col gap-1 min-w-[140px]">
        <label className="text-xs font-medium text-stone-500 uppercase tracking-wide">Timing</label>
        <Select value={filters.timing} onValueChange={(v) => updateFilter("timing", (v ?? "") as FilterState["timing"])}>
          <SelectTrigger className="bg-white border-amber-200 text-stone-800 focus:ring-orange-500">
            <SelectValue>{filters.timing || "Any"}</SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="">Any</SelectItem>
            {TIMING_OPTIONS.map((t) => (
              <SelectItem key={t} value={t}>{t}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      */}

      {/* Min Rating */}
      <div className="flex flex-col gap-2 min-w-[160px]">
        <label className="text-xs font-medium text-stone-500 uppercase tracking-wide">
          Min Rating: {filters.minRating > 0 ? `${filters.minRating}★` : "Any"}
        </label>
        <div className="px-1 pt-1">
          <Slider
            min={0}
            max={5}
            step={1}
            value={[filters.minRating]}
            onValueChange={(vals) => updateFilter("minRating", Array.isArray(vals) ? vals[0] : vals)}
            className="w-full"
          />
        </div>
      </div>

      {/* Reset */}
      {hasActiveFilters && (
        <Button
          variant="outline"
          size="sm"
          onClick={resetFilters}
          className="border-orange-300 text-orange-700 hover:bg-orange-50 self-end"
        >
          Reset filters
        </Button>
      )}
    </div>
  )
}
