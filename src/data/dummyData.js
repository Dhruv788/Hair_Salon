// src/data/dummyData.js

export const services = [
  {
    id: 1,
    category: 'Hair Services',
    title: 'Signature Haircut',
    description: 'Precision cut tailored to your face shape and lifestyle. Includes consultation, wash, cut and blow-dry.',
    price: '₹800 – ₹1,500',
    duration: '60 min',
    icon: '✂️',
    features: ['Consultation', 'Wash & Condition', 'Precision Cut', 'Blow Dry & Style'],
  },
  {
    id: 2,
    category: 'Hair Wig',
    title: 'Premium Hair Wigs',
    description: 'Handcrafted human and synthetic hair wigs. Custom fitting, styling and maintenance services available.',
    price: '₹3,000 – ₹25,000',
    duration: 'Varies',
    icon: '👸',
    features: ['Human Hair Wigs', 'Synthetic Options', 'Custom Fitting', 'Maintenance Service'],
  },
  {
    id: 3,
    category: 'Bridal',
    title: 'Bridal Makeup & Hair',
    description: 'Complete bridal transformation with trial session, wedding day makeup and hair styling.',
    price: '₹8,000 – ₹30,000',
    duration: '3–5 hrs',
    icon: '💍',
    features: ['Trial Session', 'Bridal Makeup', 'Hair Styling', 'Party Makeup Included'],
  },
  {
    id: 4,
    category: 'Academy',
    title: 'Hair Academy Courses',
    description: 'Professional certification courses in hair cutting, coloring, styling and salon management.',
    price: '₹15,000 – ₹80,000',
    duration: '1–12 months',
    icon: '🎓',
    features: ['Cutting & Coloring', 'Bridal Styling', 'Salon Management', 'Certification Provided'],
  },
];

export const portfolioItems = [
  {
    id: 1,
    title: 'Natural Balayage',
    category: 'Hair Color',
    before: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&q=80',
    after: 'https://images.unsplash.com/photo-1554519515-242161e27b41?w=400&q=80',
    description: 'Sun-kissed balayage transformation',
  },
  {
    id: 2,
    title: 'Bridal Updo',
    category: 'Bridal',
    before: 'https://images.unsplash.com/photo-1595959183082-7b570b7e08e2?w=400&q=80',
    after: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=400&q=80',
    description: 'Elegant bridal hair styling',
  },
  {
    id: 3,
    title: 'Precision Bob',
    category: 'Haircut',
    before: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&q=80',
    after: 'https://images.unsplash.com/photo-1559599101-f09722fb4948?w=400&q=80',
    description: 'Clean modern bob cut',
  },
  {
    id: 4,
    title: 'Keratin Treatment',
    category: 'Treatment',
    before: 'https://images.unsplash.com/photo-1560869713-7d0a29430803?w=400&q=80',
    after: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&q=80',
    description: 'Frizz-free smoothing treatment',
  },
  {
    id: 5,
    title: 'Ombre Highlights',
    category: 'Hair Color',
    before: 'https://images.unsplash.com/photo-1595959183082-7b570b7e08e2?w=400&q=80',
    after: 'https://images.unsplash.com/photo-1630188397584-fa73e3bfb34e?w=400&q=80',
    description: 'Seamless ombre color melt',
  },
  {
    id: 6,
    title: 'Bridal Makeup',
    category: 'Bridal',
    before: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&q=80',
    after: 'https://images.unsplash.com/photo-1596704017776-a8d2a9cbcf0c?w=400&q=80',
    description: 'Full bridal glam look',
  },
];

export const testimonials = [
  {
    id: 1,
    name: 'Priya Sharma',
    role: 'Bride, 2024',
    text: 'My bridal hair and makeup was absolutely flawless. The team at Eminence understood exactly what I wanted and delivered beyond expectations.',
    rating: 5,
    avatar: 'PS',
  },
  {
    id: 2,
    name: 'Ananya Patel',
    role: 'Academy Graduate',
    text: 'The Hair Academy transformed my passion into a profession. The certification opened doors I never imagined. Best investment of my life!',
    rating: 5,
    avatar: 'AP',
  },
  {
    id: 3,
    name: 'Meera Joshi',
    role: 'Regular Client',
    text: 'I have been coming here for two years. The consistent quality, premium products, and the warmth of the staff keep me coming back every time.',
    rating: 5,
    avatar: 'MJ',
  },
];

export const sampleBookings = [
  { id: '1', name: 'Priya Sharma', phone: '9876543210', service: 'Bridal Makeup & Hair', date: '2024-02-20', time: '10:00', status: 'confirmed', createdAt: '2024-02-10' },
  { id: '2', name: 'Ananya Patel', phone: '9876543211', service: 'Signature Haircut', date: '2024-02-21', time: '14:30', status: 'pending', createdAt: '2024-02-11' },
  { id: '3', name: 'Rohan Mehta', phone: '9876543212', service: 'Hair Academy Courses', date: '2024-02-22', time: '11:00', status: 'confirmed', createdAt: '2024-02-12' },
  { id: '4', name: 'Shreya Verma', phone: '9876543213', service: 'Premium Hair Wigs', date: '2024-02-22', time: '16:00', status: 'pending', createdAt: '2024-02-12' },
  { id: '5', name: 'Kavya Reddy', phone: '9876543214', service: 'Bridal Makeup & Hair', date: '2024-02-25', time: '09:00', status: 'confirmed', createdAt: '2024-02-14' },
  { id: '6', name: 'Neha Singh', phone: '9876543215', service: 'Signature Haircut', date: '2024-02-26', time: '13:00', status: 'confirmed', createdAt: '2024-02-15' },
];

export const timeSlots = [
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '12:00', '12:30', '13:00', '13:30', '14:00', '14:30',
  '15:00', '15:30', '16:00', '16:30', '17:00', '17:30',
  '18:00', '18:30',
];

export const serviceOptions = [
  'Signature Haircut',
  'Hair Color & Highlights',
  'Keratin Treatment',
  'Premium Hair Wigs',
  'Bridal Makeup & Hair',
  'Party Makeup',
  'Hair Academy Courses',
  'Hair Spa & Treatment',
];

export const dummyProducts = [
  {
    id: 'p1',
    name: 'Eminence Argan Oil Serum',
    price: 1200,
    category: 'Hair Care',
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&q=80',
    description: 'Nourishing argan oil serum for frizz-free, shiny hair.',
    stock: 25,
    rating: 4.8,
  },
  {
    id: 'p2',
    name: 'Volumizing Shampoo',
    price: 850,
    category: 'Shampoo',
    image: 'https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?w=400&q=80',
    description: 'Adds volume and bounce to limp hair. Sulfate-free formula.',
    stock: 50,
    rating: 4.5,
  },
  {
    id: 'p3',
    name: 'Intensive Repair Mask',
    price: 1500,
    category: 'Treatment',
    image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400&q=80',
    description: 'Deep conditioning mask for chemically treated or damaged hair.',
    stock: 15,
    rating: 4.9,
  },
  {
    id: 'p4',
    name: 'Styling Pomade',
    price: 600,
    category: 'Styling',
    image: 'https://images.unsplash.com/photo-1608248543803-b0f3408a0db8?w=400&q=80',
    description: 'Medium hold pomade with a natural matte finish.',
    stock: 30,
    rating: 4.3,
  },
  {
    id: 'p5',
    name: 'Heat Protectant Spray',
    price: 950,
    category: 'Styling',
    image: 'https://images.unsplash.com/photo-1615397323164-9292c554a93a?w=400&q=80',
    description: 'Protects hair up to 450°F during styling.',
    stock: 40,
    rating: 4.7,
  },
  {
    id: 'p6',
    name: 'Premium Human Hair Extension',
    price: 5500,
    category: 'Extensions',
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&q=80',
    description: '100% Remy human hair clip-in extensions (18 inch).',
    stock: 10,
    rating: 5.0,
  },
  {
    id: 'invisible-patch',
    name: 'Invisible Side Patch',
    price: 3499,
    originalPrice: 4999,
    category: 'HAIR LOSS SOLUTION',
    image: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=800&q=80',
      'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&q=80',
      'https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=800&q=80'
    ],
    description: 'HairOriginals Invisible Side Patches are specifically designed to seamlessly conceal side thinning and baldness. Crafted from 100% natural human hair, these patches provide a lightweight, comfortable solution for a flawless and natural look.',
    stock: 50,
    rating: 4.9,
    reviews: 124,
    features: [
      '100% Natural Human Hair',
      'Lightweight and comfortable',
      'Seamlessly conceals side thinning',
      'Easy to attach and remove with secure clips',
      'Can be styled, washed, and treated like your natural hair'
    ],
    details: 'Our Invisible Side Patches feature a breathable PU base that mimics your scalp. The hair is carefully hand-tied to ensure a natural fall and movement. Available in various shades to perfectly match your hair color.',
    howToUse: 'Simply open the clips on the patch, position it over the thinning area on the side of your head, and snap the clips securely into your natural hair. Blend with your own hair using a brush or comb.',
    shipping: 'Usually ships within 24-48 hours. Express delivery available. 7 days return policy applies.'
  }
];

export const categories = [
  { id: 'buns', name: 'Buns', image: 'https://images.unsplash.com/photo-1595959183082-7b570b7e08e2?w=400&q=80', link: '/shop?category=buns' },
  { id: 'bangs', name: 'Bangs', image: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=400&q=80', link: '/shop?category=bangs' },
  { id: 'streaks', name: 'Streaks', image: 'https://images.unsplash.com/photo-1560869713-7d0a29430803?w=400&q=80', link: '/shop?category=streaks' },
  { id: 'volumizers', name: 'Volumizers', image: 'https://images.unsplash.com/photo-1630188397584-fa73e3bfb34e?w=400&q=80', link: '/shop?category=volumizers' },
  { id: 'halo', name: 'Halo Extensions', image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&q=80', link: '/shop?category=halo' },
  { id: 'toppers', name: 'Scalp Toppers', image: 'https://images.unsplash.com/photo-1596704017776-a8d2a9cbcf0c?w=400&q=80', link: '/shop?category=toppers' }
];
