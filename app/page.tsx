import Image from 'next/image'
import Link from 'next/link'
import { AnimatedSection } from '@/components/animation/AnimatedSection'
import { ParallaxImage } from '@/components/animation/ParallaxImage'
import { HorizontalRule } from '@/components/animation/HorizontalRule'
import { PageTransition } from '@/components/animation/PageTransition'
import { Marquee } from '@/components/magazine/Marquee'
import { YouTubeEmbed } from '@/components/magazine/YouTubeEmbed'
import { SectionHeader } from '@/components/magazine/SectionHeader'
import { ScrollRevealText } from '@/components/animation/ScrollRevealText'
import { ParallaxTitle } from '@/components/animation/ParallaxTitle'
import { ScrollFadeOut } from '@/components/animation/ScrollFadeOut'
import { ParallaxLayer } from '@/components/animation/ParallaxLayer'
import { FlipImage } from '@/components/magazine/FlipImage'
import { CountUp } from '@/components/animation/CountUp'
import { cn } from '@/lib/utils'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: { absolute: 'Small Records — DJ crew & label, Paris' },
  ogTitle: 'Small Records — DJ crew & label, Paris',
  description:
    'Small Records is a Paris DJ crew and independent label: DJ Casae & DJ Letche. House, techno, baile funk, afrohouse, disco. Open for club and festival booking.',
  path: '/',
  image: {
    url: '/og-image.jpg',
    width: 1200,
    height: 800,
    alt: 'DJ Casae and DJ Letche of Small Records',
  },
})

// Cover photo and title lag the page together (depth effect) so the title stays put on the photo
const COVER_LAG = 0.45
const COVER_TITLE_CLEARANCE = { id: 'cover-title', lag: COVER_LAG }

export default function HomePage() {
  return (
    <PageTransition>
      <main id="main-content" tabIndex={-1} className="min-h-screen bg-noir text-blanc outline-none">
        {/* ═══════ COVER ═══════ */}
        <section className="relative min-h-[100svh] overflow-hidden">
          <ParallaxLayer lag={COVER_LAG} className="absolute inset-0">
            <Image
              src="/images/duo/img_5717.jpg"
              alt="Casae & Letche"
              fill
              className="object-cover"
              priority
              sizes="100vw"
            />
          </ParallaxLayer>

          {/* Issue info - top (fades out before it slides under the fixed header) */}
          <ScrollFadeOut distance={30} className="absolute top-20 left-5 right-5 z-10 md:left-8 md:right-8">
            <AnimatedSection delay={0.3} direction="none" blur>
              <div className="flex items-start justify-between">
                <p className="font-condensed text-[0.55rem] uppercase tracking-[0.5em] text-blanc/55">
                  Issue N&deg;01
                </p>
                <p className="font-condensed text-[0.55rem] uppercase tracking-[0.5em] text-blanc/55">
                  Paris · 2025
                </p>
              </div>
            </AnimatedSection>
          </ScrollFadeOut>

          {/* Title - centered, parallax, independent of flow */}
          <div className="absolute inset-0 z-10 flex items-center px-5 md:px-8">
            <ParallaxTitle id={COVER_TITLE_CLEARANCE.id} lag={COVER_LAG}>
              <h1 className="pointer-events-none select-none font-display text-[clamp(4rem,min(18vw,28svh),16rem)] font-bold leading-[0.85] tracking-[-0.02em]" style={{ textShadow: '0 0 40px rgba(0,0,0,0.5), 0 0 80px rgba(0,0,0,0.3)' }}>
                <span className="block">Small</span>
                <span className="block">
                  Records<span className="text-terracotta">.</span>
                </span>
              </h1>
            </ParallaxTitle>
          </div>

          {/* Tagline - bottom (fades out early: the lagging title drifts toward it) */}
          <ScrollFadeOut clearOf={COVER_TITLE_CLEARANCE} className="absolute bottom-8 left-5 right-5 z-10 md:left-8 md:right-8">
            <AnimatedSection delay={0.4} blur>
              <p className="font-display text-[clamp(1.1rem,2.5vw,1.6rem)] font-bold leading-[1.4] text-blanc/70">
                We are diggers. We search.
                <br className="hidden md:block" />
                {' '}We listen. We feel.
              </p>
              <p className="mt-4 font-condensed text-[0.6rem] uppercase tracking-[0.3em] text-blanc/55">
                Casae & Letche · Paris
              </p>
            </AnimatedSection>
            <span aria-hidden="true" className="mt-4 block font-condensed text-[0.55rem] tracking-[0.3em] text-blanc/55">
              001
            </span>
          </ScrollFadeOut>
        </section>

        {/* ═══════ MARQUEE ═══════ */}
        <Marquee
          items={['House', 'Techno', 'Baile Funk', 'Afrohouse', 'Disco', 'Ambient', 'Grooves', 'Breaks']}
          speed={25}
        />

        {/* ═══════ MANIFESTO - Text overlaid on photo ═══════ */}
        <section className="relative min-h-[80svh] overflow-hidden">
          <div className="relative z-10 flex min-h-[80svh] flex-col justify-center px-5 py-20 md:px-8">
            <div className="mx-auto max-w-5xl">
              <AnimatedSection blur>
                <span className="font-condensed text-[0.55rem] uppercase tracking-[0.5em] text-terracotta-light">
                  The Manifesto
                </span>
              </AnimatedSection>
              <AnimatedSection delay={0.1}>
                <h2 className="mt-6 font-display text-[clamp(2.2rem,6vw,5rem)] font-bold leading-[1.05]">
                  Music is not a product.
                  <br />
                  <ScrollRevealText>
                    It&apos;s a link between people.
                  </ScrollRevealText>
                </h2>
              </AnimatedSection>
              <HorizontalRule color="bg-terracotta" className="mt-10 !w-16" delay={0.3} />
              <AnimatedSection delay={0.3}>
                <p className="drop-cap mt-10 font-body text-[1.1rem] leading-[2] text-blanc/60 md:w-2/3">
                  Small Records was born from friendship and passion. Not from
                  strategy. It started with conversations. Long nights. Vinyl
                  records. Shared discoveries. We don&apos;t belong to one sound.
                  House, disco, techno, ambient, grooves, breaks. If it moves us,
                  it lives with us.
                </p>
              </AnimatedSection>
            </div>
          </div>
          <span aria-hidden="true" className="absolute bottom-6 right-5 z-10 font-condensed text-[0.55rem] tracking-[0.3em] text-blanc/55 md:right-8">
            002
          </span>
        </section>

        {/* ═══════ FLIP IMAGE ═══════ */}
        <section className="px-5 md:px-8">
          <FlipImage
            images={['/images/duo/img_5564.jpg', '/images/duo/img_5568.jpg']}
            alt="Small Records"
            interval={500}
            className="aspect-[16/9] w-full"
          />
        </section>

        {/* ═══════ ARTIST SPREAD - Asymmetric ═══════ */}
        <HorizontalRule color="bg-blanc/10" />

        <section className="px-5 py-16 md:px-8 md:py-24">
          <AnimatedSection blur>
            <SectionHeader
              kicker="The Artists"
              title="Meet the crew"
              folio="003"
              className="mb-10 flex items-end justify-between md:mb-16"
              titleClassName="mt-2 font-display text-section font-bold"
            />
          </AnimatedSection>

          {/* Asymmetric grid - Casae big left, Letche tall right */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-5">
            <div className="md:col-span-7">
              <Link href="/casae" className="group relative block overflow-hidden">
                <div className="relative aspect-[4/5] w-full md:aspect-[3/4]">
                  <Image
                    src="/images/casae/img_5547.jpg"
                    alt="DJ Casae"
                    fill
                    className="object-cover object-top transition-transform duration-1000 group-hover:scale-[1.03]"
                    sizes="(min-width: 768px) 58vw, 100vw"
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-5 md:p-10">
                    <span className="font-condensed text-[0.55rem] uppercase tracking-[0.4em] text-terracotta-light">
                      03 · Artist
                    </span>
                    <h3 className="mt-2 font-display text-[clamp(3rem,8vw,5rem)] font-bold leading-[0.85]">
                      Casae
                    </h3>
                    <p className="mt-3 font-body text-[0.95rem] text-blanc/50">
                      House · Disco · Grooves · Afrohouse
                    </p>
                  </div>
                </div>
              </Link>
            </div>

            <div className="md:col-span-5">
              <Link href="/letche" className="group relative block overflow-hidden">
                <div className="relative aspect-[4/5] w-full md:aspect-[2/3]">
                  <Image
                    src="/images/letech/img_5611.jpg"
                    alt="DJ Letche"
                    fill
                    className="object-cover object-top transition-transform duration-1000 group-hover:scale-[1.03]"
                    sizes="(min-width: 768px) 42vw, 100vw"
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-5 md:p-8">
                    <span className="font-condensed text-[0.55rem] uppercase tracking-[0.4em] text-terracotta-light">
                      04 · Artist
                    </span>
                    <h3 className="mt-2 font-display text-[clamp(3rem,8vw,5rem)] font-bold leading-[0.85]">
                      Letche
                    </h3>
                    <p className="mt-3 font-body text-[0.95rem] text-blanc/50">
                      Techno · Breaks · Ambient · Baile Funk
                    </p>
                  </div>
                </div>
              </Link>
            </div>

            {/* Lessovik - full-width closer */}
            <div className="md:col-span-12">
              <Link href="/lessovik" className="group relative block overflow-hidden">
                <div className="relative aspect-[4/5] w-full md:aspect-[21/9]">
                  <Image
                    src="/images/lessovik/cover.jpg"
                    alt="Lessovik at the decks at Panic Room"
                    fill
                    className="object-cover object-[51%_center] transition-transform duration-1000 group-hover:scale-[1.03] md:object-[center_45%]"
                    sizes="100vw"
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-5 md:p-10">
                    <span className="font-condensed text-[0.55rem] uppercase tracking-[0.4em] text-terracotta-light">
                      05 · Artist
                    </span>
                    <h3 className="mt-2 font-display text-[clamp(3rem,8vw,5rem)] font-bold leading-[0.85]">
                      Lessovik
                    </h3>
                    <p className="mt-3 font-body text-[0.95rem] text-blanc/70">
                      House · Trance · Vinyl
                    </p>
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* ═══════ LATEST LIVE - Heures Troubles ═══════ */}
        <HorizontalRule color="bg-blanc/10" />
        <section className="px-5 py-20 md:px-8 md:py-28">
          <div className="mx-auto max-w-6xl">
            <AnimatedSection blur>
              <SectionHeader
                kicker="Latest · Live"
                title="Small Records × Heures Troubles"
                meta="Punk Paradise · Paris 11 · November 27, 2026"
                className="mb-10 flex items-end justify-between md:mb-12"
              />
            </AnimatedSection>
            {/* photo: NOT wrapped in AnimatedSection */}
            <div className="relative -mx-5 aspect-square overflow-hidden md:mx-0 md:aspect-[3/2]">
              <Image
                src="/images/heures-troubles/decks-duo.jpg"
                alt="Casæ throwing horns next to a DJ at the decks, Punk Paradise"
                fill
                className="object-cover object-[70%_center] md:object-center"
                sizes="(min-width: 1200px) 1152px, 100vw"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-noir/90 to-transparent p-5 md:p-6">
                <span className="font-condensed text-[0.55rem] uppercase tracking-[0.3em] text-terracotta-light">
                  Behind the decks · all night long
                </span>
              </div>
            </div>
            {/* numbers band — same style as /events, 3 cells */}
            <div className="mt-12 grid grid-cols-3 gap-px border-y border-blanc/10 bg-blanc/10">
              {[
                { value: '7h', label: 'Of music' },
                { value: '2', label: 'Crews' },
                { value: '4', label: 'Genres' },
              ].map((stat, i) => (
                <div key={stat.label} className="bg-noir px-4 py-5 md:px-6 md:py-8">
                  <CountUp
                    value={stat.value}
                    delay={i * 0.12}
                    className={cn(
                      'block font-display font-bold leading-none text-[clamp(2.4rem,11vw,4.5rem)] md:text-[clamp(2.8rem,5vw,4.5rem)]',
                      i === 0 ? 'text-terracotta' : 'text-blanc/90',
                    )}
                  />
                  <span className="mt-3 block font-condensed text-[0.65rem] uppercase tracking-[0.3em] text-blanc/55">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
            <Link
              href="/events/"
              className="group mt-10 inline-flex items-center gap-2 font-condensed text-[0.6rem] uppercase tracking-[0.3em] text-blanc/55 transition-colors hover:text-terracotta"
            >
              See the full recap
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </section>

        {/* ═══════ FULL BLEED PHOTO + PULL QUOTE ═══════ */}
        <section className="relative h-[60svh] w-full md:h-[80vh]">
          <ParallaxImage
            src="/images/duo/img_5564.jpg"
            alt="Small Records on the stairs"
            className="absolute inset-0"
            speed={0.2}
          />
          <div className="absolute inset-0 z-10 flex items-center justify-center px-5 text-center">
            <AnimatedSection scale blur>
              <p className="font-display text-[clamp(1.6rem,4vw,3.5rem)] font-bold leading-[1.2] drop-shadow-lg">
                &ldquo;We don&apos;t chase trends.
                <br />
                We document energy.&rdquo;
              </p>
            </AnimatedSection>
          </div>
        </section>

        {/* ═══════ MARQUEE 2 ═══════ */}
        <Marquee
          items={['Freedom', 'Passion', 'Eclecticism', 'Open-mindedness', 'Authenticity', 'Community']}
          speed={30}
        />

        {/* ═══════ VIDEO FEATURE ═══════ */}
        <section className="px-5 py-16 md:px-8 md:py-24">
          <AnimatedSection scale>
            <div className="mx-auto max-w-5xl">
              <SectionHeader
                kicker="Featured Mix"
                title="House Mix · Pool Party"
                meta="Summer DJ Set · South of France"
                folio="004"
                className="mb-8 flex items-end justify-between"
                titleClassName="mt-2 font-display text-[clamp(1.5rem,3vw,2.5rem)] font-bold"
              />
              <YouTubeEmbed videoId="X9rpsIVIVgk" />
            </div>
          </AnimatedSection>
        </section>

        {/* ═══════ DNA - Over photo background ═══════ */}
        <section className="relative overflow-hidden py-20 md:py-28">
          <div className="absolute inset-0">
            <Image
              src="/images/duo/img_5551.jpg"
              alt=""
              fill
              className="object-cover opacity-20"
              sizes="100vw"
            />
          </div>
          <div className="relative z-10 px-5 md:px-8">
            <div className="mx-auto max-w-5xl">
              <AnimatedSection blur>
                <span className="font-condensed text-[0.55rem] uppercase tracking-[0.5em] text-terracotta-light">
                  Our DNA
                </span>
              </AnimatedSection>
              <div className="mt-12 grid gap-x-12 gap-y-12 md:grid-cols-2">
                {[
                  {
                    title: 'Eclecticism',
                    text: "We don't belong to one sound. House, disco, techno, ambient, grooves, breaks. If it moves us, it lives with us.",
                  },
                  {
                    title: 'Freedom',
                    text: 'No creative constraints. No industry pressure. No algorithmic identity. Only artistic instinct.',
                  },
                  {
                    title: 'Passion',
                    text: 'We release what we love. We play what we believe in. We build slowly, honestly.',
                  },
                  {
                    title: 'Open-mindedness',
                    text: 'We listen before we judge. We explore before we define. We collaborate before we compete.',
                  },
                ].map((item, i) => (
                  <AnimatedSection
                    key={item.title}
                    direction={i % 2 === 0 ? 'left' : 'right'}
                    delay={i * 0.1}
                  >
                    <span className="font-condensed text-[0.5rem] uppercase tracking-[0.3em] text-terracotta-light">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <h3 className="mt-2 font-display text-[1.4rem] font-bold">
                      {item.title}
                    </h3>
                    <p className="mt-3 font-body text-[1rem] leading-[1.9] text-blanc/50">
                      {item.text}
                    </p>
                  </AnimatedSection>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ═══════ CLOSING VISION ═══════ */}
        <HorizontalRule color="bg-blanc/10" />
        <section className="px-5 py-24 md:px-8 md:py-32">
          <div className="mx-auto max-w-4xl text-center">
            <AnimatedSection scale blur duration={1}>
              <h2 className="font-display text-[clamp(2rem,5vw,4.5rem)] font-bold leading-[1.1]">
                Community over clout.
                <br />
                <ScrollRevealText>Depth over hype.</ScrollRevealText>
                <br />
                <ScrollRevealText>Authenticity over noise.</ScrollRevealText>
              </h2>
            </AnimatedSection>
            <HorizontalRule className="mx-auto mt-10 !w-16" color="bg-terracotta" delay={0.2} />
            <AnimatedSection delay={0.3} blur>
              <p className="mt-10 font-display text-[clamp(1.2rem,2.5vw,1.8rem)] font-bold text-blanc/40">
                Small in name. Limitless in spirit.
              </p>
            </AnimatedSection>
          </div>
        </section>

      </main>
    </PageTransition>
  )
}
