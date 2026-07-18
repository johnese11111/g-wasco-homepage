'use client';

import { motion } from 'framer-motion';
import { Section } from '@/components/shared/Section';
import { LuxuryButton } from '@/components/shared/LuxuryButton';
import { LinesReveal, RevealBlock } from '@/components/animations/TextReveal';
import { fadeUp, staggerContainer, viewportOnce } from '@/lib/animations';
import { SITE } from '@/constants/site';

/**
 * CtaSection — the closing call to action.
 * Big editorial statement on a dark canvas with a gold accent.
 */
export function CtaSection() {
  return (
    <Section tone="ink" id="cta" spacing="tight">
      <div className="container-luxury">
        <div className="relative overflow-hidden border border-white/[0.06] bg-[#101010] px-6 py-24 md:px-16 md:py-32 lg:py-40">
          {/* Ambient glow */}
          <div
            className="pointer-events-none absolute -right-1/4 -top-1/4 h-[60vh] w-[60vh] rounded-full opacity-50 blur-[120px]"
            style={{
              background:
                'radial-gradient(circle, rgba(201,164,93,0.2) 0%, rgba(201,164,93,0) 70%)',
            }}
          />
          <div className="noise-overlay" />

          <motion.div
            variants={staggerContainer(0.14, 0.1)}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="relative mx-auto max-w-4xl text-center"
          >
            <motion.span variants={fadeUp} className="eyebrow flex items-center justify-center gap-3">
              <span className="h-px w-8 bg-gold/60" />
              Begin a project
              <span className="h-px w-8 bg-gold/60" />
            </motion.span>

            <h2 className="mt-10 font-serif text-display-xl font-normal leading-[1.02]">
              <LinesReveal
                lines={['Let us build the', 'furniture you will', 'live with for years.']}
                stagger={0.14}
                as="h2"
              />
            </h2>

            <motion.p variants={fadeUp} className="lead mx-auto mt-10 max-w-xl text-pretty">
              Share the space, the brief and the feeling you want the room to hold.
              We will respond with a proposal — drawn, costed and made to be built.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-14 flex flex-col items-center justify-center gap-4 sm:flex-row"
            >
              <LuxuryButton as="link" href="/contact" variant="gold" size="lg">
                Request Consultation
              </LuxuryButton>
              <LuxuryButton as="link" href="/projects" variant="outline" size="lg">
                View Our Work
              </LuxuryButton>
            </motion.div>

            <motion.p
              variants={fadeUp}
              className="mt-12 text-xs uppercase tracking-luxury text-muted-foreground/70"
            >
              {SITE.locale} · {SITE.email}
            </motion.p>
          </motion.div>
        </div>
      </div>
    </Section>
  );
}
