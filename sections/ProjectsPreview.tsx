'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Section } from '@/components/shared/Section';
import { Eyebrow } from '@/components/shared/Eyebrow';
import { Reveal } from '@/components/animations/Reveal';
import { LinesReveal } from '@/components/animations/TextReveal';
import { PROJECTS } from '@/constants/site';
import { staggerContainer, fadeUp, viewportOnce } from '@/lib/animations';

/**
 * ProjectsPreview — a featured trio of recent work.
 * Editorial alternating layout with large imagery and metadata.
 */
export function ProjectsPreview() {
  return (
    <Section tone="ink" id="projects-preview">
      <div className="container-luxury">
        {/* Header */}
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <Reveal>
              <Eyebrow index="02">Selected work</Eyebrow>
            </Reveal>
            <h2 className="mt-8 max-w-2xl font-serif text-display-lg font-normal leading-[1.08]">
              <LinesReveal
                lines={['Rooms we have shaped,', 'furniture we have built.']}
                stagger={0.12}
              />
            </h2>
          </div>
          <Reveal delay={0.2}>
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-gold"
            >
              View all projects
              <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </Reveal>
        </div>

        {/* Projects */}
        <motion.div
          variants={staggerContainer(0.18, 0.1)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-20 flex flex-col gap-20 md:gap-28"
        >
          {PROJECTS.map((project, i) => {
            const reversed = i % 2 === 1;
            return (
              <motion.article
                key={project.slug}
                variants={fadeUp}
                className={`grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16 ${
                  reversed ? 'lg:[direction:rtl]' : ''
                }`}
              >
                {/* Image */}
                <Link
                  href={`/projects/${project.slug}`}
                  className="group relative col-span-1 aspect-[16/11] w-full overflow-hidden lg:col-span-7 lg:[direction:ltr]"
                >
                  {/* Replace with G-WASCO project photography when available. */}
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="object-cover transition-transform duration-1000 ease-luxury group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E0E]/50 via-transparent to-transparent opacity-70 transition-opacity duration-700 group-hover:opacity-40" />
                  <div className="absolute bottom-6 left-6 flex items-center gap-3 text-xs uppercase tracking-luxury text-cream/90">
                    <span className="h-px w-6 bg-gold" />
                    {project.category}
                  </div>
                </Link>

                {/* Metadata */}
                <div className="col-span-1 lg:col-span-5 lg:[direction:ltr]">
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="tabular-nums">{project.year}</span>
                    <span className="h-px w-6 bg-white/15" />
                    <span className="uppercase tracking-[0.14em]">{project.location}</span>
                  </div>
                  <h3 className="mt-6 font-serif text-display-md font-normal leading-tight text-foreground">
                    {project.title}
                  </h3>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="group mt-8 inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-foreground/70 transition-colors hover:text-gold"
                  >
                    View project
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </Section>
  );
}
