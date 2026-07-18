import { Hero } from '@/sections/Hero';
import { BrandIntro } from '@/sections/BrandIntro';
import { ServicesPreview } from '@/sections/ServicesPreview';
import { ProjectsPreview } from '@/sections/ProjectsPreview';
import { ManufacturingPreview } from '@/sections/ManufacturingPreview';
import { CtaSection } from '@/sections/CtaSection';

export default function Home() {
  return (
    <>
      <Hero />
      <BrandIntro />
      <ServicesPreview />
      <ProjectsPreview />
      <ManufacturingPreview />
      <CtaSection />
    </>
  );
}
