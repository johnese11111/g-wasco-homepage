/**
 * G-WASCO Furniture & Interior Decoration
 * Site-wide constants: navigation, services, projects, trust indicators, contact.
 * Centralized so future pages (About, Services, Projects, Gallery, Contact) reuse the same source of truth.
 */

export const SITE = {
  name: 'G-WASCO',
  fullName: 'G-WASCO Furniture & Interior Decoration',
  tagline: 'Crafting Timeless Furniture for Modern Living',
  description:
    'Premium furniture manufacturing, custom interior solutions and bespoke woodwork crafted with precision for homes, offices, hotels and commercial spaces.',
  url: 'https://gwasco-furniture.online',
  locale: 'Ilesa, Osun State, Nigeria',
  email: 'hello@gwascofurniture.com',
  phone: '+234 703 342 3921',
  address: 'Ilesa, Osun State, Nigeria',
  foundedYear: 2012,
  social: {
    instagram: 'https://instagram.com/gwascofurniture',
    facebook: 'https://facebook.com/gwascofurniture',
    linkedin: 'https://linkedin.com/company/gwascofurniture',
  },
} as const;

export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Projects', href: '/projects' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Contact', href: '/contact' },
] as const;

export const TRUST_INDICATORS = [
  { label: 'Premium Craftsmanship' },
  { label: 'Custom Designs' },
  { label: 'Nationwide Delivery' },
  { label: 'Quality Materials' },
] as const;

export type ServiceSlug =
  | 'furniture-manufacturing'
  | 'interior-decoration'
  | 'premium-showroom'
  | 'installation';

export interface ServicePreview {
  slug: ServiceSlug;
  index: string;
  title: string;
  description: string;
  /** Pexels stock image — replace with G-WASCO studio photography when available. */
  image: string;
  features: string[];
}

export const SERVICES: ServicePreview[] = [
  {
    slug: 'furniture-manufacturing',
    index: '01',
    title: 'Furniture Manufacturing',
    description:
      'Bespoke furniture produced in our Ilesa factory — solid hardwood frames, precision joinery and hand-finished upholstery built to last a lifetime.',
    image:
      'https://images.pexels.com/photos/2762247/pexels-photo-2762247.jpeg?auto=compress&cs=tinysrgb&w=1200',
    features: ['Solid hardwood frames', 'Precision joinery', 'Hand upholstery'],
  },
  {
    slug: 'interior-decoration',
    index: '02',
    title: 'Interior Decoration',
    description:
      'Full interior design direction — spatial planning, material selection, lighting and styling for residences, offices, hotels and commercial spaces.',
    image:
      'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1200',
    features: ['Spatial planning', 'Material curation', 'Lighting design'],
  },
  {
    slug: 'premium-showroom',
    index: '03',
    title: 'Premium Showroom',
    description:
      'A curated showroom experience in Ilesa where finished collections, fabric libraries and material samples can be explored by appointment.',
    image:
      'https://images.pexels.com/photos/6492397/pexels-photo-6492397.jpeg?auto=compress&cs=tinysrgb&w=1200',
    features: ['Curated collections', 'Fabric library', 'By appointment'],
  },
  {
    slug: 'installation',
    index: '04',
    title: 'Furniture Installation',
    description:
      'A dedicated installation team handles delivery, on-site assembly and final placement — ensuring every piece is set exactly as designed.',
    image:
      'https://i.ibb.co/xtRPqwjm/download5.jpg?auto=compress&cs=tinysrgb&w=1200',
    features: ['White-glove delivery', 'On-site assembly', 'Final placement'],
  },
];

export interface ProjectPreview {
  slug: string;
  title: string;
  category: string;
  location: string;
  year: string;
  /** Pexels stock image — replace with G-WASCO project photography when available. */
  image: string;
}

export const PROJECTS: ProjectPreview[] = [
  {
    slug: 'lagos-penthouse',
    title: 'Lagos Penthouse Residence',
    category: 'Residential',
    location: 'Lagos, Nigeria',
    year: '2024',
    image:
      'https://images.pexels.com/photos/1648776/pexels-photo-1648776.jpeg?auto=compress&cs=tinysrgb&w=1400',
  },
  {
    slug: 'ibadan-boutique-hotel',
    title: 'Ibadan Boutique Hotel',
    category: 'Hospitality',
    location: 'Ibadan, Nigeria',
    year: '2023',
    image:
      'https://images.pexels.com/photos/2029722/pexels-photo-2029722.jpeg?auto=compress&cs=tinysrgb&w=1400',
  },
  {
    slug: 'osogbo-corporate-office',
    title: 'Osogbo Corporate Headquarters',
    category: 'Commercial',
    location: 'Osogbo, Nigeria',
    year: '2024',
    image:
      'https://images.pexels.com/photos/380769/pexels-photo-380769.jpeg?auto=compress&cs=tinysrgb&w=1400',
  },
];

export interface ManufacturingStat {
  value: string;
  label: string;
}

export const MANUFACTURING_STATS: ManufacturingStat[] = [
  { value: '12+', label: 'Years of craftsmanship' },
  { value: '450+', label: 'Pieces completed annually' },
  { value: '8', label: 'Master artisans in-house' },
  { value: '100%', label: 'Solid hardwood construction' },
];

export const MANUFACTURING_PROCESS = [
  {
    step: '01',
    title: 'Design Consultation',
    description:
      'We begin with a detailed brief — understanding space, function and the aesthetic language the client wants to live with.',
  },
  {
    step: '02',
    title: 'Material Selection',
    description:
      'Hardwoods, veneers, fabrics and finishes are sourced and sampled. Every material is chosen for longevity and character.',
  },
  {
    step: '03',
    title: 'Factory Production',
    description:
      'Our Ilesa factory handles joinery, frame building, upholstery and finishing under the direction of master artisans.',
  },
  {
    step: '04',
    title: 'Installation & Styling',
    description:
      'Our installation team delivers, assembles and places every piece — completing the work exactly as it was designed.',
  },
];
