import Image from 'next/image'
import Link from 'next/link'
import { ArrowDownRight, ArrowUpRight, MapPin, Quote } from 'lucide-react'
import { AnimatedCounter } from '@/components/animated-counter'
import { BusinessGrid } from '@/components/business-grid'
import { ContactSection } from '@/components/contact-section'
import { Reveal } from '@/components/reveal'
import { SiteHeader } from '@/components/site-header'
import {
  companies,
  groupFootprint,
  groupMilestones,
  groupPillars,
  operatingPrinciples,
} from '@/lib/companies'

const coreSectors = [
  'Connectivity & Gateways',
  'Import & Export',
  'FMCG & Agro',
  'Industrial Engineering',
  'Interiors & Institutional',
  'Healthcare & Pharmacy',
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground paper-grain">
      <SiteHeader />

      <main id="overview">
        {/* Hero Section */}
        <section
          className="relative mx-auto max-w-[1440px] px-4 pb-8 pt-6 sm:px-8 sm:pb-16 sm:pt-12 lg:px-12 lg:py-12 xl:px-16 xl:pb-20 xl:pt-16"
          aria-labelledby="hero-title"
        >
          <div className="grid grid-cols-1 items-center gap-7 sm:gap-10 lg:grid-cols-12 lg:gap-10 xl:gap-12">
            {/* Left Editorial Column */}
            <div className="lg:col-span-6 xl:col-span-5">
              <div className="animate-hero-in inline-flex items-center gap-2 sm:gap-3">
                <span
                  className="animate-line-draw h-[1.5px] w-6 bg-accent sm:w-9"
                  aria-hidden="true"
                />
                <span className="text-[10px] font-semibold uppercase tracking-[0.13em] text-accent sm:text-[12px] sm:tracking-[0.16em]">
                  Diversified Business Group · Bangladesh
                </span>
              </div>

              <h1
                id="hero-title"
                className="animate-hero-delay-1 mt-3.5 font-serif text-[38px] font-semibold leading-[0.98] tracking-[-0.025em] text-foreground sm:mt-5 sm:text-[clamp(48px,5.2vw,84px)] xl:mt-6"
              >
                Circle
                <br />
                <em className="serif-em font-medium text-accent">
                  Enterprise
                </em>
              </h1>

              <p className="animate-hero-delay-2 mt-3.5 max-w-[460px] text-[13.5px] leading-[1.64] text-muted-foreground sm:mt-5 sm:text-[15.5px] sm:leading-[1.72] xl:mt-7 xl:text-[16px] xl:leading-[1.75]">
                A Dhaka-headquartered business group uniting ten specialist
                businesses across fiber connectivity, consumer distribution,
                agribusiness, healthcare, industrial engineering, interiors, and
                institutional supply—alongside its own import and export
                operations.
              </p>

              {/* Two CTA buttons side-by-side on mobile */}
              <div className="animate-hero-delay-2 mt-5 grid grid-cols-2 gap-2.5 sm:mt-6 sm:flex sm:flex-wrap sm:items-center sm:gap-4 xl:mt-9">
                <a
                  href="#businesses"
                  className="group inline-flex items-center justify-center gap-1.5 bg-primary px-3 py-3 text-[11.5px] font-semibold tracking-[0.01em] text-background transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent hover:shadow-[0_12px_28px_rgba(156,125,72,0.28)] sm:gap-3 sm:px-6 sm:py-3.5 sm:text-[13px] xl:py-4"
                >
                  <span>Our Businesses</span>
                  <ArrowDownRight
                    className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5 sm:h-4 sm:w-4"
                    aria-hidden="true"
                  />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-1.5 border border-border-strong bg-surface/80 px-3 py-3 text-[11.5px] font-semibold tracking-[0.01em] text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-primary hover:bg-surface sm:gap-2 sm:px-6 sm:py-3.5 sm:text-[13px] xl:py-4"
                >
                  Corporate Inquiries
                </a>
              </div>

              {/* Architectural Key Facts Strip */}
              <div className="animate-hero-delay-3 mt-6 grid grid-cols-3 border-t border-border pt-4 sm:mt-10 sm:pt-6 lg:mt-8 lg:pt-5 xl:mt-11 xl:pt-7">
                <div className="pr-2 sm:pr-4">
                  <p className="font-serif text-[22px] font-semibold leading-none text-foreground sm:text-[32px] xl:text-[36px]">
                    <AnimatedCounter target={10} />
                  </p>
                  <p className="mt-1.5 text-[10.5px] font-medium leading-snug text-muted-foreground sm:mt-2.5 sm:text-[12px]">
                    Portfolio Companies
                  </p>
                </div>
                <div className="border-l border-border px-2 sm:px-4">
                  <p className="font-serif text-[22px] font-semibold leading-none text-foreground sm:text-[32px] xl:text-[36px]">
                    <AnimatedCounter target={6} />
                  </p>
                  <p className="mt-1.5 text-[10.5px] font-medium leading-snug text-muted-foreground sm:mt-2.5 sm:text-[12px]">
                    Core Sectors
                  </p>
                </div>
                <div className="border-l border-border pl-2 sm:pl-4">
                  <p className="font-serif text-[22px] font-semibold leading-none text-foreground sm:text-[32px] xl:text-[36px]">
                    Dhaka
                  </p>
                  <p className="mt-1.5 text-[10.5px] font-medium leading-snug text-muted-foreground sm:mt-2.5 sm:text-[12px]">
                    Headquarters
                  </p>
                </div>
              </div>
            </div>

            {/* Right Framed Brand Crest Showcase */}
            <div className="animate-hero-delay-2 lg:col-span-6 xl:col-span-7">
              <figure className="relative m-0 border border-border-strong bg-surface p-2 shadow-[0_30px_80px_rgba(16,36,56,0.09)] sm:p-3 xl:p-3.5">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-[1px] -top-[1px] h-4 w-4 border-l-2 border-t-2 border-accent sm:h-6 sm:w-6"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-[1px] -right-[1px] h-4 w-4 border-b-2 border-r-2 border-accent sm:h-6 sm:w-6"
                />

                <div className="relative flex h-[235px] w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#fdfbf7] via-[#f6f1e7] to-[#ece3d2] sm:h-[380px] md:h-[420px] lg:h-[460px] xl:h-[540px]">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute h-[220px] w-[220px] rounded-full bg-[radial-gradient(circle,rgba(201,174,123,0.22)_0%,transparent_70%)] sm:h-[380px] sm:w-[380px]"
                  />

                  <div
                    aria-hidden="true"
                    className="animate-orbit-slow pointer-events-none absolute h-[185px] w-[185px] rounded-full border border-dashed border-accent/30 sm:h-[320px] sm:w-[320px] lg:h-[350px] lg:w-[350px] xl:h-[410px] xl:w-[410px]"
                  />
                  <div
                    aria-hidden="true"
                    className="animate-orbit-reverse pointer-events-none absolute h-[255px] w-[255px] rounded-full border border-primary/[0.08] sm:h-[430px] sm:w-[430px] lg:h-[460px] lg:w-[460px] xl:h-[540px] xl:w-[540px]"
                  >
                    <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-accent/55" />
                    <span className="absolute -bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-primary/30" />
                  </div>

                  <div className="animate-crest-float relative z-10 flex h-full w-full items-center justify-center px-8 pb-11 pt-4 sm:px-14 sm:pb-16 sm:pt-8">
                    <Image
                      src="/portrait-logo.png"
                      alt="Circle Enterprise official crest"
                      width={2084}
                      height={2084}
                      priority
                      className="max-h-[145px] w-auto object-contain drop-shadow-[0_16px_36px_rgba(16,36,56,0.1)] transition-transform duration-700 hover:scale-[1.03] sm:max-h-[260px] md:max-h-[290px] lg:max-h-[300px] xl:max-h-[370px]"
                    />
                  </div>

                  <figcaption className="absolute inset-x-0 bottom-0 z-20 flex items-center justify-between gap-2 border-t border-white/15 bg-navy-deep/92 px-3.5 py-2.5 text-background backdrop-blur-md sm:px-5 sm:py-3.5 xl:py-4">
                    <span className="inline-flex items-center gap-1.5 text-[10.5px] font-medium tracking-[0.03em] sm:gap-2 sm:text-[12px]">
                      <MapPin className="h-3 w-3 shrink-0 text-accent-soft sm:h-3.5 sm:w-3.5" />
                      Dhaka, Bangladesh
                    </span>
                    <span className="text-[10.5px] font-medium tracking-[0.03em] text-accent-soft sm:text-[12px]">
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
          <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-start gap-x-4 gap-y-2 px-4 py-3 sm:justify-between sm:gap-x-8 sm:px-8 sm:py-4 lg:px-12 xl:px-16">
            {coreSectors.map((sector, idx) => (
              <Reveal key={sector} delayMs={idx * 70} variant="up">
                <div className="group flex items-center gap-1.5 sm:gap-2.5">
                  <span
                    className="h-1.5 w-1.5 shrink-0 rotate-45 bg-accent transition-transform duration-300 group-hover:rotate-90"
                    aria-hidden="true"
                  />
                  <span className="text-[11px] font-medium tracking-[0.01em] text-muted-foreground transition-colors group-hover:text-foreground sm:text-[12.5px]">
                    {sector}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* 01 / About the Group & Footprint */}
        <section
          id="about"
          className="mx-auto max-w-[1440px] px-4 py-11 sm:px-8 sm:py-20 lg:px-12 lg:py-24 xl:px-16 xl:py-28"
          aria-labelledby="about-title"
        >
          <div className="grid grid-cols-1 gap-5 sm:gap-8 lg:grid-cols-12 lg:gap-10 xl:gap-12">
            <Reveal variant="left" className="lg:col-span-3">
              <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-accent sm:gap-3 sm:text-[12px]">
                <span className="tabular-nums">01</span>
                <span className="h-[1px] w-5 bg-accent sm:w-6" aria-hidden="true" />
                <span className="text-muted-foreground">About the Group</span>
              </p>
            </Reveal>

            <div className="lg:col-span-9">
              <div className="grid grid-cols-1 items-start gap-5 sm:gap-8 xl:grid-cols-12 xl:gap-10">
                <Reveal variant="up" className="xl:col-span-7">
                  <h2
                    id="about-title"
                    className="font-serif text-[27px] font-semibold leading-[1.1] tracking-[-0.02em] text-foreground sm:text-[clamp(32px,4vw,52px)]"
                  >
                    Built around{' '}
                    <em className="serif-em text-accent">
                      everyday essentials.
                    </em>
                  </h2>
                </Reveal>

                <Reveal variant="right" delayMs={120} className="xl:col-span-5 xl:pt-2">
                  <Reveal variant="line" delayMs={180} className="mb-3.5 h-[1.5px] w-12 bg-accent sm:mb-5 sm:w-14" />
                  <p className="text-[13.5px] leading-[1.68] text-muted-foreground sm:text-[15.5px] sm:leading-[1.78]">
                    Alongside its flagship import, export, and distribution
                    operations, Circle Enterprise directs a focused portfolio
                    of specialist companies—each anchored in industries that
                    households, factories, and institutions rely on every day.
                  </p>
                </Reveal>
              </div>

              {/* Three Institutional Pillars */}
              <div className="mt-8 grid grid-cols-1 border-l border-t border-border sm:mt-14 md:grid-cols-3 xl:mt-16">
                {groupPillars.map((pillar, idx) => (
                  <Reveal
                    key={pillar.index}
                    delayMs={idx * 110}
                    variant="up"
                    className="flex"
                  >
                    <div className="group relative w-full border-b border-r border-border bg-surface/55 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:bg-surface hover:shadow-[0_16px_36px_rgba(16,36,56,0.06)] sm:p-6 lg:p-7 xl:p-8">
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-accent transition-transform duration-400 group-hover:scale-x-100"
                      />
                      <span className="text-[11px] font-semibold tracking-[0.12em] text-accent tabular-nums sm:text-[12px]">
                        {pillar.index}
                      </span>
                      <h3 className="mt-2.5 font-serif text-[18px] font-semibold leading-[1.25] tracking-[-0.01em] text-foreground sm:mt-4 sm:text-[22px]">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-[13px] leading-[1.62] text-muted-foreground sm:mt-3 sm:text-[14.5px] sm:leading-[1.72]">
                        {pillar.description}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>

              {/* Group Footprint & Scale Bar */}
              <div className="mt-6 grid grid-cols-2 border-l border-t border-border bg-background/70 sm:mt-8 lg:grid-cols-4">
                {groupFootprint.map((item, idx) => (
                  <Reveal
                    key={item.label}
                    delayMs={idx * 80}
                    variant="up"
                    className="flex"
                  >
                    <div className="w-full border-b border-r border-border p-4 sm:p-5">
                      <p className="font-serif text-[22px] font-semibold leading-none text-primary sm:text-[28px]">
                        {item.value}
                      </p>
                      <p className="mt-1.5 text-[11.5px] font-semibold text-foreground sm:text-[12.5px]">
                        {item.label}
                      </p>
                      <p className="mt-1 hidden text-[12px] leading-[1.5] text-muted-foreground sm:block">
                        {item.detail}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 02 / Our Businesses */}
        <section
          id="businesses"
          className="border-t border-border bg-surface/45"
          aria-labelledby="businesses-title"
        >
          <div className="mx-auto max-w-[1440px] px-4 py-11 sm:px-8 sm:py-20 lg:px-12 lg:py-24 xl:px-16 xl:py-28">
            <div className="mb-7 flex flex-col justify-between gap-3.5 sm:mb-12 sm:gap-5 lg:flex-row lg:items-end lg:gap-6">
              <Reveal variant="left">
                <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-accent sm:gap-3 sm:text-[12px]">
                  <span className="tabular-nums">02</span>
                  <span className="h-[1px] w-5 bg-accent sm:w-6" aria-hidden="true" />
                  <span className="text-muted-foreground">The Portfolio</span>
                </p>
                <h2
                  id="businesses-title"
                  className="mt-2.5 font-serif text-[27px] font-semibold leading-[1.08] tracking-[-0.02em] text-foreground sm:mt-4 sm:text-[clamp(32px,4vw,52px)]"
                >
                  Our <em className="serif-em text-accent">Businesses</em>
                </h2>
              </Reveal>

              <Reveal variant="right" delayMs={100}>
                <p className="max-w-[400px] text-[13px] leading-[1.65] text-muted-foreground sm:text-[15px] sm:leading-[1.72]">
                  Ten specialist operating companies united under Circle
                  Enterprise. Filter by sector, visit a company website, or open
                  its full profile.
                </p>
              </Reveal>
            </div>

            <Reveal variant="up" delayMs={120}>
              <BusinessGrid />
            </Reveal>
          </div>
        </section>

        {/* 03 / Leadership Note & Group Heritage Timeline */}
        <section
          id="heritage"
          className="border-t border-border bg-background"
          aria-labelledby="heritage-title"
        >
          <div className="mx-auto max-w-[1440px] px-4 py-11 sm:px-8 sm:py-20 lg:px-12 lg:py-24 xl:px-16 xl:py-28">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10 xl:gap-12">
              {/* Leadership Perspective */}
              <Reveal variant="left" className="lg:col-span-5">
                <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-accent sm:gap-3 sm:text-[12px]">
                  <span className="tabular-nums">03</span>
                  <span className="h-[1px] w-5 bg-accent sm:w-6" aria-hidden="true" />
                  <span className="text-muted-foreground">
                    Leadership &amp; Heritage
                  </span>
                </p>

                <h2
                  id="heritage-title"
                  className="mt-3 font-serif text-[27px] font-semibold leading-[1.1] tracking-[-0.02em] text-foreground sm:mt-4 sm:text-[clamp(32px,3.8vw,48px)]"
                >
                  Guided by{' '}
                  <em className="serif-em text-accent">steady stewardship.</em>
                </h2>

                <blockquote className="mt-6 border-l-2 border-accent bg-surface/80 p-5 sm:mt-8 sm:p-7">
                  <Quote className="h-5 w-5 text-accent/70" aria-hidden="true" />
                  <p className="mt-3 font-serif text-[18px] leading-[1.5] text-foreground sm:text-[21px]">
                    “Lasting enterprises are built by serving real needs with
                    consistency—earning trust across every household connected,
                    every shipment delivered, and every mandate fulfilled.”
                  </p>
                  <footer className="mt-4 border-t border-border/70 pt-3 text-[11.5px] font-semibold uppercase tracking-[0.13em] text-muted-foreground">
                    Office of the Chairman · Circle Enterprise
                  </footer>
                </blockquote>
              </Reveal>

              {/* Four-Phase Group Evolution Timeline */}
              <div className="lg:col-span-7">
                <div className="grid grid-cols-1 border-l border-t border-border sm:grid-cols-2">
                  {groupMilestones.map((milestone, idx) => (
                    <Reveal
                      key={milestone.phase}
                      delayMs={idx * 95}
                      variant="up"
                      className="flex"
                    >
                      <div className="group relative w-full border-b border-r border-border bg-surface/55 p-5 transition-all duration-300 hover:bg-surface sm:p-6 lg:p-7">
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-accent transition-transform duration-400 group-hover:scale-x-100"
                        />
                        <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
                          {milestone.phase}
                        </span>
                        <h3 className="mt-2.5 font-serif text-[18px] font-semibold leading-[1.25] text-foreground sm:mt-3 sm:text-[20px]">
                          {milestone.title}
                        </h3>
                        <p className="mt-2 text-[13px] leading-[1.64] text-muted-foreground sm:text-[14px] sm:leading-[1.7]">
                          {milestone.description}
                        </p>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 04 / Dark Navy Editorial Feature Band — Stewardship */}
        <section
          id="presence"
          className="relative overflow-hidden bg-primary text-background navy-grid-pattern"
          aria-labelledby="stewardship-title"
        >
          <div
            aria-hidden="true"
            className="h-[1px] w-full bg-gradient-to-r from-transparent via-accent-soft/60 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 top-1/2 h-[480px] w-[480px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(201,174,123,0.11)_0%,transparent_70%)]"
          />

          <div className="relative mx-auto max-w-[1440px] px-4 py-11 sm:px-8 sm:py-20 lg:px-12 lg:py-24 xl:px-16 xl:py-28">
            <div className="grid grid-cols-1 gap-7 sm:gap-10 lg:grid-cols-12 lg:gap-10 xl:gap-12">
              <Reveal variant="left" className="lg:col-span-5">
                <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-accent-soft sm:gap-3 sm:text-[12px]">
                  <span className="tabular-nums">04</span>
                  <span className="h-[1px] w-5 bg-accent-soft sm:w-6" aria-hidden="true" />
                  <span className="text-background/75">Group Stewardship</span>
                </p>

                <h2
                  id="stewardship-title"
                  className="mt-3 font-serif text-[27px] font-semibold leading-[1.1] tracking-[-0.02em] text-background sm:mt-5 sm:text-[clamp(32px,3.8vw,50px)]"
                >
                  Rooted in Dhaka,
                  <br />
                  <em className="serif-em text-accent-soft">
                    built for endurance.
                  </em>
                </h2>

                <Reveal variant="line" delayMs={180} className="mt-4 h-[1.5px] w-12 bg-accent-soft/80 sm:mt-6 sm:w-14" />

                <p className="mt-4 max-w-[440px] text-[13.5px] leading-[1.68] text-background/80 sm:mt-6 sm:text-[15.5px] sm:leading-[1.78]">
                  Circle Enterprise focuses on foundational sectors where
                  operational discipline, dependable execution, and lasting
                  commercial partnerships compound over the long term.
                </p>
              </Reveal>

              <div className="lg:col-span-7">
                <div className="grid grid-cols-2 border-l border-t border-white/15">
                  {operatingPrinciples.map((principle, idx) => (
                    <Reveal
                      key={principle.title}
                      delayMs={idx * 95}
                      variant="up"
                      className="flex"
                    >
                      <div className="group relative w-full border-b border-r border-white/15 bg-navy-deep/40 p-4 backdrop-blur-[2px] transition-all duration-300 hover:bg-navy-deep/70 sm:p-6 lg:p-7 xl:p-8">
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-accent-soft transition-transform duration-400 group-hover:scale-x-100"
                        />
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-accent-soft sm:text-[11.5px] sm:tracking-[0.14em]">
                            {principle.label}
                          </span>
                          <span className="text-[11px] font-medium text-background/45 tabular-nums sm:text-[12px]">
                            0{idx + 1}
                          </span>
                        </div>
                        <h3 className="mt-2.5 font-serif text-[16px] font-semibold leading-[1.25] text-background sm:mt-4 sm:text-[21px]">
                          {principle.title}
                        </h3>
                        <p className="mt-2 text-[12px] leading-[1.58] text-background/75 sm:mt-3 sm:text-[14.5px] sm:leading-[1.72]">
                          {principle.description}
                        </p>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 05 / Corporate Inquiries & Contact */}
        <section
          id="contact"
          className="border-t border-border bg-surface/40"
          aria-labelledby="contact-title"
        >
          <div className="mx-auto max-w-[1440px] px-4 py-11 sm:px-8 sm:py-20 lg:px-12 lg:py-24 xl:px-16 xl:py-28">
            <Reveal variant="up">
              <ContactSection />
            </Reveal>
          </div>
        </section>
      </main>

      {/* Executive Footer */}
      <footer className="border-t border-border bg-background">
        <div className="mx-auto max-w-[1440px] px-4 pb-6 pt-10 sm:px-8 sm:pb-10 sm:pt-16 lg:px-12 lg:pt-20 xl:px-16">
          <div className="grid grid-cols-1 gap-8 pb-8 sm:gap-12 sm:pb-14 lg:grid-cols-12 lg:pb-16">
            {/* Brand Statement */}
            <Reveal variant="up" className="lg:col-span-5">
              <div>
                <Image
                  src="/landscape-logo.png"
                  alt="Circle Enterprise"
                  width={2084}
                  height={550}
                  className="h-12 w-auto object-contain sm:h-14 xl:h-16"
                />
              </div>

              <p className="mt-3.5 max-w-[390px] text-[13px] leading-[1.65] text-muted-foreground sm:mt-5 sm:text-[14.5px] sm:leading-[1.75]">
                A diversified Bangladesh business group serving commercial,
                industrial, and institutional markets.
              </p>

              <div className="mt-4 inline-flex items-center gap-2 border border-border bg-surface px-3.5 py-2 text-[12px] font-medium text-foreground sm:mt-7 sm:gap-2.5 sm:px-4 sm:py-2.5 sm:text-[13px]">
                <MapPin className="h-3.5 w-3.5 text-accent sm:h-4 sm:w-4" />
                <span>Headquarters · Dhaka, Bangladesh</span>
              </div>
            </Reveal>

            {/* Portfolio Quick Index (Direct to Dedicated Company Pages) */}
            <Reveal variant="up" delayMs={100} className="lg:col-span-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-foreground sm:text-[12px]">
                Portfolio Companies
              </p>
              <ul className="mt-3.5 grid grid-cols-2 gap-x-4 gap-y-2 sm:mt-5 sm:gap-x-6 sm:gap-y-3">
                {companies.map((company) => (
                  <li key={company.id}>
                    <Link
                      href={`/businesses/${company.id}`}
                      className="group inline-flex items-center gap-2 text-[12px] text-muted-foreground transition-colors hover:text-foreground sm:gap-2.5 sm:text-[13.5px]"
                    >
                      <span className="text-[10px] font-semibold text-accent tabular-nums sm:text-[11px]">
                        {company.index}
                      </span>
                      <span className="truncate transition-transform duration-200 group-hover:translate-x-0.5">
                        {company.name}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* Navigation & Back to Top */}
            <Reveal
              variant="up"
              delayMs={180}
              className="flex flex-col justify-between gap-5 sm:gap-8 lg:col-span-2 lg:items-end"
            >
              <div className="lg:text-right">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-foreground sm:text-[12px]">
                  Navigation
                </p>
                <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-[12.5px] text-muted-foreground sm:mt-5 sm:flex-col sm:gap-0 sm:space-y-3 sm:text-[13.5px]">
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
                      Businesses
                    </a>
                  </li>
                  <li>
                    <a href="#heritage" className="transition-colors hover:text-foreground">
                      Heritage
                    </a>
                  </li>
                  <li>
                    <a href="#contact" className="transition-colors hover:text-foreground">
                      Contact
                    </a>
                  </li>
                </ul>
              </div>

              <a
                href="#overview"
                aria-label="Back to top"
                className="no-print group inline-flex w-fit items-center gap-2 border border-border-strong bg-surface px-3.5 py-2 text-[12px] font-semibold tracking-[0.02em] text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-primary hover:bg-primary hover:text-background sm:px-4 sm:py-2.5 sm:text-[12.5px]"
              >
                <span>Back to top</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-accent transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-soft" />
              </a>
            </Reveal>
          </div>

          <div className="flex flex-row items-center justify-between gap-3 border-t border-border pt-4 text-[11px] font-medium tracking-[0.03em] text-muted-foreground sm:pt-6 sm:text-[12px] sm:tracking-[0.04em]">
            <span>© {new Date().getFullYear()} Circle Enterprise</span>
            <span>Dhaka · Bangladesh</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
