'use client'

import Image from 'next/image'
import { useEffect, useMemo, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  X,
} from 'lucide-react'
import {
  companies,
  sectorFilters,
  type Company,
  type SectorKey,
} from '@/lib/companies'

export function BusinessGrid() {
  const [activeSector, setActiveSector] = useState<SectorKey>('all')
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const filteredCompanies = useMemo(() => {
    if (activeSector === 'all') return companies
    return companies.filter((c) => c.sectorKey === activeSector)
  }, [activeSector])

  const selectedCompany: Company | null = useMemo(() => {
    if (!selectedId) return null
    return companies.find((c) => c.id === selectedId) ?? null
  }, [selectedId])

  const selectedIndex = useMemo(() => {
    if (!selectedCompany) return -1
    return companies.findIndex((c) => c.id === selectedCompany.id)
  }, [selectedCompany])

  const handlePrev = () => {
    if (selectedIndex < 0) return
    const prevIdx = (selectedIndex - 1 + companies.length) % companies.length
    setSelectedId(companies[prevIdx].id)
  }

  const handleNext = () => {
    if (selectedIndex < 0) return
    const nextIdx = (selectedIndex + 1) % companies.length
    setSelectedId(companies[nextIdx].id)
  }

  useEffect(() => {
    if (!selectedCompany) return
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedId(null)
      if (e.key === 'ArrowRight') handleNext()
      if (e.key === 'ArrowLeft') handlePrev()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = originalOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [selectedCompany, selectedIndex])

  return (
    <div>
      {/* Sector Filter Bar */}
      <div
        className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6"
        role="tablist"
        aria-label="Filter businesses by sector"
      >
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          {sectorFilters.map((filter) => {
            const count =
              filter.key === 'all'
                ? companies.length
                : companies.filter((c) => c.sectorKey === filter.key).length
            const isActive = activeSector === filter.key
            return (
              <button
                key={filter.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveSector(filter.key)}
                className={`inline-flex items-center gap-2.5 border px-4 py-2.5 text-[12.5px] font-medium tracking-[0.01em] transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'border-primary bg-primary text-background'
                    : 'border-border bg-surface/60 text-muted-foreground hover:border-accent hover:text-foreground'
                }`}
              >
                <span>{filter.label}</span>
                <span
                  className={`text-[11px] font-semibold tabular-nums ${
                    isActive ? 'text-accent-soft' : 'text-accent'
                  }`}
                >
                  0{count}
                </span>
              </button>
            )
          })}
        </div>

        <p className="text-[13px] text-muted-foreground">
          Showing{' '}
          <span className="font-semibold text-foreground tabular-nums">
            0{filteredCompanies.length}
          </span>{' '}
          of{' '}
          <span className="font-semibold text-foreground tabular-nums">
            0{companies.length}
          </span>{' '}
          operating companies
        </p>
      </div>

      {/* Architectural Portfolio Grid */}
      <div className="grid grid-cols-1 border-l border-t border-border sm:grid-cols-2 lg:grid-cols-3">
        {filteredCompanies.map((company, idx) => (
          <article
            key={`${activeSector}-${company.id}`}
            style={{ animationDelay: `${idx * 65}ms` }}
            className="animate-card-in group relative flex min-h-[285px] flex-col justify-between border-b border-r border-border bg-surface/55 p-7 transition-all duration-300 hover:-translate-y-0.5 hover:bg-surface hover:shadow-[0_18px_40px_rgba(16,36,56,0.06)]"
          >
            {/* Subtle top gold hover accent bar */}
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-accent transition-transform duration-400 group-hover:scale-x-100"
            />

            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-[12px] font-semibold tracking-[0.08em] text-accent tabular-nums">
                  {company.index}
                </span>
                <span className="border border-border/90 bg-background/80 px-2.5 py-1 text-[11px] font-medium tracking-[0.02em] text-muted-foreground transition-colors group-hover:border-accent/60 group-hover:text-foreground">
                  {company.sector}
                </span>
              </div>

              {/* Official Company Logo Stage */}
              <div className="mt-6 flex h-20 w-full items-center justify-start py-1">
                <div className="relative h-full w-44 max-w-full">
                  <Image
                    src={company.logo}
                    alt={`${company.name} logo`}
                    fill
                    sizes="(max-width: 640px) 80vw, (max-width: 1024px) 40vw, 22vw"
                    className="object-contain object-left transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
              </div>

              <div className="mt-6 flex items-baseline justify-between gap-3">
                <h3 className="text-[17.5px] font-semibold leading-[1.32] tracking-[-0.015em] text-foreground transition-colors group-hover:text-primary">
                  {company.name}
                </h3>
              </div>

              <p className="mt-1.5 text-[13px] font-semibold text-accent">
                {company.shortDescription}
              </p>

              <p className="mt-3 line-clamp-3 text-[13.5px] leading-[1.68] text-muted-foreground">
                {company.overview}
              </p>
            </div>

            <div className="mt-7 flex items-center justify-between border-t border-border/70 pt-4">
              <span className="text-[11px] font-medium tracking-[0.04em] text-muted-foreground">
                Circle Group
              </span>
              <button
                type="button"
                onClick={() => setSelectedId(company.id)}
                className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold tracking-[0.01em] text-foreground transition-colors hover:text-accent cursor-pointer"
                aria-label={`View profile for ${company.name}`}
              >
                <span>View Profile</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Editorial Company Profile Modal */}
      {selectedCompany && (
        <div
          className="animate-backdrop-in fixed inset-0 z-50 flex items-center justify-center bg-navy-deep/65 p-4 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="company-modal-title"
          onClick={() => setSelectedId(null)}
        >
          <div
            key={selectedCompany.id}
            className="animate-modal-in relative w-full max-w-2xl border border-border-strong bg-surface shadow-[0_32px_90px_rgba(11,25,40,0.35)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Header Band */}
            <div className="flex items-center justify-between border-b border-border bg-background/70 px-6 py-4 sm:px-8">
              <div className="flex items-center gap-3">
                <span className="font-mono text-[11px] tracking-[0.16em] text-accent">
                  {selectedCompany.index} / 0{companies.length}
                </span>
                <span className="h-3 w-[1px] bg-border-strong" />
                <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                  {selectedCompany.sector}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                className="inline-flex h-8 w-8 items-center justify-center border border-border bg-surface text-muted-foreground transition-colors hover:border-primary hover:text-foreground cursor-pointer"
                aria-label="Close company profile"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="px-6 py-8 sm:px-8 sm:py-9">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-[12.5px] font-semibold tracking-[0.03em] text-accent">
                    {selectedCompany.shortDescription}
                  </p>
                  <h3
                    id="company-modal-title"
                    className="mt-2 font-serif text-[30px] font-semibold leading-[1.12] tracking-[-0.015em] text-foreground sm:text-[36px]"
                  >
                    {selectedCompany.name}
                  </h3>
                </div>
                <div className="flex h-20 w-44 shrink-0 items-center justify-start sm:h-24 sm:w-48 sm:justify-end">
                  <div className="relative h-full w-full">
                    <Image
                      src={selectedCompany.logo}
                      alt={`${selectedCompany.name} logo`}
                      fill
                      sizes="192px"
                      className="object-contain object-left sm:object-right"
                    />
                  </div>
                </div>
              </div>

              <p className="mt-5 text-[15px] leading-[1.78] text-muted-foreground">
                {selectedCompany.overview}
              </p>

              <div className="mt-7 border-t border-border pt-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-foreground">
                  Core Operating Scope
                </p>
                <ul className="mt-4 space-y-3">
                  {selectedCompany.capabilities.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[14px] text-muted-foreground"
                    >
                      <span className="mt-1 grid h-4 w-4 shrink-0 place-items-center border border-accent/60 text-accent">
                        <Check className="h-2.5 w-2.5" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
                <div className="inline-flex items-center gap-2 text-[12px] text-muted-foreground">
                  <Building2 className="h-3.5 w-3.5 text-accent" />
                  <span>Part of Circle Enterprise · Bangladesh</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="inline-flex items-center gap-1.5 border border-border bg-background px-3 py-2 text-[11px] font-medium uppercase tracking-[0.12em] text-foreground transition-colors hover:border-accent cursor-pointer"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Prev
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-1.5 border border-primary bg-primary px-3 py-2 text-[11px] font-medium uppercase tracking-[0.12em] text-background transition-colors hover:border-accent hover:bg-accent cursor-pointer"
                  >
                    Next
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
