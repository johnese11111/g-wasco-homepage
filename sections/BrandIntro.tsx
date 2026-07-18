'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Section } from '@/components/shared/Section';
import { Eyebrow } from '@/components/shared/Eyebrow';
import { Reveal } from '@/components/animations/Reveal';
import { LinesReveal } from '@/components/animations/TextReveal';
import { SITE } from '@/constants/site';
import { slideInLeft, slideInRight, fadeUp, staggerContainer, viewportOnce } from '@/lib/animations';

/**
 * BrandIntro — editorial introduction to G-WASCO.
 * Two-column: large statement on the left, image + caption on the right.
 */
export function BrandIntro() {
  return (
    <Section tone="ink" id="about-preview">
      <div className="container-luxury grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-12">
        {/* Left — statement */}
        <div className="lg:col-span-7">
          <Reveal variants={slideInLeft}>
            <Eyebrow index="—">The House of G-WASCO</Eyebrow>
          </Reveal>

          <h2 className="mt-10 font-serif text-display-lg font-normal leading-[1.08] text-foreground">
            <LinesReveal
              lines={[
                'A furniture factory, a premium',
                'showroom and a decoration studio —',
                'under one disciplined hand.',
              ]}
              stagger={0.12}
            />
          </h2>

          <Reveal delay={0.2} className="mt-10 max-w-xl">
            <p className="lead text-pretty">
              Founded in {SITE.foundedYear} in {SITE.locale}, G-WASCO designs and
              manufactures furniture for clients who expect permanence. Every piece
              begins on the factory floor in Ilesa, is finished by hand, and is
              installed by our own team — so the work is never handed off to a stranger.
            </p>
          </Reveal>

          <Reveal delay={0.3} className="mt-10">
            <div className="flex items-center gap-6">
              <div className="font-serif text-5xl text-gold">
                {new Date().getFullYear() - SITE.foundedYear}
                <span className="ml-1 text-xl text-muted-foreground">years</span>
              </div>
              <div className="h-12 w-px bg-white/10" />
              <p className="max-w-xs text-sm text-muted-foreground">
                of refining a single standard — furniture built to outlast the rooms it enters.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Right — image */}
        <div className="lg:col-span-5">
          <Reveal variants={slideInRight} className="relative">
            <div className="relative aspect-[4/5] w-full overflow-hidden">
              {/* Replace with G-WASCO workshop photography when available. */}
              <Image
                src="https://images.pexels.com/photos/8961065/pexels-photo-8961065.jpeg?auto=compress&cs=tinysrgb&w=900"
                alt="Artisan hand-finishing a hardwood frame in the G-WASCO workshop"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover grayscale-[0.15]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E0E]/60 via-transparent to-transparent" />
            </div>
            <figcaption className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
              <span className="uppercase tracking-luxury">Ilesa Workshop</span>
              <span className="tabular-nums">Est. {SITE.foundedYear}</span>
            </figcaption>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
