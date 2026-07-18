'use client';

import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';
import { SITE, TRUST_INDICATORS } from '@/constants/site';
import { LuxuryButton } from '@/components/shared/LuxuryButton';
import { LinesReveal, RevealBlock } from '@/components/animations/TextReveal';
import { staggerContainer, fadeUp, viewportOnce } from '@/lib/animations';

// 3D scene is client-only and heavy — lazy load it
const HeroScene = dynamic(
  () => import('@/components/3d/HeroScene').then((m) => m.HeroScene),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="h-px w-24 overflow-hidden bg-white/10">
            <div className="h-full w-1/3 animate-[shimmer_2s_ease-in-out_infinite] bg-gold" />
          </div>
          <span className="text-[0.6rem] uppercase tracking-luxury text-white/40">
            Preparing the showroom
          </span>
        </div>
      </div>
    ),
  },
);

/**
 * Hero — the cinematic opening of the homepage.
 * Left: headline, subheading, CTAs, trust indicators.
 * Right: rotating 3D furniture with studio lighting.
 * Background: dark luxury environment, gradient lighting, dust particles.
 */
export function Hero() {
  return (
    <section className="relative min-h-[100svh] w-full overflow-hidden bg-[#0E0E0E] pt-28 md:pt-32">
      {/* Ambient background layers */}
      <div className="pointer-events-none absolute inset-0">
        {/* Radial gold glow, top-right */}
        <div
          className="absolute -right-1/4 top-0 h-[80vh] w-[80vh] rounded-full opacity-60 blur-[120px]"
          style={{
            background:
              'radial-gradient(circle, rgba(201,164,93,0.18) 0%, rgba(201,164,93,0) 70%)',
          }}
        />
        {/* Warm wood glow, bottom-left */}
        <div
          className="absolute -left-1/4 bottom-0 h-[60vh] w-[60vh] rounded-full opacity-50 blur-[120px]"
          style={{
            background:
              'radial-gradient(circle, rgba(139,94,60,0.22) 0%, rgba(139,94,60,0) 70%)',
          }}
        />
        {/* Subtle vertical vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0E0E0E]/40 via-transparent to-[#0E0E0E]" />
        {/* Wood-grain texture overlay (very subtle) */}
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              'repeating-linear-gradient(90deg, rgba(139,94,60,0.4) 0px, rgba(139,94,60,0) 2px, rgba(139,94,60,0) 7px)',
          }}
        />
        <div className="noise-overlay" />
      </div>

      <div className="container-luxury relative grid min-h-[calc(100svh-8rem)] grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
        {/* LEFT — copy */}
        <motion.div
          variants={staggerContainer(0.14, 0.1)}
          initial="hidden"
          animate="show"
          className="relative z-10 lg:col-span-6 xl:col-span-5"
        >
          <motion.div variants={fadeUp}>
            <span className="eyebrow flex items-center gap-3">
              <span className="h-px w-8 bg-gold/60" />
              {SITE.locale}
            </span>
          </motion.div>

          <h1 className="mt-8 font-serif text-display-xl font-normal leading-[1.02] text-foreground">
            <LinesReveal
              as="h1"
              lines={['Crafting Timeless', 'Furniture for', 'Modern Living']}
              stagger={0.16}
              delay={0.15}
            />
          </h1>

          <motion.p
            variants={fadeUp}
            className="lead mt-10 max-w-xl text-pretty"
          >
            {SITE.description}
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <LuxuryButton as="link" href="/projects" variant="gold" size="lg">
              Explore Collection
            </LuxuryButton>
            <LuxuryButton as="link" href="/contact" variant="outline" size="lg">
              Request Consultation
            </LuxuryButton>
          </motion.div>

          {/* Trust indicators */}
          <motion.ul
            variants={staggerContainer(0.08, 0.5)}
            initial="hidden"
            animate="show"
            className="mt-16 grid grid-cols-2 gap-x-8 gap-y-4 sm:grid-cols-4 sm:gap-x-10"
          >
            {TRUST_INDICATORS.map((item) => (
              <motion.li
                key={item.label}
                variants={fadeUp}
                className="flex items-center gap-2.5 text-xs text-muted-foreground"
              >
                <Check className="h-3.5 w-3.5 text-gold" strokeWidth={2} />
                <span className="uppercase tracking-[0.14em]">{item.label}</span>
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>

        {/* RIGHT — 3D scene */}
        <div className="relative col-span-1 h-[52vh] min-h-[420px] lg:col-span-6 lg:h-[78vh] xl:col-span-7">
          <div className="absolute inset-0">
            <HeroScene />
          </div>
          {/* Soft floor reflection gradient under the chair */}
          <div className="pointer-events-none absolute bottom-0 left-1/2 h-24 w-3/4 -translate-x-1/2 bg-gradient-to-t from-gold/10 to-transparent blur-2xl" />
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-[0.6rem] uppercase tracking-luxury text-white/40">
            Scroll
          </span>
          <span className="h-10 w-px bg-gradient-to-b from-gold/60 to-transparent" />
        </div>
      </motion.div>
    </section>
  );
}
