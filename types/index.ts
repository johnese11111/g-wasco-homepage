// Re-export canonical types from constants to keep a single source of truth.
export type {
  ServicePreview,
  ProjectPreview,
  ManufacturingStat,
  ServiceSlug,
} from '@/constants/site';

export type NavItem = {
  label: string;
  href: string;
};

export type TrustIndicator = {
  label: string;
};
