'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'motion/react'
import { cn, isChromelessRoute } from '@/lib/utils'

type NavItem =
  | { num: string; label: string; href: string }
  | { num: string; label: string; children: { href: string; label: string }[] }

const navItems: NavItem[] = [
  { num: '01', label: 'Home', href: '/' },
  { num: '02', label: 'The Label', href: '/small-record' },
  {
    num: '03',
    label: 'Crew',
    children: [
      { href: '/casae', label: 'Casae' },
      { href: '/letche', label: 'Letche' },
      { href: '/lessovik', label: 'Lessovik' },
    ],
  },
  { num: '04', label: 'Events', href: '/events' },
]

const itemClass = 'group flex items-baseline gap-4 py-3 transition-colors'
const numClass = 'font-condensed text-[0.7rem] tracking-[0.2em] text-terracotta-light'
const labelClass =
  'font-display text-[clamp(1.8rem,min(6vw,7svh),4.5rem)] font-bold leading-none tracking-tight'

export function Header() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const [crewOpen, setCrewOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLElement>(null)
  const wasOpen = useRef(false)

  useEffect(() => {
    const main = document.getElementById('main')
    if (main) main.inert = menuOpen

    if (menuOpen) {
      wasOpen.current = true
      const onKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') setMenuOpen(false)
      }
      document.addEventListener('keydown', onKeyDown)
      const raf = requestAnimationFrame(() => {
        menuRef.current?.querySelector<HTMLElement>('a')?.focus()
      })
      return () => {
        document.removeEventListener('keydown', onKeyDown)
        cancelAnimationFrame(raf)
        if (main) main.inert = false
      }
    } else if (wasOpen.current) {
      wasOpen.current = false
      toggleRef.current?.focus()
    }

    return () => {
      if (main) main.inert = false
    }
  }, [menuOpen])

  if (isChromelessRoute(pathname)) return null

  const isCurrent = (href: string) => pathname === href || pathname === href + '/'
  const onCrewPage = navItems.some(
    (item) => 'children' in item && item.children.some((child) => isCurrent(child.href))
  )

  const toggleMenu = () => {
    // Artist pages open with the crew list unfolded, the others with it closed
    if (!menuOpen) setCrewOpen(onCrewPage)
    setMenuOpen(!menuOpen)
  }

  return (
    <>
      {/* Masthead - thin magazine bar */}
      <header className="fixed top-0 left-0 right-0 z-50">
        <div className="flex items-center justify-between px-5 py-4 md:px-8">
          {/* Logo */}
          <Link href="/" className="relative z-50 block h-8 w-8 shrink-0 md:h-10 md:w-10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/logo/logo-white-96.png"
              alt="Small Records"
              width={96}
              height={96}
              className="h-full w-full object-contain"
              style={{ filter: 'invert(1)' }}
            />
          </Link>

          {/* Center - Issue/brand mark (desktop) */}
          <div className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 md:block">
            <span aria-hidden="true" className="font-condensed text-[0.6rem] uppercase tracking-[0.4em] text-blanc/30">
              Small Records · Paris
            </span>
          </div>

          {/* Menu toggle */}
          <button
            ref={toggleRef}
            type="button"
            onClick={toggleMenu}
            className="relative z-50 font-condensed text-[0.7rem] uppercase tracking-[0.25em] text-blanc/70 transition-colors hover:text-blanc"
            aria-expanded={menuOpen}
            aria-controls="site-menu"
          >
            {menuOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </header>

      {/* Full-screen magazine overlay menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            id="site-menu"
            className="fixed inset-0 z-40 flex overflow-y-auto bg-noir/98 backdrop-blur-md"
            onClick={() => setMenuOpen(false)}
          >
            <nav ref={menuRef} aria-label="Main" className="m-auto flex flex-col items-center gap-2 py-4" onClick={(e) => e.stopPropagation()}>
              {/* Sommaire title */}
              <span className="mb-8 font-condensed text-[0.6rem] uppercase tracking-[0.4em] text-terracotta-light">
                Sommaire
              </span>

              {navItems.map((item, i) => (
                <motion.div
                  key={item.num}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.05, duration: 0.4 }}
                  className="flex flex-col items-center"
                >
                  {'children' in item ? (
                    <>
                      <button
                        type="button"
                        onClick={() => setCrewOpen(!crewOpen)}
                        aria-expanded={crewOpen}
                        aria-controls="crew-menu"
                        className={cn(
                          itemClass,
                          crewOpen || onCrewPage ? 'text-blanc' : 'text-blanc/40 hover:text-blanc'
                        )}
                      >
                        <span className={numClass}>{item.num}</span>
                        <span className={labelClass}>{item.label}</span>
                        <span
                          aria-hidden="true"
                          className={cn(
                            'self-center font-body text-[1.6rem] font-light leading-none text-terracotta-light transition-transform duration-300 md:text-[2rem]',
                            crewOpen && 'rotate-45'
                          )}
                        >
                          +
                        </span>
                      </button>
                      <div id="crew-menu">
                        <AnimatePresence initial={false}>
                          {crewOpen && (
                            <motion.ul
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3, ease: 'easeOut' }}
                              className="flex flex-col items-center overflow-hidden"
                            >
                              {item.children.map((child) => (
                                <li key={child.href}>
                                  <Link
                                    href={child.href}
                                    onClick={() => setMenuOpen(false)}
                                    aria-current={isCurrent(child.href) ? 'page' : undefined}
                                    className={cn(
                                      'block px-4 py-2.5 font-display text-[clamp(1.25rem,min(3.2vw,4svh),2.2rem)] font-bold leading-none transition-colors',
                                      isCurrent(child.href) ? 'text-blanc' : 'text-blanc/55 hover:text-blanc'
                                    )}
                                  >
                                    {child.label}
                                  </Link>
                                </li>
                              ))}
                            </motion.ul>
                          )}
                        </AnimatePresence>
                      </div>
                    </>
                  ) : (
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      aria-current={isCurrent(item.href) ? 'page' : undefined}
                      className={cn(
                        itemClass,
                        isCurrent(item.href) ? 'text-blanc' : 'text-blanc/40 hover:text-blanc'
                      )}
                    >
                      <span className={numClass}>{item.num}</span>
                      <span className={labelClass}>{item.label}</span>
                    </Link>
                  )}
                </motion.div>
              ))}

              {/* Social strip at bottom */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.4 }}
                className="mt-12 flex gap-8"
              >
                <a
                  href="https://www.instagram.com/smallmusics"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-condensed text-[0.6rem] uppercase tracking-[0.3em] text-blanc/55 transition-colors hover:text-terracotta"
                >
                  Instagram
                </a>
                <a
                  href="https://soundcloud.com/casae"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-condensed text-[0.6rem] uppercase tracking-[0.3em] text-blanc/55 transition-colors hover:text-terracotta"
                >
                  SoundCloud
                </a>
                <a
                  href="https://linktr.ee/smallrecords_music"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-condensed text-[0.6rem] uppercase tracking-[0.3em] text-blanc/55 transition-colors hover:text-terracotta"
                >
                  Linktree
                </a>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
