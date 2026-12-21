'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { ArrowUpRight, MapPin, Menu, X } from 'lucide-react'
import { ScrollProgress } from '@/components/scroll-progress'

const navLinks = [
  { href: '#overview', id: 'overview', label: 'Overview' },
  { href: '#about', id: 'about', label: 'The Group' },
  { href: '#businesses', id: 'businesses', label: 'Businesses' },
  { href: '#heritage', id: 'heritage', label: 'Heritage' },
  { href: '#contact', id: 'contact', label: 'Contact' },
]

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [activeId, setActiveId] = useState<string>('overview')

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter((el): el is HTMLElement => Boolean(el))

    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const originalBodyOverflow = document.body.style.overflow
    const originalHtmlOverflow = document.documentElement.style.overflow
    document.body.style.overflow = 'hidden'
    document.documentElement.style.overflow = 'hidden'

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = originalBodyOverflow
      document.documentElement.style.overflow = originalHtmlOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [menuOpen])

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-background/92 backdrop-blur-md border-b border-border shadow-[0_8px_30px_rgba(16,36,56,0.06)]'
            : 'bg-background/75 backdrop-blur-sm border-b border-border/80'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:h-[76px] sm:px-8 lg:px-12 xl:h-[84px] xl:px-16">
          <a
            href="#overview"
            className="group inline-flex items-center transition-opacity duration-200 hover:opacity-90"
            aria-label="Circle Enterprise home"
          >
            <Image
              src="/landscape-logo.png"
              alt="Circle Enterprise"
              width={2084}
              height={550}
              priority
              className="h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.015] sm:h-12 lg:h-[52px] xl:h-14"
            />
          </a>

          <nav className="hidden items-center gap-6 lg:flex xl:gap-9" aria-label="Main navigation">
            {navLinks.map((link) => {
              const isActive = activeId === link.id
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`relative py-1 text-[13px] font-medium tracking-[0.01em] transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:bg-accent after:transition-all after:duration-300 xl:text-[13.5px] ${
                    isActive
                      ? 'text-foreground after:w-full'
                      : 'text-muted-foreground hover:text-foreground after:w-0 hover:after:w-full'
                  }`}
                >
                  {link.label}
                </a>
              )
            })}
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            <a
              href="#businesses"
              className="group inline-flex items-center gap-2 border border-primary bg-primary px-4 py-2 text-[12px] font-semibold tracking-[0.03em] text-background transition-all duration-300 hover:border-accent hover:bg-accent xl:px-5 xl:py-2.5 xl:text-[12.5px]"
            >
              <span>Explore Portfolio</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="inline-flex h-9 w-9 items-center justify-center border border-border bg-surface text-foreground transition-colors hover:border-accent sm:h-10 sm:w-10 lg:hidden cursor-pointer"
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
          >
            <Menu className="h-4 w-4" />
          </button>
        </div>

        {/* Live Reading Progress Hairline */}
        <ScrollProgress />
      </header>

      {/* Right-Side Slide-Over Navigation Drawer (Portaled to document.body) */}
      {mounted &&
        createPortal(
          <div
            className={`fixed inset-0 z-[90] overflow-hidden overscroll-none lg:hidden transition-opacity duration-300 ${
              menuOpen
                ? 'pointer-events-auto opacity-100'
                : 'pointer-events-none opacity-0'
            }`}
            aria-hidden={!menuOpen}
          >
            {/* Dark Navy Backdrop */}
            <div
              onClick={() => setMenuOpen(false)}
              className="absolute inset-0 bg-navy-deep/60 backdrop-blur-sm touch-none"
            />

            {/* Slide-Over Side Panel */}
            <aside
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              className={`absolute inset-y-0 right-0 flex h-dvh w-[82%] max-w-[320px] flex-col justify-between overflow-hidden border-l border-border-strong bg-surface shadow-[-20px_0_60px_rgba(11,25,40,0.28)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                menuOpen ? 'translate-x-0' : 'translate-x-full'
              }`}
            >
              <div>
                {/* Drawer Header */}
                <div className="flex h-16 items-center justify-between border-b border-border bg-background/80 px-5 sm:h-[76px]">
                  <Image
                    src="/landscape-logo.png"
                    alt="Circle Enterprise"
                    width={2084}
                    height={550}
                    className="h-10 w-auto object-contain"
                  />
                  <button
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    className="inline-flex h-8 w-8 items-center justify-center border border-border bg-surface text-foreground transition-colors hover:border-accent cursor-pointer"
                    aria-label="Close navigation menu"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {/* Drawer Links */}
                <nav className="flex flex-col px-5 py-4" aria-label="Side navigation">
                  {navLinks.map((link, idx) => {
                    const isActive = activeId === link.id
                    return (
                      <a
                        key={link.href}
                        href={link.href}
                        onClick={() => setMenuOpen(false)}
                        className={`flex items-center justify-between border-b border-border/70 py-3.5 text-[14px] font-medium tracking-[0.01em] transition-colors hover:text-accent last:border-b-0 ${
                          isActive ? 'text-accent' : 'text-foreground'
                        }`}
                      >
                        <span>{link.label}</span>
                        <span className="text-[11px] font-semibold text-accent tabular-nums">
                          0{idx + 1}
                        </span>
                      </a>
                    )
                  })}
                </nav>
              </div>

              {/* Drawer Footer */}
              <div className="border-t border-border bg-background/60 p-5">
                <a
                  href="#businesses"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex w-full items-center justify-center gap-2 bg-primary px-4 py-3 text-[12.5px] font-semibold tracking-[0.02em] text-background transition-colors hover:bg-accent"
                >
                  <span>Explore Our Businesses</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <p className="mt-3.5 flex items-center justify-center gap-1.5 text-[11px] font-medium text-muted-foreground">
                  <MapPin className="h-3 w-3 text-accent" />
                  Dhaka, Bangladesh
                </p>
              </div>
            </aside>
          </div>,
          document.body,
        )}
    </>
  )
}
