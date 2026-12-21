import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="paper-grain flex min-h-screen flex-col items-center justify-center bg-background px-6 py-16 text-foreground">
      <div className="w-full max-w-lg border border-border-strong bg-surface p-8 text-center shadow-[0_24px_70px_rgba(16,36,56,0.08)] sm:p-12">
        <div className="mx-auto flex justify-center">
          <Image
            src="/landscape-logo.png"
            alt="Circle Enterprise"
            width={2084}
            height={550}
            className="h-9 w-auto object-contain sm:h-10"
          />
        </div>

        <p className="mt-8 text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
          Error 404 · Page Not Found
        </p>

        <h1 className="mt-3 font-serif text-[34px] font-semibold leading-[1.1] tracking-[-0.02em] text-foreground sm:text-[42px]">
          This page could not be{' '}
          <em className="serif-em text-accent">located.</em>
        </h1>

        <p className="mt-4 text-[14px] leading-[1.7] text-muted-foreground">
          The page you are looking for may have moved or no longer exists.
          Return to the Circle Enterprise overview or explore our portfolio
          companies.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 bg-primary px-5 py-3 text-[12.5px] font-semibold tracking-[0.02em] text-background transition-colors hover:bg-accent"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/#businesses"
            className="inline-flex items-center justify-center gap-2 border border-border-strong bg-background px-5 py-3 text-[12.5px] font-semibold tracking-[0.02em] text-foreground transition-colors hover:border-primary"
          >
            <span>Explore Businesses</span>
            <ArrowUpRight className="h-4 w-4 text-accent" />
          </Link>
        </div>
      </div>
    </div>
  )
}
