export const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  {
    label: 'Collections',
    path: '/catalogue',
    children: [
      { label: 'Shirting Fabrics', path: '/shirting' },
      { label: 'Suiting Fabrics', path: '/suiting' },
      { label: 'Linen Collection', path: '/catalogue' },
      { label: 'Designer Fabrics', path: '/catalogue' },
    ],
  },
  { label: 'Brands', path: '/brands' },
  { label: 'Catalogue', path: '/catalogue' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Contact Us', path: '/contact' },
]

export const CONTACT = {
  phone: '9662266558, 9825617174',
  phones: [
    { label: '9662266558', href: 'tel:+919662266558' },
    { label: '9825617174', href: 'tel:+919825617174' },
  ],
  phoneHref: 'tel:+919662266558',
  whatsapp: '919662266558',
  email: 'bhavanitextile@gmail.com',
  address: '220, Karnavati Garment Mall, Maduram Cinema, Gheekhata Road, Ahmedabad - 380001',
  addressLines: [
    '220, Karnavati Garment Mall',
    'Maduram Cinema, Gheekhata Road,',
    'Ahmedabad - 380001',
  ],
  gst: '24AOBPP2976H1ZT',
  hours: 'Mon – Sat: 9:00 AM – 7:00 PM',
  mapEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3671.9!2d72.585!3d23.027!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e84f5b5b5b5b5%3A0x0!2sKarnavati%20Garment%20Mall%2C%20Ahmedabad!5e0!3m2!1sen!2sin!4v1700000000000',
}

export const BRANDS = [
  'Raymond',
  'Arvind',
  'Vimal',
  'Mafatlal',
  "Siyaram's",
  'Donear',
  'Grasim',
  'Linen Club',
  'J Hampstead',
  'Reid & Taylor',
  'Sangam',
  'Bombay Dyeing',
]

export const COLLECTIONS = [
  {
    id: 'shirting',
    title: 'Shirting Fabrics',
    brand: 'Multi Brand',
    category: 'Shirting',
    designs: '1000+',
    image:
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=900&q=80',
    path: '/shirting',
  },
  {
    id: 'suiting',
    title: 'Suiting Fabrics',
    brand: 'Premium Mills',
    category: 'Suiting',
    designs: '800+',
    image:
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=80',
    path: '/suiting',
  },
  {
    id: 'linen',
    title: 'Linen Collection',
    brand: 'Linen Club',
    category: 'Linen',
    designs: '450+',
    image:
      'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=900&q=80',
    path: '/catalogue',
  },
  {
    id: 'designer',
    title: 'Designer Fabrics',
    brand: 'Curated',
    category: 'Designer',
    designs: '1200+',
    image:
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=80',
    path: '/catalogue',
  },
  {
    id: 'wedding',
    title: 'Wedding Collection',
    brand: 'Exclusive',
    category: 'Occasion',
    designs: '350+',
    image:
      'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=900&q=80',
    path: '/catalogue',
  },
  {
    id: 'uniform',
    title: 'Uniform Fabrics',
    brand: 'Trade',
    category: 'Corporate',
    designs: '280+',
    image:
      'https://images.unsplash.com/photo-1558171813-4c088a50545a?auto=format&fit=crop&w=900&q=80',
    path: '/catalogue',
  },
]

export const NEW_ARRIVALS = [
  {
    id: 1,
    name: 'Heritage Stripe Than',
    brand: 'Raymond',
    image:
      'https://images.unsplash.com/photo-1583744946564-b52ac1c389c8?auto=format&fit=crop&w=700&q=80',
    colors: ['#4a0d1f', '#c9a44c', '#1f3a5f', '#e8e0d4'],
  },
  {
    id: 2,
    name: 'Executive Twill Suiting',
    brand: 'Arvind',
    image:
      'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=700&q=80',
    colors: ['#222222', '#6b5b4b', '#8b9a7a', '#d8cfc0'],
  },
  {
    id: 3,
    name: 'Sandstone Pure Linen',
    brand: 'Linen Club',
    image:
      'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=700&q=80',
    colors: ['#d4c4a8', '#8c7a62', '#f5efe4', '#4a0d1f'],
  },
  {
    id: 4,
    name: 'Noir Formal Weave',
    brand: "Siyaram's",
    image:
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=700&q=80',
    colors: ['#111111', '#3d3d3d', '#c9a44c', '#f0ece4'],
  },
  {
    id: 5,
    name: 'Pearl Soft Cotton',
    brand: 'Mafatlal',
    image:
      'https://images.unsplash.com/photo-1558171813-4c088a50545a?auto=format&fit=crop&w=700&q=80',
    colors: ['#f7f2ea', '#c9b8a0', '#4a0d1f', '#2c5545'],
  },
  {
    id: 6,
    name: 'Designer Check Series',
    brand: 'Donear',
    image:
      'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=700&q=80',
    colors: ['#4a0d1f', '#1a3a5c', '#c9a44c', '#eae2d4'],
  },
]

export const WHY_FEATURES = [
  {
    title: '25+ Years Experience',
    description: 'Trusted wholesale expertise across textile markets.',
    icon: 'Award',
  },
  {
    title: 'Premium Quality',
    description: 'Mill-selected fabric rolls with consistent finishing.',
    icon: 'Gem',
  },
  {
    title: 'Latest Collections',
    description: 'Seasonal designs from India’s leading textile brands.',
    icon: 'Sparkles',
  },
  {
    title: 'Best Wholesale Prices',
    description: 'Transparent dealer rates for bulk fabric buyers.',
    icon: 'BadgeIndianRupee',
  },
]

export const WHY_ICONS = [
  { title: 'Premium Fabric', icon: 'Gem' },
  { title: 'Best Wholesale Price', icon: 'BadgeIndianRupee' },
  { title: 'Trusted Brands', icon: 'ShieldCheck' },
  { title: 'Latest Collection', icon: 'Sparkles' },
  { title: 'Fast Delivery', icon: 'Truck' },
  { title: 'Customer Support', icon: 'Headset' },
]

export const STATS = [
  { value: 25, suffix: '+', label: 'Years Experience' },
  { value: 10000, suffix: '+', label: 'Designs' },
  { value: 5000, suffix: '+', label: 'Customers' },
  { value: 500, suffix: '+', label: 'Cities' },
]

export const TRUST_POINTS = [
  { title: 'Wholesale Only', icon: 'Package' },
  { title: 'Pan India Delivery', icon: 'MapPin' },
  { title: 'Secure Enquiry', icon: 'ShieldCheck' },
  { title: 'Customer Support', icon: 'Headset' },
]

export const HERO_FEATURES = [
  { title: 'Premium Quality', icon: 'Award' },
  { title: 'Latest Designs', icon: 'Sparkles' },
  { title: 'Wholesale Only', icon: 'Package' },
]

export const ABOUT = {
  intro:
    'Bhavani Textile is a premium wholesale textile distributor specializing exclusively in fabric rolls — shirting, suiting, linen, and designer collections for the trade. We partner with India’s most trusted mills to supply retailers, tailors, boutiques, and garment manufacturers.',
  mission:
    'To elevate wholesale fabric trade with luxury-grade quality, transparent pricing, and an unmatched design library for every professional buyer.',
  vision:
    'To be India’s most trusted premium fabric wholesale brand — where craftsmanship meets commerce for the textile trade.',
}

export const GALLERY = [
  {
    id: 1,
    title: 'Fabric Rolls',
    image:
      'https://images.unsplash.com/photo-1558171813-4c088a50545a?auto=format&fit=crop&w=800&q=80',
    tall: true,
  },
  {
    id: 2,
    title: 'Warehouse',
    image:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
    tall: false,
  },
  {
    id: 3,
    title: 'Design Samples',
    image:
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80',
    tall: false,
  },
  {
    id: 4,
    title: 'Showroom',
    image:
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80',
    tall: true,
  },
  {
    id: 5,
    title: 'Premium Than',
    image:
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=800&q=80',
    tall: false,
  },
  {
    id: 6,
    title: 'Dealer Visit',
    image:
      'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80',
    tall: false,
  },
]

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Rajesh Mehta',
    role: 'Textile Retailer, Ahmedabad',
    quote:
      'Bhavani Textile delivers consistent quality fabric rolls. Our customers notice the difference in every shirt we stitch.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Priya Sharma',
    role: 'Boutique Owner, Mumbai',
    quote:
      'Their designer collections and wholesale rates help us stay ahead of trends without compromising margins.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Imran Khan',
    role: 'Garment Manufacturer, Surat',
    quote:
      'Reliable supply, premium finishing, and genuine wholesale pricing. Ideal partner for bulk production.',
    rating: 5,
  },
  {
    id: 4,
    name: 'Suresh Patel',
    role: 'Fabric Dealer, Indore',
    quote:
      'From shirting to suiting, the catalogue depth is unmatched. Dealers trust Bhavani for seasonal stocks.',
    rating: 5,
  },
]
