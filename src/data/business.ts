export const BUSINESS = {
  name: 'Rock Town Home Services',
  shortName: 'Rock Town',
  website: 'rocktownhomeservices.com',
  phone: '501-346-2444',
  phoneHref: 'tel:+15013462444',
  email: 'home@rocktownhomeservices.com',
  emailHref: 'mailto:home@rocktownhomeservices.com',
  location: 'Little Rock, AR 72201',
  locationFull: 'Little Rock, AR 72201, serving all of Central Arkansas',
  serviceArea: 'All of Central Arkansas',
  serviceAreaShort: 'Little Rock and all of Central Arkansas',
  hoursLong: 'Open 24 hours a day, 7 days a week, 365 days a year',
  hoursFooter: 'Open 24 hours, 7 days a week, 365 days a year',
  hoursShort: 'Open 24/7',
  hoursCompact: 'Open 24/7/365',
  licenseNumber: '#0462401125',
  licenseLabel: "Arkansas Contractor's License #0462401125",
  totalServices: 38,
  totalCategories: 8,
  tagline: 'One call fixes everything at home.',
  footerDescription: 'One call for home repairs and improvements throughout Central Arkansas.',
  social: {
    facebook: 'https://www.facebook.com/rocktownhomeservices',
    instagram: 'https://www.instagram.com/rocktownhomeservices',
  },
} as const;

export const TRUST_POINTS = [
  { id: 'hours', label: 'Open 24/7/365', icon: 'clock' },
  { id: 'license', label: "Arkansas Contractor's License #0462401125", icon: 'shield' },
  { id: 'local', label: 'Local to Central Arkansas', icon: 'mapPin' },
  { id: 'services', label: '38 Home Services', icon: 'wrench' },
  { id: 'one-call', label: 'One Call for Your Home', icon: 'phone' },
  { id: 'mobile', label: 'We Come to You', icon: 'home' },
] as const;

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Call or Book Online',
    description:
      "Give us a call or send a request through our website. Tell us what needs fixing and where you're located.",
  },
  {
    number: '02',
    title: 'A Technician Comes to You',
    description:
      'A Rock Town technician visits your home, looks at the problem and explains the recommended work and price.',
  },
  {
    number: '03',
    title: 'We Get the Job Done',
    description:
      "Once you're ready to move forward, we complete the agreed work and clean up when we're finished.",
  },
] as const;

export const WHY_BENEFITS = [
  {
    id: 'contact',
    title: 'One Point of Contact',
    description:
      'Tell one company what your home needs instead of contacting several different contractors.',
    icon: 'phoneCall',
  },
  {
    id: 'schedule',
    title: 'One Schedule',
    description:
      'Coordinate your home repairs and improvements through a single company.',
    icon: 'calendar',
  },
  {
    id: 'invoice',
    title: 'One Invoice',
    description:
      "Keep your home service work organized without juggling multiple contractors' invoices.",
    icon: 'fileText',
  },
  {
    id: 'accountable',
    title: 'One Accountable Company',
    description:
      'Know who to contact when you have questions about your home service work.',
    icon: 'checkCircle',
  },
] as const;

export const EMERGENCY_CATEGORIES = [
  {
    id: 'hvac',
    name: 'Heating and Air Conditioning',
    serviceMatch: 'Heating and Air Conditioning (HVAC)',
    icon: 'thermometer',
    href: '/services/mechanical/heating-and-air-conditioning-hvac/',
  },
  {
    id: 'plumbing',
    name: 'Plumbing',
    serviceMatch: 'Plumbing',
    icon: 'droplets',
    href: '/services/mechanical/plumbing/',
  },
  {
    id: 'electrical',
    name: 'Electrical',
    serviceMatch: 'Electrical',
    icon: 'zap',
    href: '/services/mechanical/electrical/',
  },
  {
    id: 'roofing',
    name: 'Roofing',
    serviceMatch: 'Roofing',
    icon: 'home',
    href: '/services/exterior/roofing/',
  },
  {
    id: 'tree-service',
    name: 'Tree Service',
    serviceMatch: 'Tree Service',
    icon: 'trees',
    href: '/services/outdoor/tree-service/',
  },
  {
    id: 'garage-doors',
    name: 'Garage Doors',
    serviceMatch: 'Garage Doors',
    icon: 'door',
    href: '/services/specialty/garage-doors/',
  },
] as const;

export interface CustomerReview {
  id: string;
  customerName: string;
  customerTown: string;
  serviceName: string;
  reviewText: string;
  rating: number;
  avatar: string;
  avatarAlt: string;
  featuredPhoto?: string;
  featuredPhotoAlt?: string;
}

export const REVIEW_SUMMARY = {
  average: '4.9',
  totalLabel: 'Average from 148 reviews',
  breakdown: [
    { label: '5 star', percent: 94 },
    { label: '4 star', percent: 5 },
    { label: '3 star', percent: 1 },
    { label: '2 star', percent: 0 },
    { label: '1 star', percent: 0 },
  ],
} as const;

export const REVIEWS: CustomerReview[] = [
  {
    id: 'review-01',
    customerName: 'David & Rachel Holloway',
    customerTown: 'Little Rock',
    serviceName: 'Flooring & Interior Painting',
    rating: 5,
    reviewText:
      'We had a running list of repairs—scuffed hardwood floors, patched drywall, and fresh trim paint. Having one crew coordinate everything under one schedule and one invoice made the whole experience effortless. The house looks brand new.',
    avatar:
      'https://images.pexels.com/photos/7492996/pexels-photo-7492996.jpeg?auto=compress&cs=tinysrgb&w=240&h=240&fit=crop',
    avatarAlt: 'Portrait of homeowners David and Rachel Holloway',
    featuredPhoto:
      'https://images.pexels.com/photos/8143679/pexels-photo-8143679.jpeg?auto=compress&cs=tinysrgb&w=1000',
    featuredPhotoAlt: 'Renovated living room with warm oak hardwood flooring and fresh white trim',
  },
  {
    id: 'review-02',
    customerName: 'Marcus Bennett',
    customerTown: 'Conway',
    serviceName: 'HVAC Repair',
    rating: 5,
    reviewText:
      'Our air conditioner quit on a humid Saturday evening in July. Someone actually answered the phone, walked us through the next steps, and the technician had our house cooling smoothly again without any guesswork on the price.',
    avatar:
      'https://images.pexels.com/photos/39559734/pexels-photo-39559734.jpeg?auto=compress&cs=tinysrgb&w=240&h=240&fit=crop',
    avatarAlt: 'Portrait of homeowner Marcus Bennett',
  },
  {
    id: 'review-03',
    customerName: 'Hannah Morales',
    customerTown: 'Benton',
    serviceName: 'Plumbing & Electrical',
    rating: 5,
    reviewText:
      'Instead of calling a plumber and an electrician separately, Rock Town handled our leaking kitchen valve and replaced two faulty garage outlets in one visit. Polite, clear communication, and they left the kitchen spotless.',
    avatar:
      'https://images.pexels.com/photos/5471604/pexels-photo-5471604.jpeg?auto=compress&cs=tinysrgb&w=240&h=240&fit=crop',
    avatarAlt: 'Portrait of homeowner Hannah Morales',
  },
  {
    id: 'review-04',
    customerName: 'Greg Henderson',
    customerTown: 'North Little Rock',
    serviceName: 'Roofing & Gutters',
    rating: 5,
    reviewText:
      'After a heavy spring storm loosened shingles above our porch, they inspected the roof, showed us clear photos of the damage, repaired the flashing, and re-hung the gutter cleanly. Straightforward from start to finish.',
    avatar:
      'https://images.pexels.com/photos/36291553/pexels-photo-36291553.jpeg?auto=compress&cs=tinysrgb&w=240&h=240&fit=crop',
    avatarAlt: 'Portrait of homeowner Greg Henderson',
  },
  {
    id: 'review-05',
    customerName: 'Claire Watkins',
    customerTown: 'Maumelle',
    serviceName: 'Cabinets & Countertops',
    rating: 5,
    reviewText:
      'Their crew upgraded our kitchen island, installed new stone countertops, and swapped all the hardware. Every seam is tight, the finish is smooth, and they kept us updated at the end of every single day.',
    avatar:
      'https://images.pexels.com/photos/10260754/pexels-photo-10260754.jpeg?auto=compress&cs=tinysrgb&w=240&h=240&fit=crop',
    avatarAlt: 'Portrait of homeowner Claire Watkins',
  },
  {
    id: 'review-06',
    customerName: 'Kevin Patterson',
    customerTown: 'Bryant',
    serviceName: 'Concrete Driveway',
    rating: 5,
    reviewText:
      'They removed our cracked concrete apron, re-graded for drainage, and poured a crisp new driveway with clean expansion joints. It completely refreshed the front of our home and holds up great after heavy rain.',
    avatar:
      'https://images.pexels.com/photos/12446392/pexels-photo-12446392.jpeg?auto=compress&cs=tinysrgb&w=240&h=240&fit=crop',
    avatarAlt: 'Portrait of homeowner Kevin Patterson',
  },
];

export interface ProjectEntry {
  id: string;
  title: string;
  category: string;
  location: string;
  description: string;
  scope: string[];
  image: string;
  imageAlt: string;
  beforeImage?: string;
  beforeImageAlt?: string;
  href: string;
  featured?: boolean;
}

export const PROJECTS: ProjectEntry[] = [
  {
    id: 'proj-kitchen',
    title: 'Kitchen and Cabinet Improvements',
    category: 'Cabinets & Countertops',
    location: 'Hillcrest, Little Rock, AR',
    description:
      'Replaced dated wood cabinetry and granite with a custom forest-green shaker island, warm oak uppers, honed marble countertops, updated recessed lighting, and matching trim throughout the open dining area.',
    scope: ['Custom Island', 'Countertops', 'Cabinetry', 'Lighting'],
    image:
      'https://images.pexels.com/photos/37153447/pexels-photo-37153447.jpeg?auto=compress&cs=tinysrgb&w=1400',
    imageAlt: 'Completed kitchen remodel featuring a forest-green shaker island, warm wood upper cabinets, marble countertop, and oak floors',
    beforeImage:
      'https://images.pexels.com/photos/5502223/pexels-photo-5502223.jpeg?auto=compress&cs=tinysrgb&w=1400',
    beforeImageAlt: 'Traditional kitchen with older dark brown wood cabinets and speckled granite prior to remodeling',
    href: '/projects/kitchen-and-cabinet-improvements/',
    featured: true,
  },
  {
    id: 'proj-roofing',
    title: 'Roofing and Exterior Repairs',
    category: 'Roofing & Exterior',
    location: 'Conway, AR',
    description:
      'Architectural shingle replacement paired with chimney flashing repair, fresh white fascia trim touch-ups, and seamless dark gutter alignment to keep rainwater moving safely away from the foundation.',
    scope: ['Shingle Roof', 'Flashing', 'Seamless Gutters'],
    image:
      'https://images.pexels.com/photos/39775746/pexels-photo-39775746.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt: 'Classic white Southern two-story home with newly installed dark architectural shingle roof and crisp gutters',
    href: '/projects/roofing-and-exterior-repairs/',
  },
  {
    id: 'proj-concrete',
    title: 'Concrete Driveways',
    category: 'Concrete & Masonry',
    location: 'Bryant, AR',
    description:
      'Removed heaved sections, compacted a new base, and installed a clean, level concrete driveway and bordered paver apron engineered for everyday vehicles and improved surface runoff.',
    scope: ['Base Grading', 'Paver Apron', 'Drainage'],
    image:
      'https://images.pexels.com/photos/8134850/pexels-photo-8134850.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt: 'Newly finished wide residential concrete paver driveway bordered by manicured lawn',
    href: '/projects/concrete-driveways/',
  },
  {
    id: 'proj-flooring',
    title: 'Flooring and Tile Installation',
    category: 'Flooring & Tile',
    location: 'Maumelle, AR',
    description:
      'Installed rich wide-plank hardwood flooring across the main living room and entry, scribed neatly around the brick fireplace hearth with crisp new baseboards and quarter-round molding.',
    scope: ['Hardwood Floors', 'Baseboards', 'Hearth Trim'],
    image:
      'https://images.pexels.com/photos/41329692/pexels-photo-41329692.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt: 'Renovated living room showcasing freshly installed warm hardwood flooring and white brick fireplace',
    href: '/projects/flooring-and-tile-installation/',
  },
  {
    id: 'proj-painting',
    title: 'Interior Painting',
    category: 'Interior Construction & Painting',
    location: 'Benton, AR',
    description:
      'Full drywall nail-pop repairs, hairline crack patching, priming, and two crisp finish coats across the main living spaces, hallways, and crisp semi-gloss door casings.',
    scope: ['Drywall Patching', 'Walls & Ceilings', 'Trim Finish'],
    image:
      'https://images.pexels.com/photos/5798972/pexels-photo-5798972.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt: 'Painter holding a fresh paint roller beside a wooden stepladder during an interior wall refresh',
    href: '/projects/interior-painting/',
  },
  {
    id: 'proj-outdoor',
    title: 'Landscaping and Outdoor Improvements',
    category: 'Outdoor, Lawn & Pool',
    location: 'North Little Rock, AR',
    description:
      'Backyard refresh combining poolside timber deck staining, geometric concrete stepping pavers, fresh turf grading, and balanced multi-zone sprinkler coverage for hot Arkansas summers.',
    scope: ['Pool Decking', 'Stepping Pavers', 'Sod & Irrigation'],
    image:
      'https://images.pexels.com/photos/8134747/pexels-photo-8134747.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt: 'Maintained backyard with fresh green lawn, stone stepping pavers, swimming pool, and cedar pergola',
    href: '/projects/landscaping-and-outdoor-improvements/',
  },
];

export interface ServiceArea {
  name: string;
  slug: string;
  href: string;
  isBase?: boolean;
  /** Exact Web Mercator (EPSG:3857) percentage coordinates on central-arkansas-map.jpg */
  left: number;
  top: number;
}

export const SERVICE_AREAS: ServiceArea[] = [
  {
    name: 'Little Rock',
    slug: 'little-rock',
    href: '/service-areas/little-rock/',
    isBase: true,
    left: 50.83,
    top: 59.01,
  },
  {
    name: 'North Little Rock',
    slug: 'north-little-rock',
    href: '/service-areas/north-little-rock/',
    left: 52.63,
    top: 56.02,
  },
  {
    name: 'Conway',
    slug: 'conway',
    href: '/service-areas/conway/',
    left: 38.64,
    top: 14.51,
  },
  {
    name: 'Benton',
    slug: 'benton',
    href: '/service-areas/benton/',
    left: 27.07,
    top: 82.6,
  },
  {
    name: 'Bryant',
    slug: 'bryant',
    href: '/service-areas/bryant/',
    left: 34.89,
    top: 78.53,
  },
  {
    name: 'Sherwood',
    slug: 'sherwood',
    href: '/service-areas/sherwood/',
    left: 56.05,
    top: 50.1,
  },
  {
    name: 'Jacksonville',
    slug: 'jacksonville',
    href: '/service-areas/jacksonville/',
    left: 65.19,
    top: 43.47,
  },
  {
    name: 'Maumelle',
    slug: 'maumelle',
    href: '/service-areas/maumelle/',
    left: 41.64,
    top: 43.65,
  },
  {
    name: 'Cabot',
    slug: 'cabot',
    href: '/service-areas/cabot/',
    left: 72.67,
    top: 29.38,
  },
];

export const ARTICLES = [
  {
    id: 'article-01',
    title: 'Get Your AC Ready for an Arkansas Summer',
    description:
      'Learn what to check before the temperatures rise and how to prepare your cooling system for the hottest months of the year.',
    category: 'Heating and Cooling',
    readTime: '4 min read',
    image:
      'https://images.pexels.com/photos/36818203/pexels-photo-36818203.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt: 'Homeowner adjusting a modern smart wall thermostat inside a bright home',
    href: '/blog/get-your-ac-ready-for-an-arkansas-summer/',
  },
  {
    id: 'article-02',
    title: 'How to Prepare Your Home for Arkansas Storm Season',
    description:
      'Discover simple ways to prepare your roof, gutters, trees and outdoor spaces before severe weather arrives.',
    category: 'Home Maintenance',
    readTime: '5 min read',
    image:
      'https://images.pexels.com/photos/731812/pexels-photo-731812.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt: 'Southern brick home surrounded by mature trees beneath dramatic evening storm clouds',
    href: '/blog/how-to-prepare-your-home-for-arkansas-storm-season/',
  },
  {
    id: 'article-03',
    title: 'Common Signs Your Home Needs Foundation Repair',
    description:
      'Learn about common warning signs, including wall cracks, uneven floors and doors that no longer close properly.',
    category: 'Concrete and Masonry',
    readTime: '4 min read',
    image:
      'https://images.pexels.com/photos/6789755/pexels-photo-6789755.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt: 'Close-up of weathered exterior masonry and mortar showing signs of settling and cracking',
    href: '/blog/common-signs-your-home-needs-foundation-repair/',
  },
] as const;

export const FAQS = [
  {
    id: 'faq-01',
    question: 'What services does Rock Town Home Services offer?',
    answer:
      'We provide 38 home repair and improvement services, including heating and air conditioning, plumbing, electrical, roofing, flooring, concrete, painting, landscaping, home technology and cleaning. You can explore our complete service directory to find the help your home needs.',
  },
  {
    id: 'faq-02',
    question: 'What areas do you serve?',
    answer:
      "We serve homeowners throughout Central Arkansas, including Little Rock, North Little Rock, Conway, Benton, Bryant, Sherwood, Jacksonville, Maumelle and Cabot. If you're unsure whether your home is within our service area, contact us with your ZIP code.",
  },
  {
    id: 'faq-03',
    question: 'Are you available for emergency home repairs?',
    answer:
      "Yes. Rock Town Home Services is open 24 hours a day, seven days a week, 365 days a year. If you're dealing with an urgent home repair, call us at 501-346-2444 to discuss your situation.",
  },
  {
    id: 'faq-04',
    question: 'How do I schedule a service visit?',
    answer:
      'You can call us at 501-346-2444 or submit a booking request through our website. Tell us which service you need, describe the problem and provide your contact information so we can arrange the next steps.',
  },
  {
    id: 'faq-05',
    question: 'Can I request more than one service at a time?',
    answer:
      'Yes. Our one-call approach is designed to simplify home repairs and improvements. If you have several projects or repairs around your home, tell us about them when you contact us.',
  },
  {
    id: 'faq-06',
    question: 'How much will my home repair cost?',
    answer:
      'The cost depends on the type of service, the extent of the work, materials and the condition of your home. A technician can assess the problem and explain the recommended work. Final pricing depends on an in-home inspection.',
  },
  {
    id: 'faq-07',
    question: 'Is Rock Town Home Services licensed?',
    answer:
      "Rock Town Home Services holds Arkansas Contractor's License #0462401125. Contact us for information about licensing requirements related to your specific project.",
  },
  {
    id: 'faq-08',
    question: 'Can I visit your office?',
    answer:
      "Rock Town Home Services operates as a service-area business. Our technicians travel directly to customers' homes throughout Central Arkansas. To arrange a visit, call us or submit a service request online.",
  },
] as const;

export const FOOTER_COMPANY_LINKS = [
  { label: 'About Us', href: '/about/' },
  { label: 'Our Services', href: '/services/' },
  { label: 'Our Projects', href: '/projects/' },
  { label: 'Customer Reviews', href: '/reviews/' },
  { label: 'Careers', href: '/careers/' },
  { label: 'Emergency Services', href: '/emergency-services/' },
  { label: 'Frequently Asked Questions', href: '#faq' },
  { label: 'Blog', href: '/blog/' },
  { label: 'Contact Us', href: '#book' },
] as const;

export const FOOTER_LEGAL_LINKS = [
  { label: 'Privacy Policy', href: '/privacy-policy/' },
  { label: 'Terms and Conditions', href: '/terms-and-conditions/' },
  { label: 'Accessibility Statement', href: '/accessibility-statement/' },
] as const;
