import { Logo } from '@/components/shared/Logo';
import { NAV_LINKS, SITE } from '@/constants/site';

/**
 * FooterPlaceholder — minimal footer for the foundation phase.
 * Will be expanded into a full footer (newsletter, contact, social) in a later pass.
 */
export function FooterPlaceholder() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-white/[0.06] bg-[#0E0E0E]">
      <div className="container-luxury py-16 md:py-24">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo />
            <p className="lead mt-8 max-w-sm">
              {SITE.tagline}. Based in {SITE.locale} — serving homes, offices and
              hospitality across Nigeria.
            </p>
          </div>

          <div className="md:col-span-3">
            <span className="eyebrow">Explore</span>
            <ul className="mt-6 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="link-underline text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <span className="eyebrow">Studio</span>
            <address className="mt-6 space-y-2 text-sm not-italic text-muted-foreground">
              <p>{SITE.address}</p>
              <p>
                <a href={`mailto:${SITE.email}`} className="link-underline hover:text-foreground">
                  {SITE.email}
                </a>
              </p>
              <p>
                <a href={`tel:${SITE.phone.replace(/\s/g, '')}`} className="link-underline hover:text-foreground">
                  {SITE.phone}
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="hairline mt-16" />
        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs text-muted-foreground/70 md:flex-row md:items-center">
          <p>
            © {year} {SITE.fullName}. All rights reserved.
          </p>
          <p className="uppercase tracking-luxury">
            Crafted in {SITE.locale}
          </p>
        </div>
      </div>
    </footer>
  );
}
