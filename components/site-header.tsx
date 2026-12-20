'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

const navLinks = [
  { href: '#overview', label: 'Overview' },
  { href: '#about', label: 'The Group' },
  { href: '#businesses', label: 'Our Businesses' },
  { href: '#presence', label: 'Stewardship' },
  { href: '#contact', label: 'Presence' },
]

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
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
          ? 'bg-background/90 backdrop-blur-md border-b border-border shadow-[0_8px_30px_rgba(16,36,56,0.05)]'
          : 'bg-background/70 backdrop-blur-sm border-b border-border/80'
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
            className="h-10 w-auto object-contain sm:h-11"
          />
        </a>

        <nav className="hidden items-center gap-9 lg:flex" aria-label="Main navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 text-[13.5px] font-medium tracking-[0.01em] text-muted-foreground transition-colors duration-200 hover:text-foreground after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-accent after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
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
              className="flex items-center justify-between border-b border-border/70 py-3.5 text-[13px] font-medium tracking-[0.04em] text-foreground transition-colors hover:text-accent last:border-b-0"
            >
              <span>{link.label}</span>
              <span className="font-mono text-[11px] text-accent">
                0{idx + 1}
              </span>
            </a>
          ))}
          <a
            href="#businesses"
            onClick={() => setMenuOpen(false)}
            className="mt-4 inline-flex items-center justify-center gap-2 bg-primary px-5 py-3 text-[11px] font-medium uppercase tracking-[0.14em] text-background"
          >
            Explore Our Businesses
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </nav>
      </div>
    </header>
  )
}
