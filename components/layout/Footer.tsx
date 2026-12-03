'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { HorizontalRule } from '@/components/animation/HorizontalRule'
import { isChromelessRoute } from '@/lib/utils'

export function Footer() {
  const pathname = usePathname()
  if (isChromelessRoute(pathname)) return null

  return (
    <>
      <HorizontalRule color="bg-blanc/10" />
      <footer className="px-5 py-12 md:px-8">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-8">
          <div className="w-36">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/logo/logo-wordmark-white.png"
              alt="Small Records"
              className="h-auto w-full object-contain"
              loading="lazy"
              decoding="async"
            />
          </div>
          <nav
            aria-label="Footer"
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3"
          >
            <Link
              href="/"
              className="font-condensed text-[0.6rem] uppercase tracking-[0.3em] text-blanc/50 transition-colors hover:text-terracotta"
            >
              Home
            </Link>
            <Link
              href="/small-record/"
              className="font-condensed text-[0.6rem] uppercase tracking-[0.3em] text-blanc/50 transition-colors hover:text-terracotta"
            >
              The Label
            </Link>
            <Link
              href="/casae/"
              className="font-condensed text-[0.6rem] uppercase tracking-[0.3em] text-blanc/50 transition-colors hover:text-terracotta"
            >
              Casae
            </Link>
            <Link
              href="/letche/"
              className="font-condensed text-[0.6rem] uppercase tracking-[0.3em] text-blanc/50 transition-colors hover:text-terracotta"
            >
              Letche
            </Link>
            <Link
              href="/lessovik/"
              className="font-condensed text-[0.6rem] uppercase tracking-[0.3em] text-blanc/50 transition-colors hover:text-terracotta"
            >
              Lessovik
            </Link>
            <Link
              href="/events/"
              className="font-condensed text-[0.6rem] uppercase tracking-[0.3em] text-blanc/50 transition-colors hover:text-terracotta"
            >
              Events
            </Link>
          </nav>
          <p className="font-condensed text-[0.6rem] uppercase tracking-[0.4em] text-blanc/55">
            Small Records · Paris · 2025
          </p>
          <div className="flex gap-8">
            <a
              href="https://www.instagram.com/smallmusics"
              target="_blank"
              rel="noopener noreferrer"
              className="font-condensed text-[0.6rem] uppercase tracking-[0.3em] text-blanc/50 transition-colors hover:text-terracotta"
            >
              Instagram
            </a>
            <a
              href="https://soundcloud.com/casae"
              target="_blank"
              rel="noopener noreferrer"
              className="font-condensed text-[0.6rem] uppercase tracking-[0.3em] text-blanc/50 transition-colors hover:text-terracotta"
            >
              SoundCloud
            </a>
            <a
              href="https://linktr.ee/smallrecords_music"
              target="_blank"
              rel="noopener noreferrer"
              className="font-condensed text-[0.6rem] uppercase tracking-[0.3em] text-blanc/50 transition-colors hover:text-terracotta"
            >
              Linktree
            </a>
          </div>
        </div>
      </footer>
    </>
  )
}
