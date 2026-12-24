'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  ExternalLink,
  Globe,
  MapPin,
  X,
} from 'lucide-react'
import {
  companies,
  sectorFilters,
  type Company,
  type SectorKey,
} from '@/lib/companies'

function formatCount(n: number) {
  return String(n).padStart(2, '0')
}

function formatDomain(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return url
  }
}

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
        className="mb-6 flex flex-col items-start justify-between gap-3 border-b border-border pb-4 sm:mb-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4 sm:pb-6"
        role="tablist"
        aria-label="Filter businesses by sector"
      >
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2.5">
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
                className={`inline-flex items-center gap-1.5 border px-2.5 py-1.5 text-[11px] font-medium tracking-[0.01em] transition-all duration-200 cursor-pointer sm:gap-2.5 sm:px-4 sm:py-2.5 sm:text-[12.5px] ${
                  isActive
                    ? 'border-primary bg-primary text-background'
                    : 'border-border bg-surface/60 text-muted-foreground hover:border-accent hover:text-foreground'
                }`}
              >
                <span>{filter.label}</span>
                <span
                  className={`text-[10px] font-semibold tabular-nums sm:text-[11px] ${
                    isActive ? 'text-accent-soft' : 'text-accent'
                  }`}
                >
                  {formatCount(count)}
                </span>
              </button>
            )
          })}
        </div>

        <p className="text-[11.5px] text-muted-foreground sm:text-[13px]">
          Showing{' '}
          <span className="font-semibold text-foreground tabular-nums">
            {formatCount(filteredCompanies.length)}
          </span>{' '}
          of{' '}
          <span className="font-semibold text-foreground tabular-nums">
            {formatCount(companies.length)}
          </span>{' '}
          operating companies
        </p>
      </div>

      {/* Architectural Portfolio Grid (2-col on mobile/tablet, 3-col on desktop) */}
      <div className="grid grid-cols-2 border-l border-t border-border lg:grid-cols-3">
        {filteredCompanies.map((company, idx) => (
          <article
            key={`${activeSector}-${company.id}`}
            style={{ animationDelay: `${idx * 65}ms` }}
            onClick={() => {
              if (!company.website) {
                setSelectedId(company.id)
              }
            }}
            className="animate-card-in group relative flex flex-col justify-between border-b border-r border-border bg-surface/55 p-3 transition-all duration-300 hover:-translate-y-0.5 hover:bg-surface hover:shadow-[0_18px_40px_rgba(16,36,56,0.06)] cursor-pointer sm:min-h-[285px] sm:p-6 xl:p-7"
          >
            {/* Subtle top gold hover accent bar */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-accent transition-transform duration-400 group-hover:scale-x-100"
            />

            <div>
              <div className="flex items-center justify-between gap-1.5 sm:gap-3">
                <span className="text-[10px] font-semibold tracking-[0.06em] text-accent tabular-nums sm:text-[12px] sm:tracking-[0.08em]">
                  {company.index}
                </span>
                <span className="truncate border border-border/90 bg-background/80 px-1.5 py-0.5 text-[9px] font-medium tracking-[0.01em] text-muted-foreground transition-colors group-hover:border-accent/60 group-hover:text-foreground sm:px-2.5 sm:py-1 sm:text-[11px] sm:tracking-[0.02em]">
                  {company.sector}
                </span>
              </div>

              {/* Official Company Logo Stage */}
              <div className="mt-2.5 flex h-10 w-full items-center justify-start sm:mt-6 sm:h-20 sm:py-1">
                <div className="relative h-full w-28 max-w-full sm:w-44">
                  <Image
                    src={company.logo}
                    alt={`${company.name} logo`}
                    fill
                    sizes="(max-width: 640px) 42vw, (max-width: 1024px) 40vw, 22vw"
                    className="object-contain object-left transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
              </div>

              <div className="mt-2.5 flex items-baseline justify-between gap-2 sm:mt-6 sm:gap-3">
                <h3 className="text-[13px] font-semibold leading-[1.28] tracking-[-0.015em] text-foreground transition-colors group-hover:text-primary sm:text-[17.5px] sm:leading-[1.3]">
                  {company.website ? (
                    <a
                      href={company.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="after:absolute after:inset-0 focus-visible:outline-none"
                    >
                      {company.name}
                    </a>
                  ) : (
                    company.name
                  )}
                </h3>
              </div>

              <p className="mt-1 text-[10.5px] font-semibold leading-[1.35] text-accent sm:mt-1.5 sm:text-[13px]">
                {company.shortDescription}
              </p>

              <p className="mt-3 hidden line-clamp-3 text-[13.5px] leading-[1.68] text-muted-foreground sm:block">
                {company.overview}
              </p>
            </div>

            <div className="mt-3 flex items-center justify-between gap-1.5 border-t border-border/70 pt-2.5 sm:mt-7 sm:gap-3 sm:pt-4">
              {company.website ? (
                <span className="inline-flex min-w-0 items-center gap-1 text-[10px] font-medium text-muted-foreground transition-colors group-hover:text-primary sm:gap-1.5 sm:text-[11.5px]">
                  <Globe className="h-3 w-3 shrink-0 text-accent sm:h-3.5 sm:w-3.5" />
                  <span className="hidden truncate sm:inline sm:max-w-[165px]">
                    {formatDomain(company.website)}
                  </span>
                </span>
              ) : (
                <span className="hidden text-[11px] font-medium tracking-[0.03em] text-muted-foreground sm:inline sm:text-[11.5px]">
                  Circle Group
                </span>
              )}

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  setSelectedId(company.id)
                }}
                className="relative z-10 ml-auto inline-flex shrink-0 items-center gap-1 border border-transparent px-1.5 py-0.5 text-[10.5px] font-semibold tracking-[0.01em] text-foreground transition-all duration-200 hover:border-accent/50 hover:bg-background hover:text-accent cursor-pointer sm:gap-1.5 sm:px-2.5 sm:py-1 sm:text-[12px]"
                aria-label={`View profile for ${company.name}`}
              >
                <span>View Profile</span>
                <ArrowUpRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:h-3.5 sm:w-3.5" />
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Executive Company Profile Modal (Portaled to document.body) */}
      {selectedCompany &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="animate-backdrop-in fixed inset-0 z-[100] flex items-center justify-center bg-navy-deep/75 p-3 backdrop-blur-md sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="company-modal-title"
            onClick={() => setSelectedId(null)}
          >
            <div
              key={selectedCompany.id}
              className="animate-modal-in relative max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-border-strong bg-surface shadow-[0_36px_100px_rgba(11,25,40,0.45)]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Architectural Navy Top Band */}
              <div className="navy-grid-pattern relative flex items-center justify-between border-b border-white/10 bg-primary px-4 py-3.5 text-background sm:px-8 sm:py-4">
                <div className="flex items-center gap-2.5 sm:gap-3">
                  <span className="text-[11px] font-semibold tracking-[0.14em] text-accent-soft tabular-nums sm:text-[12px]">
                    {selectedCompany.index} / {formatCount(companies.length)}
                  </span>
                  <span className="h-3.5 w-[1px] bg-white/20" />
                  <span className="text-[10.5px] font-medium uppercase tracking-[0.12em] text-background/85 sm:text-[11.5px] sm:tracking-[0.14em]">
                    {selectedCompany.sector}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedId(null)}
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-white/20 bg-white/5 text-background/80 transition-colors hover:border-accent-soft hover:bg-white/10 hover:text-background cursor-pointer"
                  aria-label="Close company profile"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Modal Identity & Overview */}
              <div className="px-4 py-6 sm:px-8 sm:py-8">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                  <div>
                    <p className="text-[12px] font-semibold tracking-[0.03em] text-accent sm:text-[12.5px]">
                      {selectedCompany.shortDescription}
                    </p>
                    <h3
                      id="company-modal-title"
                      className="mt-1.5 font-serif text-[25px] font-semibold leading-[1.14] tracking-[-0.015em] text-foreground sm:mt-2 sm:text-[34px]"
                    >
                      {selectedCompany.name}
                    </h3>
                  </div>

                  <div className="flex h-16 w-40 shrink-0 items-center justify-start sm:h-20 sm:w-44 sm:justify-end">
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

                <div className="mt-6 h-[1.5px] w-14 bg-accent" />

                <p className="mt-5 text-[15.5px] leading-[1.78] text-muted-foreground">
                  {selectedCompany.overview}
                </p>

                {/* Structured Metadata Strip */}
                <div className="mt-7 grid grid-cols-1 border-l border-t border-border bg-background/55 sm:grid-cols-3">
                  <div className="border-b border-r border-border px-4 py-3.5">
                    <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                      Business Group
                    </p>
                    <p className="mt-1 inline-flex items-center gap-1.5 text-[13px] font-semibold text-foreground">
                      <Building2 className="h-3.5 w-3.5 text-accent" />
                      Circle Enterprise
                    </p>
                  </div>
                  <div className="border-b border-r border-border px-4 py-3.5">
                    <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                      Sector
                    </p>
                    <p className="mt-1 text-[13px] font-semibold text-foreground">
                      {selectedCompany.sector}
                    </p>
                  </div>
                  <div className="border-b border-r border-border px-4 py-3.5">
                    <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                      Operating Region
                    </p>
                    <p className="mt-1 inline-flex items-center gap-1.5 text-[13px] font-semibold text-foreground">
                      <MapPin className="h-3.5 w-3.5 text-accent" />
                      Bangladesh
                    </p>
                  </div>
                </div>

                {/* Core Operating Scope */}
                <div className="mt-7">
                  <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-foreground">
                    Core Operating Scope
                  </p>
                  <ul className="mt-4 grid grid-cols-1 gap-3">
                    {selectedCompany.capabilities.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 border border-border/80 bg-background/40 px-4 py-3 text-[14px] text-foreground/85"
                      >
                        <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center border border-accent/70 bg-surface text-accent">
                          <Check className="h-2.5 w-2.5" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action & Navigation Footer */}
                <div className="mt-7 flex flex-col gap-3.5 border-t border-border pt-5 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-4 sm:pt-6">
                  <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                    {selectedCompany.website && (
                      <a
                        href={selectedCompany.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex w-full items-center justify-center gap-2 bg-primary px-4 py-2.5 text-[12px] font-semibold tracking-[0.02em] text-background transition-all duration-300 hover:bg-accent sm:w-auto"
                      >
                        <Globe className="h-3.5 w-3.5 text-accent-soft transition-colors group-hover:text-background" />
                        <span>Visit Website</span>
                        <ExternalLink className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    )}
                    <Link
                      href={`/businesses/${selectedCompany.id}`}
                      onClick={() => setSelectedId(null)}
                      className="inline-flex w-full items-center justify-center gap-1.5 border border-border-strong bg-background px-4 py-2.5 text-[12px] font-semibold tracking-[0.02em] text-foreground transition-colors hover:border-primary hover:bg-primary hover:text-background sm:w-auto"
                    >
                      <span>Full Profile Page</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-accent" />
                    </Link>
                  </div>

                  <div className="flex items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={handlePrev}
                      className="inline-flex items-center gap-1.5 border border-border-strong bg-background px-3.5 py-2.5 text-[12px] font-semibold tracking-[0.02em] text-foreground transition-colors hover:border-accent cursor-pointer"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                      Prev
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      className="inline-flex items-center gap-1.5 border border-primary bg-primary px-3.5 py-2.5 text-[12px] font-semibold tracking-[0.02em] text-background transition-colors hover:border-accent hover:bg-accent cursor-pointer"
                    >
                      Next
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </div>
  )
}
