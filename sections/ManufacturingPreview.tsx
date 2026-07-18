'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Section } from '@/components/shared/Section';
import { Eyebrow } from '@/components/shared/Eyebrow';
import { Reveal } from '@/components/animations/Reveal';
import { LinesReveal } from '@/components/animations/TextReveal';
import { MANUFACTURING_STATS, MANUFACTURING_PROCESS } from '@/constants/site';
import { staggerContainer, fadeUp, viewportOnce } from '@/lib/animations';

/**
 * ManufacturingPreview — the factory story.
 * Left: stats + process steps. Right: large workshop image.
 */
export function ManufacturingPreview() {
  return (
    <Section tone="ink-50" id="manufacturing-preview">
      <div className="container-luxury grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-12">
        {/* Left — copy + stats + process */}
        <div className="lg:col-span-7">
          <Reveal>
            <Eyebrow index="03">Inside the factory</Eyebrow>
          </Reveal>

          <h2 className="mt-10 max-w-2xl font-serif text-display-lg font-normal leading-[1.08]">
            <LinesReveal
              lines={['Built in Ilesa, finished', 'by hand, installed by us.']}
              stagger={0.12}
            />
          </h2>

          <Reveal delay={0.2} className="mt-10 max-w-xl">
            <p className="lead text-pretty">
              Our factory is the quiet centre of everything we make. Solid hardwood
              arrives rough-cut; it leaves as furniture — joined, sanded, upholstered
              and finished under the eye of master artisans who have spent decades
              refining a single craft.
            </p>
          </Reveal>

          {/* Stats */}
          <motion.dl
            variants={staggerContainer(0.1, 0.3)}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="mt-14 grid grid-cols-2 gap-px overflow-hidden border border-white/[0.06] bg-white/[0.06] sm:grid-cols-4"
          >
            {MANUFACTURING_STATS.map((stat) => (
              <motion.div
                key={stat.label}
                variants={fadeUp}
                className="bg-[#181818] p-6"
              >
                <dt className="font-serif text-3xl text-gold">{stat.value}</dt>
                <dd className="mt-2 text-[0.7rem] uppercase tracking-[0.14em] text-muted-foreground">
                  {stat.label}
                </dd>
              </motion.div>
            ))}
          </motion.dl>

          {/* Process steps */}
          <ol className="mt-14 space-y-8">
            {MANUFACTURING_PROCESS.map((step, i) => (
              <Reveal key={step.step} delay={i * 0.08}>
                <li className="flex gap-6 border-b border-white/[0.06] pb-8">
                  <span className="font-sans text-xs text-gold/70 tabular-nums">
                    {step.step}
                  </span>
                  <div className="flex-1">
                    <h3 className="font-serif text-xl text-foreground">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>

        {/* Right — image */}
        <div className="lg:col-span-5">
          <Reveal className="relative lg:sticky lg:top-32">
            <div className="relative aspect-[3/4] w-full overflow-hidden">
              {/* Replace with G-WASCO factory floor photography when available. */}
              <Image
                src="https://i.ibb.co/BHq5g6Yh/photorealistic-recreation.png?auto=compress&cs=tinysrgb&w=900"
                alt="Hardwood being worked on the G-WASCO factory floor in Ilesa"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover grayscale-[0.1]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#181818]/70 via-transparent to-transparent" />
            </div>
            <figcaption className="mt-4 text-xs uppercase tracking-luxury text-muted-foreground">
              The factory floor — Ilesa, Osun State
            </figcaption>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
