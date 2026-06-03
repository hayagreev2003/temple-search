"use client"

import { useState } from "react"
import { LayoutGrid, Table2 } from "lucide-react"
import { SearchBar } from "@/components/SearchBar"
import { FilterPanel } from "@/components/FilterPanel"
import { TempleGrid } from "@/components/TempleGrid"
import { TempleTable } from "@/components/TempleTable"
import { TempleDetail } from "@/components/TempleDetail"
import { useTempleFilter } from "@/hooks/useTempleFilter"
import { cn } from "@/lib/utils"
import type { Temple } from "@/lib/types"

type ViewMode = "grid" | "table"

export default function Home() {
  const { filters, updateFilter, resetFilters, filteredTemples, uniqueStates, uniqueDistricts } =
    useTempleFilter()

  const [selectedTemple, setSelectedTemple] = useState<Temple | null>(null)
  const [view, setView] = useState<ViewMode>("grid")

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header / Hero */}
      <header className="bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 text-white py-10 px-4 shadow-lg">
        <div className="max-w-7xl mx-auto space-y-2">
          <div className="flex items-center gap-3">
            <span className="text-4xl">🛕</span>
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Temple Verse</h1>
              <p className="text-orange-100 text-sm mt-0.5">
                Discover the sacred temples of India
              </p>
            </div>
          </div>

          {/* Search bar */}
          <div className="pt-4">
            <SearchBar
              value={filters.search}
              onChange={(v) => updateFilter("search", v)}
            />
          </div>
        </div>
      </header>

      {/* Filters */}
      <section className="bg-white border-b border-amber-100 shadow-sm px-4 py-4">
        <div className="max-w-7xl mx-auto">
          <FilterPanel
            filters={filters}
            uniqueStates={uniqueStates}
            uniqueDistricts={uniqueDistricts}
            updateFilter={updateFilter}
            resetFilters={resetFilters}
          />
        </div>
      </section>

      {/* Main content */}
      <main className="flex-1 px-4 py-6">
        <div className="max-w-7xl mx-auto space-y-4">
          <div className="flex items-center justify-between gap-4">
            <p className="text-sm text-stone-500">
              {filteredTemples.length === 0
                ? "No temples found"
                : `Showing ${filteredTemples.length} temple${filteredTemples.length !== 1 ? "s" : ""}`}
            </p>

            <div className="flex items-center rounded-lg border border-amber-100 bg-white p-0.5 shadow-sm">
              <button
                type="button"
                onClick={() => setView("grid")}
                aria-label="Grid view"
                aria-pressed={view === "grid"}
                className={cn(
                  "flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
                  view === "grid"
                    ? "bg-orange-500 text-white"
                    : "text-stone-500 hover:text-orange-600"
                )}
              >
                <LayoutGrid className="h-4 w-4" />
                Cards
              </button>
              <button
                type="button"
                onClick={() => setView("table")}
                aria-label="Table view"
                aria-pressed={view === "table"}
                className={cn(
                  "flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
                  view === "table"
                    ? "bg-orange-500 text-white"
                    : "text-stone-500 hover:text-orange-600"
                )}
              >
                <Table2 className="h-4 w-4" />
                Table
              </button>
            </div>
          </div>

          {view === "grid" ? (
            <TempleGrid temples={filteredTemples} onSelect={setSelectedTemple} />
          ) : (
            <TempleTable temples={filteredTemples} onSelect={setSelectedTemple} />
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-stone-800 text-stone-400 py-6 px-4 text-center text-sm">
        <p>Temple Verse · Explore the sacred heritage of India</p>
      </footer>

      {/* Detail modal */}
      <TempleDetail
        temple={selectedTemple}
        open={selectedTemple !== null}
        onClose={() => setSelectedTemple(null)}
      />
    </div>
  )
}
