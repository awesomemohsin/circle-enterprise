import Image from 'next/image'
import { ArrowDownRight, ArrowUpRight, MapPin } from 'lucide-react'
import { BusinessGrid } from '@/components/business-grid'
import { Reveal } from '@/components/reveal'
import { SiteHeader } from '@/components/site-header'
import {
  companies,
  groupPillars,
  operatingPrinciples,
} from '@/lib/companies'

const coreSectors = [
  'Connectivity & Gateways',
  'Import & Export',
  'FMCG & Agro',
  'Industrial Engineering',
  'Interiors & Institutional Supply',
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground paper-grain">
      <SiteHeader />

      <main id="overview">
        {/* Hero Section */}
        <section
          className="relative mx-auto max-w-[1440px] px-6 pb-16 pt-12 sm:px-10 sm:pt-16 lg:px-16 lg:pb-24 lg:pt-20"
          aria-labelledby="hero-title"
        >
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
            {/* Left Editorial Column */}
            <div className="lg:col-span-6 xl:col-span-5">
              <div className="animate-hero-in inline-flex items-center gap-3">
                <span className="h-[1px] w-8 bg-accent" aria-hidden="true" />
                <span className="text-[12px] font-semibold uppercase tracking-[0.16em] text-accent">
                  Diversified Parent Group · Bangladesh
                </span>
              </div>

              <h1
                id="hero-title"
                className="animate-hero-delay-1 mt-6 font-serif text-[clamp(52px,6.2vw,88px)] font-semibold leading-[0.98] tracking-[-0.025em] text-foreground"
              >
                Circle
                <br />
                <em className="serif-em font-medium text-accent">
                  Enterprise
                </em>
              </h1>

              <p className="animate-hero-delay-2 mt-7 max-w-[460px] text-[16px] leading-[1.75] text-muted-foreground">
                A Dhaka-headquartered parent company uniting nine specialist
                businesses across fiber connectivity, consumer distribution,
                agribusiness, industrial engineering, interiors, and
                institutional supply—alongside its own import and export
                operations.
              </p>

              <div className="animate-hero-delay-2 mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#businesses"
                  className="group inline-flex items-center gap-3 bg-primary px-6 py-4 text-[13px] font-semibold tracking-[0.02em] text-background transition-all duration-300 hover:bg-accent"
                >
                  <span>Explore Our Businesses</span>
                  <ArrowDownRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
                <a
                  href="#about"
                  className="inline-flex items-center gap-2 border border-border-strong bg-surface/80 px-6 py-4 text-[13px] font-semibold tracking-[0.02em] text-foreground transition-colors duration-200 hover:border-primary hover:bg-surface"
                >
                  About the Group
                </a>
              </div>

              {/* Architectural Key Facts Strip */}
              <div className="animate-hero-delay-3 mt-12 grid grid-cols-3 border-t border-border pt-7">
                <div className="pr-4">
                  <p className="font-serif text-[32px] font-semibold leading-none text-foreground tabular-nums sm:text-[36px]">
                    09
                  </p>
                  <p className="mt-2.5 text-[12px] font-medium text-muted-foreground">
                    Portfolio Companies
                  </p>
                </div>
                <div className="border-l border-border px-4">
                  <p className="font-serif text-[32px] font-semibold leading-none text-foreground tabular-nums sm:text-[36px]">
                    05
                  </p>
                  <p className="mt-2.5 text-[12px] font-medium text-muted-foreground">
                    Core Sectors
                  </p>
                </div>
                <div className="border-l border-border pl-4">
                  <p className="font-serif text-[32px] font-semibold leading-none text-foreground sm:text-[36px]">
                    Dhaka
                  </p>
                  <p className="mt-2.5 text-[12px] font-medium text-muted-foreground">
                    Headquarters
                  </p>
                </div>
              </div>
            </div>

            {/* Right Framed Brand Crest Showcase */}
            <div className="animate-hero-delay-2 lg:col-span-6 xl:col-span-7">
              <figure className="relative m-0 border border-border-strong bg-surface p-2.5 shadow-[0_28px_70px_rgba(16,36,56,0.08)] sm:p-3.5">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-[1px] -top-[1px] h-5 w-5 border-l-2 border-t-2 border-accent"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-[1px] -right-[1px] h-5 w-5 border-b-2 border-r-2 border-accent"
                />

                <div className="relative flex h-[360px] w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#fdfbf7] via-[#f6f1e7] to-[#ede5d6] sm:h-[460px] lg:h-[560px]">
                  {/* Subtle architectural concentric rings */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute h-[340px] w-[340px] rounded-full border border-accent/15 sm:h-[420px] sm:w-[420px]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute h-[460px] w-[460px] rounded-full border border-primary/[0.06] sm:h-[560px] sm:w-[560px]"
                  />

                  <div className="relative z-10 flex h-full w-full items-center justify-center px-10 pb-16 pt-8 sm:px-16">
                    <Image
                      src="/portrait-logo.png"
                      alt="Circle Enterprise official crest"
                      width={2084}
                      height={2084}
                      priority
                      className="max-h-[260px] w-auto object-contain drop-shadow-[0_14px_32px_rgba(16,36,56,0.08)] transition-transform duration-700 hover:scale-[1.02] sm:max-h-[340px] lg:max-h-[390px]"
                    />
                  </div>

                  <figcaption className="absolute inset-x-0 bottom-0 z-20 flex items-center justify-between gap-4 border-t border-white/15 bg-navy-deep/92 px-5 py-4 text-background backdrop-blur-md">
                    <span className="inline-flex items-center gap-2 text-[12px] font-medium tracking-[0.04em]">
                      <MapPin className="h-3.5 w-3.5 text-accent-soft" />
                      Dhaka, Bangladesh
                    </span>
                    <span className="text-[12px] font-medium tracking-[0.04em] text-accent-soft">
                      Group Home Base
                    </span>
                  </figcaption>
                </div>
              </figure>
            </div>
          </div>
        </section>

        {/* Sector Ribbon */}
        <div className="border-y border-border bg-surface/85">
          <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-x-8 gap-y-3 px-6 py-4 sm:px-10 lg:px-16">
            {coreSectors.map((sector) => (
              <div key={sector} className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 rotate-45 bg-accent" aria-hidden="true" />
                <span className="text-[12.5px] font-medium tracking-[0.01em] text-muted-foreground">
                  {sector}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 01 / About the Group */}
        <section
          id="about"
          className="mx-auto max-w-[1440px] px-6 py-24 sm:px-10 lg:px-16 lg:py-32"
          aria-labelledby="about-title"
        >
          <Reveal>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-3">
                <p className="inline-flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.15em] text-accent">
                  <span className="tabular-nums">01</span>
                  <span className="h-[1px] w-6 bg-accent" aria-hidden="true" />
                  <span className="text-muted-foreground">About the Group</span>
                </p>
              </div>

              <div className="lg:col-span-9">
                <div className="grid grid-cols-1 items-start gap-10 xl:grid-cols-12">
                  <div className="xl:col-span-7">
                    <h2
                      id="about-title"
                      className="font-serif text-[clamp(34px,4vw,52px)] font-semibold leading-[1.08] tracking-[-0.02em] text-foreground"
                    >
                      Built around{' '}
                      <em className="serif-em text-accent">
                        everyday essentials.
                      </em>
                    </h2>
                  </div>

                  <div className="xl:col-span-5 xl:pt-2">
                    <span className="mb-5 block h-[1.5px] w-12 bg-accent" />
                    <p className="text-[15.5px] leading-[1.78] text-muted-foreground">
                      Alongside its flagship import, export, and distribution
                      operations, Circle Enterprise directs a focused portfolio
                      of specialist companies—each anchored in industries that
                      households, factories, and institutions rely on every day.
                    </p>
                  </div>
                </div>

                {/* Three Institutional Pillars */}
                <div className="mt-16 grid grid-cols-1 border-l border-t border-border md:grid-cols-3">
                  {groupPillars.map((pillar) => (
                    <div
                      key={pillar.index}
                      className="border-b border-r border-border bg-surface/55 p-8 transition-colors duration-300 hover:bg-surface"
                    >
                      <span className="text-[12px] font-semibold tracking-[0.12em] text-accent tabular-nums">
                        {pillar.index}
                      </span>
                      <h3 className="mt-4 font-serif text-[22px] font-semibold leading-[1.25] tracking-[-0.01em] text-foreground">
                        {pillar.title}
                      </h3>
                      <p className="mt-3 text-[14.5px] leading-[1.72] text-muted-foreground">
                        {pillar.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* 02 / Our Businesses */}
        <section
          id="businesses"
          className="border-t border-border bg-surface/45"
          aria-labelledby="businesses-title"
        >
          <div className="mx-auto max-w-[1440px] px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
            <Reveal>
              <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                <div>
                  <p className="inline-flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.15em] text-accent">
                    <span className="tabular-nums">02</span>
                    <span className="h-[1px] w-6 bg-accent" aria-hidden="true" />
                    <span className="text-muted-foreground">The Portfolio</span>
                  </p>
                  <h2
                    id="businesses-title"
                    className="mt-4 font-serif text-[clamp(34px,4vw,52px)] font-semibold leading-[1.08] tracking-[-0.02em] text-foreground"
                  >
                    Our <em className="serif-em text-accent">Businesses</em>
                  </h2>
                </div>

                <p className="max-w-[400px] text-[15px] leading-[1.72] text-muted-foreground">
                  Nine specialist operating companies united under Circle
                  Enterprise. Filter by sector or open any company to review its
                  profile and operating scope.
                </p>
              </div>

              <BusinessGrid />
            </Reveal>
          </div>
        </section>

        {/* 03 / Dark Navy Editorial Feature Band — Stewardship & Presence */}
        <section
          id="presence"
          className="relative overflow-hidden bg-primary text-background navy-grid-pattern"
          aria-labelledby="stewardship-title"
        >
          <div
            aria-hidden="true"
            className="h-[1px] w-full bg-gradient-to-r from-transparent via-accent-soft/60 to-transparent"
          />

          <div className="mx-auto max-w-[1440px] px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
            <Reveal>
              <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <p className="inline-flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.15em] text-accent-soft">
                    <span className="tabular-nums">03</span>
                    <span className="h-[1px] w-6 bg-accent-soft" aria-hidden="true" />
                    <span className="text-background/75">Group Stewardship</span>
                  </p>

                  <h2
                    id="stewardship-title"
                    className="mt-5 font-serif text-[clamp(34px,3.8vw,50px)] font-semibold leading-[1.1] tracking-[-0.02em] text-background"
                  >
                    Rooted in Dhaka,
                    <br />
                    <em className="serif-em text-accent-soft">
                      built for endurance.
                    </em>
                  </h2>

                  <p className="mt-6 max-w-[440px] text-[15.5px] leading-[1.78] text-background/80">
                    Circle Enterprise focuses on foundational sectors where
                    operational discipline, dependable execution, and lasting
                    commercial partnerships compound over the long term.
                  </p>
                </div>

                <div className="lg:col-span-7">
                  <div className="grid grid-cols-1 border-l border-t border-white/15 sm:grid-cols-2">
                    {operatingPrinciples.map((principle, idx) => (
                      <div
                        key={principle.title}
                        className="border-b border-r border-white/15 bg-navy-deep/40 p-8 backdrop-blur-[2px] transition-colors duration-300 hover:bg-navy-deep/65"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-accent-soft">
                            {principle.label}
                          </span>
                          <span className="text-[12px] font-medium text-background/45 tabular-nums">
                            0{idx + 1}
                          </span>
                        </div>
                        <h3 className="mt-4 font-serif text-[21px] font-semibold leading-[1.25] text-background">
                          {principle.title}
                        </h3>
                        <p className="mt-3 text-[14.5px] leading-[1.72] text-background/75">
                          {principle.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* Executive Footer */}
      <footer id="contact" className="border-t border-border bg-background">
        <div className="mx-auto max-w-[1440px] px-6 pb-10 pt-20 sm:px-10 lg:px-16 lg:pt-24">
          <div className="grid grid-cols-1 gap-12 pb-16 lg:grid-cols-12">
            {/* Brand Statement */}
            <div className="lg:col-span-5">
              <p className="inline-flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.15em] text-accent">
                <span className="tabular-nums">04</span>
                <span className="h-[1px] w-6 bg-accent" aria-hidden="true" />
                <span className="text-muted-foreground">Corporate Presence</span>
              </p>

              <div className="mt-6">
                <Image
                  src="/landscape-logo.png"
                  alt="Circle Enterprise"
                  width={2084}
                  height={550}
                  className="h-12 w-auto object-contain sm:h-14"
                />
              </div>

              <p className="mt-5 max-w-[390px] text-[14.5px] leading-[1.75] text-muted-foreground">
                Parent company and diversified business group serving
                Bangladesh’s commercial, industrial, and institutional markets.
              </p>

              <div className="mt-7 inline-flex items-center gap-2.5 border border-border bg-surface px-4 py-2.5 text-[13px] font-medium text-foreground">
                <MapPin className="h-4 w-4 text-accent" />
                <span>Headquarters · Dhaka, Bangladesh</span>
              </div>
            </div>

            {/* Portfolio Quick Index */}
            <div className="lg:col-span-5">
              <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-foreground">
                Portfolio Companies
              </p>
              <ul className="mt-5 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
                {companies.map((company) => (
                  <li key={company.id}>
                    <a
                      href="#businesses"
                      className="group inline-flex items-center gap-2.5 text-[13.5px] text-muted-foreground transition-colors hover:text-foreground"
                    >
                      <span className="text-[11px] font-semibold text-accent tabular-nums">
                        {company.index}
                      </span>
                      <span className="transition-transform duration-200 group-hover:translate-x-0.5">
                        {company.name}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Navigation & Back to Top */}
            <div className="flex flex-col justify-between gap-8 lg:col-span-2 lg:items-end">
              <div className="lg:text-right">
                <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-foreground">
                  Navigation
                </p>
                <ul className="mt-5 space-y-3 text-[13.5px] text-muted-foreground">
                  <li>
                    <a href="#overview" className="transition-colors hover:text-foreground">
                      Overview
                    </a>
                  </li>
                  <li>
                    <a href="#about" className="transition-colors hover:text-foreground">
                      About the Group
                    </a>
                  </li>
                  <li>
                    <a href="#businesses" className="transition-colors hover:text-foreground">
                      Our Businesses
                    </a>
                  </li>
                  <li>
                    <a href="#presence" className="transition-colors hover:text-foreground">
                      Stewardship
                    </a>
                  </li>
                </ul>
              </div>

              <a
                href="#overview"
                aria-label="Back to top"
                className="group inline-flex w-fit items-center gap-2 border border-border-strong bg-surface px-4 py-2.5 text-[12.5px] font-semibold tracking-[0.02em] text-foreground transition-colors hover:border-primary hover:bg-primary hover:text-background"
              >
                <span>Back to top</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-accent transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-soft" />
              </a>
            </div>
          </div>

          <div className="flex flex-col items-start justify-between gap-3 border-t border-border pt-6 text-[12px] font-medium tracking-[0.04em] text-muted-foreground sm:flex-row sm:items-center">
            <span>© {new Date().getFullYear()} Circle Enterprise</span>
            <span>Dhaka · Bangladesh</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
