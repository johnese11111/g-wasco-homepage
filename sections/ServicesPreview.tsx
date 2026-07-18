'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Section } from '@/components/shared/Section';
import { Eyebrow } from '@/components/shared/Eyebrow';
import { Reveal } from '@/components/animations/Reveal';
import { LinesReveal } from '@/components/animations/TextReveal';
import { SERVICES } from '@/constants/site';
import { staggerContainer, fadeUp, viewportOnce } from '@/lib/animations';

/**
 * ServicesPreview — four services in an editorial grid with hover lift.
 */
export function ServicesPreview() {
  return (
    <Section tone="ink-50" id="services-preview">
      <div className="container-luxury">
        {/* Header */}
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <Reveal>
              <Eyebrow index="01">What we do</Eyebrow>
            </Reveal>
            <h2 className="mt-8 max-w-2xl font-serif text-display-lg font-normal leading-[1.08]">
              <LinesReveal
                lines={['Four disciplines, one', 'standard of execution.']}
                stagger={0.12}
              />
            </h2>
          </div>
          <Reveal delay={0.2}>
            <Link
              href="/services"
              className="group inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-gold"
            >
              All services
              <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </Reveal>
        </div>

        {/* Grid */}
        <motion.div
          variants={staggerContainer(0.12, 0.1)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-20 grid grid-cols-1 gap-px overflow-hidden border border-white/[0.06] bg-white/[0.06] sm:grid-cols-2 lg:grid-cols-4"
        >
          {SERVICES.map((service) => (
            <motion.article
              key={service.slug}
              variants={fadeUp}
              className="group relative flex flex-col bg-[#181818] transition-colors duration-700 hover:bg-[#1f1f1f]"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                {/* Replace with G-WASCO service photography when available. */}
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-1000 ease-luxury group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-[#181818]/20 to-transparent" />
                <span className="absolute left-5 top-5 font-sans text-xs text-cream/70 tabular-nums">
                  {service.index}
                </span>
              </div>

              {/* Body */}
              <div className="flex flex-1 flex-col p-7">
                <h3 className="font-serif text-2xl font-normal text-foreground">
                  {service.title}
                </h3>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
                <ul className="mt-6 space-y-2">
                  {service.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-2 text-xs text-muted-foreground/80"
                    >
                      <span className="h-1 w-1 rounded-full bg-gold" />
                      <span className="uppercase tracking-[0.12em]">{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/services#${service.slug}`}
                  className="mt-8 inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-foreground/70 transition-colors group-hover:text-gold"
                >
                  Learn more
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </Link>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </Section>
  );
}
