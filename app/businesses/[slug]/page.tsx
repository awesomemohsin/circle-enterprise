import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Building2,
  Check,
  ExternalLink,
  Globe,
  Mail,
  MapPin,
} from 'lucide-react'
import { companies, getCompanyBySlug } from '@/lib/companies'

type PageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return companies.map((company) => ({ slug: company.id }))
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params
  const company = getCompanyBySlug(slug)
  if (!company) return { title: 'Company Not Found' }

  return {
    title: company.name,
    description: `${company.name} — ${company.shortDescription}. ${company.overview}`,
    openGraph: {
      title: `${company.name} | Circle Enterprise`,
      description: company.overview,
      images: [company.logo],
    },
  }
}

export default async function CompanyDetailPage({ params }: PageProps) {
  const { slug } = await params
  const company = getCompanyBySlug(slug)

  if (!company) {
    notFound()
  }

  const currentIdx = companies.findIndex((c) => c.id === company.id)
  const prevCompany =
    companies[(currentIdx - 1 + companies.length) % companies.length]
  const nextCompany = companies[(currentIdx + 1) % companies.length]

  return (
    <div className="paper-grain min-h-screen bg-background text-foreground">
      {/* Compact Top Bar */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/92 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-4 sm:h-[72px] sm:px-8 lg:px-12">
          <Link
            href="/"
            className="inline-flex items-center transition-opacity hover:opacity-90"
            aria-label="Circle Enterprise home"
          >
            <Image
              src="/landscape-logo.png"
              alt="Circle Enterprise"
              width={2084}
              height={550}
              className="h-10 w-auto object-contain sm:h-12"
            />
          </Link>

          <Link
            href="/#businesses"
            className="inline-flex items-center gap-2 border border-border-strong bg-surface px-3.5 py-2 text-[12px] font-semibold tracking-[0.02em] text-foreground transition-colors hover:border-primary hover:bg-primary hover:text-background"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>All Businesses</span>
          </Link>
        </div>
      </header>

      <main
        id="overview"
        className="mx-auto max-w-[1280px] px-4 py-10 sm:px-8 sm:py-16 lg:px-12 lg:py-20"
      >
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex flex-wrap items-center gap-2 text-[12px] font-medium text-muted-foreground"
        >
          <Link href="/" className="transition-colors hover:text-foreground">
            Circle Enterprise
          </Link>
          <span>/</span>
          <Link
            href="/#businesses"
            className="transition-colors hover:text-foreground"
          >
            Our Businesses
          </Link>
          <span>/</span>
          <span className="text-foreground">{company.name}</span>
        </nav>

        {/* Executive Header Card */}
        <div className="border border-border-strong bg-surface shadow-[0_24px_70px_rgba(16,36,56,0.06)]">
          {/* Navy Banner */}
          <div className="navy-grid-pattern flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-primary px-5 py-4 text-background sm:px-10">
            <div className="flex items-center gap-3">
              <span className="text-[12px] font-semibold tracking-[0.14em] text-accent-soft tabular-nums">
                {company.index} / {String(companies.length).padStart(2, '0')}
              </span>
              <span className="h-3.5 w-[1px] bg-white/20" />
              <span className="text-[11.5px] font-medium uppercase tracking-[0.14em] text-background/85">
                {company.sector}
              </span>
            </div>
            {company.certifications && company.certifications.length > 0 && (
              <span className="inline-flex items-center gap-1.5 border border-accent-soft/40 bg-white/5 px-3 py-1 text-[11px] font-semibold tracking-[0.04em] text-accent-soft">
                <Award className="h-3.5 w-3.5" />
                {company.certifications[0]}
              </span>
            )}
          </div>

          {/* Identity & Overview */}
          <div className="p-6 sm:p-10 lg:p-12">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-[12.5px] font-semibold tracking-[0.04em] text-accent">
                  {company.shortDescription}
                </p>
                <h1 className="mt-2 font-serif text-[32px] font-semibold leading-[1.1] tracking-[-0.02em] text-foreground sm:text-[46px]">
                  {company.name}
                </h1>
              </div>

              <div className="flex h-20 w-48 shrink-0 items-center justify-start sm:h-24 sm:w-56 sm:justify-end">
                <div className="relative h-full w-full">
                  <Image
                    src={company.logo}
                    alt={`${company.name} logo`}
                    fill
                    priority
                    sizes="224px"
                    className="object-contain object-left sm:object-right"
                  />
                </div>
              </div>
            </div>

            <div className="mt-7 h-[1.5px] w-16 bg-accent" />

            <div className="mt-7 grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="text-[16px] leading-[1.78] text-foreground/90">
                  {company.overview}
                </p>
                <p className="mt-4 text-[15px] leading-[1.8] text-muted-foreground">
                  {company.detailedSummary}
                </p>

                {/* Core Operating Scope */}
                <div className="mt-9">
                  <h2 className="text-[12px] font-semibold uppercase tracking-[0.15em] text-foreground">
                    Core Operating Scope
                  </h2>
                  <ul className="mt-4 grid grid-cols-1 gap-3">
                    {company.capabilities.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 border border-border bg-background/50 px-4 py-3.5 text-[14px] text-foreground/90"
                      >
                        <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center border border-accent/70 bg-surface text-accent">
                          <Check className="h-2.5 w-2.5" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right Sidebar Summary */}
              <aside className="lg:col-span-5">
                <div className="border border-border bg-background/60 p-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-accent">
                    Company Snapshot
                  </p>

                  <dl className="mt-5 space-y-4">
                    {company.highlights.map((h) => (
                      <div
                        key={h.label}
                        className="flex items-baseline justify-between gap-4 border-b border-border/70 pb-3 last:border-b-0 last:pb-0"
                      >
                        <dt className="text-[12.5px] text-muted-foreground">
                          {h.label}
                        </dt>
                        <dd className="text-[13.5px] font-semibold text-foreground">
                          {h.value}
                        </dd>
                      </div>
                    ))}
                    <div className="flex items-baseline justify-between gap-4 border-t border-border/70 pt-3">
                      <dt className="text-[12.5px] text-muted-foreground">
                        Business Group
                      </dt>
                      <dd className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-foreground">
                        <Building2 className="h-3.5 w-3.5 text-accent" />
                        Circle Enterprise
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4 border-t border-border/70 pt-3">
                      <dt className="text-[12.5px] text-muted-foreground">
                        Headquarters
                      </dt>
                      <dd className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-foreground">
                        <MapPin className="h-3.5 w-3.5 text-accent" />
                        Dhaka, Bangladesh
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-7 flex flex-col gap-3">
                    {company.website && (
                      <a
                        href={company.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex w-full items-center justify-center gap-2.5 bg-primary px-5 py-3.5 text-[12.5px] font-semibold tracking-[0.02em] text-background transition-colors hover:bg-accent"
                      >
                        <Globe className="h-4 w-4 text-accent-soft transition-colors group-hover:text-background" />
                        <span>Visit Official Website</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                    <Link
                      href={`/?dept=${encodeURIComponent(company.inquiryDepartment)}#contact`}
                      className="inline-flex w-full items-center justify-center gap-2 border border-border-strong bg-surface px-5 py-3 text-[12.5px] font-semibold tracking-[0.02em] text-foreground transition-colors hover:border-primary hover:bg-primary hover:text-background"
                    >
                      <Mail className="h-4 w-4 text-accent" />
                      <span>Inquire About {company.name}</span>
                    </Link>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </div>

        {/* Prev / Next Company Navigation */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Link
            href={`/businesses/${prevCompany.id}`}
            className="group flex items-center justify-between border border-border bg-surface/70 p-5 transition-colors hover:border-accent hover:bg-surface"
          >
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
                <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
                Previous Company
              </span>
              <p className="mt-1.5 font-serif text-[20px] font-semibold text-foreground">
                {prevCompany.name}
              </p>
            </div>
            <span className="text-[12px] font-semibold text-muted-foreground tabular-nums">
              {prevCompany.index}
            </span>
          </Link>

          <Link
            href={`/businesses/${nextCompany.id}`}
            className="group flex items-center justify-between border border-border bg-surface/70 p-5 text-right transition-colors hover:border-accent hover:bg-surface"
          >
            <span className="text-[12px] font-semibold text-muted-foreground tabular-nums">
              {nextCompany.index}
            </span>
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
                Next Company
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
              <p className="mt-1.5 font-serif text-[20px] font-semibold text-foreground">
                {nextCompany.name}
              </p>
            </div>
          </Link>
        </div>
      </main>
    </div>
  )
}
