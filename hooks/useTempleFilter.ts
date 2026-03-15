"use client"

import { useState, useMemo } from "react"
import type { Temple } from "@/lib/types"
import { temples } from "@/data/temples"

export interface FilterState {
  search: string
  state: string
  district: string
  minRating: number
  popularity: Temple["popularity"] | ""
  timing: "Morning" | "All Day" | ""
}

const initialFilters: FilterState = {
  search: "",
  state: "",
  district: "",
  minRating: 0,
  popularity: "",
  timing: "",
}

export function useTempleFilter() {
  const [filters, setFilters] = useState<FilterState>(initialFilters)

  const uniqueStates = useMemo(
    () => Array.from(new Set(temples.map((t) => t.state))).sort(),
    []
  )

  const uniqueDistricts = useMemo(() => {
    const base = filters.state
      ? temples.filter((t) => t.state === filters.state)
      : temples
    return Array.from(new Set(base.map((t) => t.district))).sort()
  }, [filters.state])

  const filteredTemples = useMemo(() => {
    const { search, state, district, minRating, popularity, timing } = filters
    return temples.filter((temple) => {
      if (search) {
        const q = search.toLowerCase()
        const matches =
          temple.name.toLowerCase().includes(q) ||
          temple.location.toLowerCase().includes(q) ||
          temple.state.toLowerCase().includes(q) ||
          temple.district.toLowerCase().includes(q)
        if (!matches) return false
      }
      if (state && temple.state !== state) return false
      if (district && temple.district !== district) return false
      if (minRating && temple.rating < minRating) return false
      if (popularity && temple.popularity !== popularity) return false
      if (timing === "All Day" && !temple.openingTimings.toLowerCase().includes("24")) return false
      if (timing === "Morning" && temple.openingTimings.toLowerCase().includes("24")) return false
      return true
    })
  }, [filters.search, filters.state, filters.district, filters.minRating, filters.popularity, filters.timing])

  function updateFilter<K extends keyof FilterState>(key: K, value: FilterState[K]) {
    setFilters((prev) => {
      const next = { ...prev, [key]: value }
      if (key === "state") next.district = ""
      return next
    })
  }

  function resetFilters() {
    setFilters(initialFilters)
  }

  return { filters, updateFilter, resetFilters, filteredTemples, uniqueStates, uniqueDistricts }
}
