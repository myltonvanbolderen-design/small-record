import Image from 'next/image'
import { AnimatedSection } from '@/components/animation/AnimatedSection'
import { ParallaxImage } from '@/components/animation/ParallaxImage'
import { HorizontalRule } from '@/components/animation/HorizontalRule'
import { PageTransition } from '@/components/animation/PageTransition'
import { Marquee } from '@/components/magazine/Marquee'
import { MediaTile } from '@/components/magazine/MediaTile'
import { SoundCloudEmbed } from '@/components/magazine/SoundCloudEmbed'
import { SectionHeader } from '@/components/magazine/SectionHeader'
import { ArtistPresence } from '@/components/magazine/ArtistPresence'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Lessovik',
  ogTitle: 'Lessovik | Small Records',
  description:
    'Lessovik, DJ with Small Records in Paris. A passion for mixing on vinyl and progressive drops, between house and trance. Mixes, photos, live dates and booking.',
  path: '/lessovik/',
  image: {
    url: '/og/og-lessovik.jpg',
    width: 1200,
    height: 630,
    alt: 'Lessovik at the decks at Panic Room',
  },
})

export default function LessovikPage() {
  return (
    <PageTransition>
      <main id="main-content" tabIndex={-1} className="min-h-screen bg-noir text-blanc outline-none">
        {/* ═══════ COVER - title at the bottom, on the dark booth ═══════ */}
        <section className="relative min-h-[100svh] overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="/images/lessovik/cover.jpg"
              alt="Lessovik at the decks under the Panic Room light ceiling"
              fill
              className="object-cover object-[51%_center]"
              priority
              sizes="100vw"
            />
          </div>

          <div className="relative z-10 flex min-h-[100svh] flex-col justify-between px-5 pb-10 pt-20 md:px-8">
            <AnimatedSection delay={0.2} direction="none" blur>
              <p className="font-condensed text-[0.55rem] uppercase tracking-[0.5em] text-blanc/70">
                Artist Profile · 03
              </p>
            </AnimatedSection>

            <div>
              <AnimatedSection duration={1} scale>
                <h1 className="font-display text-[clamp(4.2rem,20vw,16rem)] font-bold leading-[0.8] tracking-tight">
                  Lessovik
                </h1>
              </AnimatedSection>
              <AnimatedSection delay={0.3} blur>
                <div className="mt-8 flex flex-wrap gap-3 md:mt-12">
                  {['House', 'Trance', 'Vinyl', 'Progressive'].map((tag) => (
                    <span
                      key={tag}
                      className="border border-blanc/20 px-4 py-2 font-condensed text-[0.65rem] uppercase tracking-[0.2em] text-blanc/60"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </AnimatedSection>
            </div>
          </div>
        </section>

        <Marquee items={['House', 'Trance', 'Vinyl', 'Progressive Drops', 'Long Blends', 'Paris']} speed={20} />

        {/* ═══════ BIO ═══════ */}
        <section className="px-5 py-20 md:px-8 md:py-28">
          <div className="mx-auto max-w-5xl">
            <AnimatedSection>
              <span className="font-condensed text-[0.55rem] uppercase tracking-[0.5em] text-terracotta-light">
                Bio
              </span>
              <HorizontalRule color="bg-blanc/20" className="mt-4 !w-10" />
            </AnimatedSection>
            <AnimatedSection delay={0.1}>
              <div className="mt-10 grid gap-8 md:grid-cols-2 md:gap-12">
                <p className="drop-cap font-body text-[1.1rem] leading-[2] text-blanc/65">
                  Lessovik has a passion for mixing on vinyl: choosing the
                  record, setting the needle, riding the pitch by hand until two
                  tracks move as one.
                </p>
                <p className="font-body text-[1.1rem] leading-[2] text-blanc/65">
                  The sound lives between house and trance. Long blends, layers
                  that build one by one, and progressive drops that take their
                  time before they land.
                </p>
              </div>
              <p className="mt-12 max-w-3xl font-display text-[clamp(1.3rem,2.6vw,1.9rem)] font-bold leading-[1.35] text-blanc/90">
                Lessovik joined the Small Records adventure and shares our vision
                of music: eclectic, always.
              </p>
            </AnimatedSection>
          </div>
        </section>

        {/* ═══════ PHOTOS - loop left, two stacked frames right ═══════ */}
        <section className="px-5 py-4 md:px-8">
          <div className="grid gap-3 md:grid-cols-12">
            <MediaTile
              className="relative aspect-[4/5] w-full overflow-hidden bg-placeholder md:col-span-5"
              video={{ src: '/videos/lessovik-red.mp4', poster: '/images/lessovik/poster-lessovik-red.jpg' }}
              caption="Opening set · Panic Room"
            />
            <div className="grid gap-3 md:col-span-7 md:grid-rows-2">
              <MediaTile
                className="relative aspect-[3/2] w-full overflow-hidden md:aspect-auto md:h-full"
                image={{
                  src: '/images/lessovik/booth.jpg',
                  alt: 'Lessovik alone in the red booth at Panic Room',
                  sizes: '(min-width: 768px) 58vw, 100vw',
                  className: 'object-cover object-[center_40%]',
                }}
              />
              <MediaTile
                className="relative aspect-[3/2] w-full overflow-hidden md:aspect-auto md:h-full"
                image={{
                  src: '/images/panic-room/casae-prime.jpg',
                  alt: 'Lessovik and Casæ, arms up behind the decks',
                  sizes: '(min-width: 768px) 58vw, 100vw',
                  className: 'object-cover object-[center_30%]',
                }}
              />
            </div>
          </div>
        </section>

        {/* ═══════ PRESENCE ═══════ */}
        <HorizontalRule color="bg-blanc/10" className="mt-16" />
        <ArtistPresence artist="lessovik" name="Lessovik" />

        {/* ═══════ PULL LINE over photo ═══════ */}
        <section className="relative h-[50svh] overflow-hidden md:h-[60vh]">
          <ParallaxImage
            src="/images/lessovik/mixer.jpg"
            alt="A hand on the mixer next to a turntable, Panic Room"
            className="absolute inset-0"
            speed={0.15}
          />
          <div className="absolute inset-0 z-10 flex items-end justify-center px-5 pb-14 text-center md:items-center md:justify-end md:pb-0 md:pr-[10%]">
            <AnimatedSection blur scale>
              <p className="font-display text-[clamp(1.4rem,3.5vw,2.5rem)] font-bold leading-[1.3] drop-shadow-lg">
                The first record
                <br />
                sets the room.
              </p>
            </AnimatedSection>
          </div>
        </section>

        {/* ═══════ SOUNDCLOUD ═══════ */}
        <section className="px-5 py-20 md:px-8">
          <AnimatedSection>
            <div className="mx-auto max-w-4xl">
              <SectionHeader
                kicker="Listen"
                title="Selected Mixes"
                folio="007"
                className="mb-8 flex items-end justify-between"
                titleClassName="mt-2 font-display text-section font-bold"
              />
              <SoundCloudEmbed url="https://soundcloud.com/lucas-blonde-189259613" height={360} title="Lessovik on SoundCloud" />
            </div>
          </AnimatedSection>
        </section>

        {/* ═══════ BOOKING ═══════ */}
        <HorizontalRule color="bg-blanc/10" />
        <AnimatedSection>
          <section className="px-5 py-16 md:px-8">
            <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 text-center">
              <span className="font-condensed text-[0.55rem] uppercase tracking-[0.5em] text-terracotta-light">
                Booking & Contact
              </span>
              <a
                href="mailto:contact@small-records.com?subject=Booking%20Lessovik"
                className="font-display text-[clamp(1.2rem,3vw,2rem)] font-bold transition-colors hover:text-terracotta"
              >
                contact@small-records.com
              </a>
              <div className="flex gap-8">
                <a
                  href="https://www.instagram.com/smallmusics"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-condensed text-[0.65rem] uppercase tracking-[0.3em] text-blanc/55 transition-colors hover:text-terracotta"
                >
                  Instagram
                </a>
                <a
                  href="https://soundcloud.com/lucas-blonde-189259613"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-condensed text-[0.65rem] uppercase tracking-[0.3em] text-blanc/55 transition-colors hover:text-terracotta"
                >
                  SoundCloud
                </a>
              </div>
            </div>
          </section>
        </AnimatedSection>
      </main>
    </PageTransition>
  )
}
