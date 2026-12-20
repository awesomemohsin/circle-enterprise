'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { ScrollProgress } from '@/components/scroll-progress'

const navLinks = [
  { href: '#overview', id: 'overview', label: 'Overview' },
  { href: '#about', id: 'about', label: 'The Group' },
  { href: '#businesses', id: 'businesses', label: 'Our Businesses' },
  { href: '#presence', id: 'presence', label: 'Stewardship' },
  { href: '#contact', id: 'contact', label: 'Presence' },
]

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeId, setActiveId] = useState<string>('overview')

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
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-background/92 backdrop-blur-md border-b border-border shadow-[0_8px_30px_rgba(16,36,56,0.06)]'
          : 'bg-background/75 backdrop-blur-sm border-b border-border/80'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-6 sm:px-10 lg:px-16">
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
            className="h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.015] sm:h-11"
          />
        </a>

        <nav className="hidden items-center gap-9 lg:flex" aria-label="Main navigation">
          {navLinks.map((link) => {
            const isActive = activeId === link.id
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative py-1 text-[13.5px] font-medium tracking-[0.01em] transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:bg-accent after:transition-all after:duration-300 ${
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
            className="group inline-flex items-center gap-2 border border-primary bg-primary px-5 py-2.5 text-[12.5px] font-semibold tracking-[0.03em] text-background transition-all duration-300 hover:border-accent hover:bg-accent"
          >
            <span>Explore Portfolio</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center border border-border bg-surface text-foreground transition-colors hover:border-accent lg:hidden"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Live Reading Progress Hairline */}
      <ScrollProgress />

      {/* Mobile Drawer */}
      <div
        className={`overflow-hidden border-t border-border bg-surface transition-all duration-300 lg:hidden ${
          menuOpen ? 'max-h-[420px] opacity-100' : 'max-h-0 opacity-0 border-t-0'
        }`}
      >
        <nav
          className="flex flex-col px-6 py-4 sm:px-10"
          aria-label="Mobile navigation"
        >
          {navLinks.map((link, idx) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`flex items-center justify-between border-b border-border/70 py-3.5 text-[13.5px] font-medium tracking-[0.02em] transition-colors hover:text-accent last:border-b-0 ${
                activeId === link.id ? 'text-accent' : 'text-foreground'
              }`}
            >
              <span>{link.label}</span>
              <span className="text-[11px] font-semibold text-accent tabular-nums">
                0{idx + 1}
              </span>
            </a>
          ))}
          <a
            href="#businesses"
            onClick={() => setMenuOpen(false)}
            className="mt-4 inline-flex items-center justify-center gap-2 bg-primary px-5 py-3 text-[12.5px] font-semibold tracking-[0.03em] text-background"
          >
            Explore Our Businesses
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </nav>
      </div>
    </header>
  )
}
