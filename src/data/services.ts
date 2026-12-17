export interface ServiceItem {
  name: string;
  slug: string;
  href: string;
  categoryId: string;
  categoryName: string;
  categoryUrl: string;
}

export interface ServiceCategory {
  id: string;
  code: string;
  name: string;
  shortName: string;
  description: string;
  url: string;
  cta: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
  services: ServiceItem[];
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[()]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function buildCategory(
  raw: Omit<ServiceCategory, 'services'> & { serviceNames: string[] }
): ServiceCategory {
  const { serviceNames, ...rest } = raw;
  return {
    ...rest,
    services: serviceNames.map((name) => {
      const slug = slugify(name);
      return {
        name,
        slug,
        href: `${rest.url}${slug}/`,
        categoryId: rest.id,
        categoryName: rest.name,
        categoryUrl: rest.url,
      };
    }),
  };
}

/**
 * Single centralized service dataset shared across:
 * - Global Header mega-menu & mobile accordion
 * - Section 01 Hero compact booking form dropdown
 * - Section 03 Category cards & A–Z 38-service directory
 * - Section 12 Final booking form multi-service selector
 * - Global Footer service category links
 */
export const SERVICE_CATEGORIES: ServiceCategory[] = [
  buildCategory({
    id: 'mechanical',
    code: '01',
    name: 'Heating, Cooling, Plumbing and Electrical',
    shortName: 'HVAC, Plumbing & Electrical',
    description:
      'Keep your home comfortable, safe and running properly with heating, cooling, plumbing and electrical services.',
    url: '/services/mechanical/',
    cta: 'Explore Services',
    image:
      'https://images.pexels.com/photos/41253532/pexels-photo-41253532.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt:
      'Clean residential exterior air conditioning and heat pump unit mounted along cream home siding',
    featured: true,
    serviceNames: [
      'Heating and Air Conditioning (HVAC)',
      'Plumbing',
      'Electrical',
    ],
  }),
  buildCategory({
    id: 'exterior',
    code: '02',
    name: 'Roofing and Exterior',
    shortName: 'Roofing & Exterior',
    description:
      'Protect your home from Arkansas weather with repairs and improvements to your roof, windows, siding and gutters.',
    url: '/services/exterior/',
    cta: 'Explore Services',
    image:
      'https://images.pexels.com/photos/33404248/pexels-photo-33404248.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt: 'Roofing technician fastening dark architectural asphalt shingles with a nail gun',
    serviceNames: ['Roofing', 'Windows', 'Siding', 'Gutters'],
  }),
  buildCategory({
    id: 'outdoor',
    code: '03',
    name: 'Outdoor, Lawn and Pool',
    shortName: 'Outdoor, Lawn & Pool',
    description:
      'Keep your outdoor spaces functional and inviting with landscaping, tree care, irrigation and pool services.',
    url: '/services/outdoor/',
    cta: 'Explore Services',
    image:
      'https://images.pexels.com/photos/8134750/pexels-photo-8134750.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt: 'Landscaped residential backyard with green lawn, stepping pavers, cedar pergola, and swimming pool',
    serviceNames: [
      'Landscaping',
      'Tree Service',
      'Stump Grinding',
      'Sprinkler Systems',
      'Pool Services',
    ],
  }),
  buildCategory({
    id: 'flooring-and-tile',
    code: '04',
    name: 'Flooring and Tile',
    shortName: 'Flooring & Tile',
    description:
      'Refresh the spaces you use every day with flooring installation, tile work and grout repair.',
    url: '/services/flooring-and-tile/',
    cta: 'Explore Services',
    image:
      'https://images.pexels.com/photos/6835102/pexels-photo-6835102.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt: 'Sunlit residential living area with freshly installed wide-plank wood flooring and French doors',
    serviceNames: ['Flooring', 'Tile Installation', 'Grout Cleaning and Repair'],
  }),
  buildCategory({
    id: 'concrete-and-masonry',
    code: '05',
    name: 'Concrete and Masonry',
    shortName: 'Concrete & Masonry',
    description:
      'Improve the strength, appearance and function of your property with concrete, foundation and masonry services.',
    url: '/services/concrete-and-masonry/',
    cta: 'Explore Services',
    image:
      'https://images.pexels.com/photos/8134848/pexels-photo-8134848.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt: 'Modern stone-clad home exterior with a clean concrete paver driveway and manicured green lawn',
    serviceNames: [
      'Concrete Driveways',
      'Concrete Sidewalks and Walkways',
      'Concrete Patios and Slabs',
      'Foundation Repair',
      'Brick Skirting',
      'Exterior Brick and Masonry',
      'Interior Decorative Brick',
    ],
  }),
  buildCategory({
    id: 'specialty',
    code: '06',
    name: 'Cabinets, Counters, Garage Doors and Ironwork',
    shortName: 'Cabinets, Doors & Ironwork',
    description:
      'Upgrade the details that make your home more practical, comfortable and personal.',
    url: '/services/specialty/',
    cta: 'Explore Services',
    image:
      'https://images.pexels.com/photos/36511381/pexels-photo-36511381.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt: 'Custom white shaker kitchen cabinets finished with warm brushed brass hardware, quartz countertops, and oak floors',
    serviceNames: [
      'Garage Doors',
      'Countertops',
      'Cabinets',
      'Ironwork and Iron Railings',
      'Interior Stair Railings',
    ],
  }),
  buildCategory({
    id: 'interior',
    code: '07',
    name: 'Interior Construction and Painting',
    shortName: 'Interior & Painting',
    description:
      'Repair, refresh and improve your living spaces with painting, drywall, insulation and carpentry services.',
    url: '/services/interior/',
    cta: 'Explore Services',
    image:
      'https://images.pexels.com/photos/6790027/pexels-photo-6790027.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt: 'Finish carpenter measuring wood trim beside project sketches and tools on an oak workbench',
    serviceNames: [
      'Drywall and Sheetrock Repair',
      'Insulation',
      'Interior Painting',
      'Exterior Painting',
      'Carpentry',
      'Trim and Molding',
      'Hardware Installation',
    ],
  }),
  buildCategory({
    id: 'home-tech-and-cleaning',
    code: '08',
    name: 'Home Tech and Cleaning',
    shortName: 'Home Tech & Cleaning',
    description:
      'Make everyday life easier with home technology, entertainment installations and home cleaning services.',
    url: '/services/home-tech-and-cleaning/',
    cta: 'Explore Services',
    image:
      'https://images.pexels.com/photos/7546718/pexels-photo-7546718.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt: 'Clean, warm living room featuring a professionally wall-mounted television and neutral decor',
    serviceNames: [
      'Home Security and Alarm Systems',
      'Home Sound Systems',
      'TV Mounting',
      'Home Cleaning',
    ],
  }),
];

export const ALL_SERVICES: ServiceItem[] = SERVICE_CATEGORIES.flatMap(
  (category) => category.services
);

export const ALL_SERVICES_AZ: ServiceItem[] = [...ALL_SERVICES].sort((a, b) =>
  a.name.localeCompare(b.name, 'en-US')
);

export const SERVICE_LETTERS: string[] = Array.from(
  new Set(ALL_SERVICES_AZ.map((service) => service.name[0].toUpperCase()))
).sort();
