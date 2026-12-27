import payzen1 from '../assets/project images/payzen1.jpg';
import payzen2 from '../assets/project images/payzen2.jpg';
import payzen3 from '../assets/project images/payzen3.jpg';
import payzen4 from '../assets/project images/payzen4.jpg';
import payzen5 from '../assets/project images/payzen5.jpg';
import payzen6 from '../assets/project images/payzen6.jpg';
import payzen7 from '../assets/project images/payzen7.jpg';

import astro1 from '../assets/project images/astro1.jpg';
import asto2 from '../assets/project images/asto2.jpg';
import astro3 from '../assets/project images/astro3.jpg';
import astro4 from '../assets/project images/astro4.jpg';
import astro5 from '../assets/project images/astro5.jpg';
import astro6 from '../assets/project images/astro6.jpg';
import astro7 from '../assets/project images/astro7.jpg';

import imgBroadcastly from '../assets/project images/Screenshot 2026-05-27 155542.png';
import imgQuickShare from '../assets/project images/Screenshot 2026-05-27 155607.png';
import imgTvayi from '../assets/project images/tvayi.png';
import imgTatsat from '../assets/project images/tat sat.png';

export const siteMeta = {
  name: 'Samar Saini',
  monogram: 'SS',
  role: 'Full Stack Developer',
  subRole: 'Web & Mobile Engineering',
  location: 'Jaipur, Rajasthan, India',
  education: 'BCA 2nd Year, University Commerce College',
  availability: 'Available for freelance & roles',
  email: 'samarsaini727@gmail.com',
  github: 'https://github.com/Samar727',
  linkedin: 'https://linkedin.com',
  twitter: 'https://twitter.com',
};

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Stack', href: '#stack' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export const techCategories = [
  {
    title: 'Frontend',
    description: 'Interfaces and cross-platform mobile apps.',
    items: [
      'React.js',
      'Next.js',
      'JavaScript',
      'Tailwind CSS',
      'HTML & CSS',
      'Flutter',
      'React Native',
    ],
  },
  {
    title: 'Backend',
    description: 'APIs, real-time pipelines, and integrations.',
    items: [
      'Node.js',
      'Express.js',
      'REST APIs',
      'WebRTC',
      'WebSockets',
      'Google OAuth2',
      'OpenAI API',
    ],
  },
  {
    title: 'Database',
    description: 'Storage, authentication, and real-time sync.',
    items: ['MongoDB', 'Firebase'],
  },
  {
    title: 'Tools',
    description: 'Workflow, design handoff, and commerce platforms.',
    items: ['Git', 'GitHub', 'Figma', 'Shopify', 'Liquid', 'WordPress', 'Razorpay SDK'],
  },
];

export const projects = [
  {
    id: 'broadcastly',
    title: 'Broadcastly Web',
    category: 'Web',
    subtitle: 'AI-Powered Bulk Email Marketing',
    description:
      'High-throughput email campaign platform using direct Google Gmail OAuth integrations and embedded AI drafting to compose campaigns and track delivery.',
    tech: ['React.js', 'Express.js', 'Google OAuth2', 'OpenAI API', 'MongoDB'],
    features: [
      'Single-click Gmail account linking via OAuth2',
      'AI-assisted email drafting and customization',
      'Campaign deliverability dashboard',
      'CSV contact imports and recipient grouping',
    ],
    github: 'https://github.com/Samar727',
    live: 'https://broadcastly.vercel.app/',
    images: [imgBroadcastly],
    isMobileShot: false,
  },
  {
    id: 'quick-share',
    title: 'Quick Share Web',
    category: 'Web',
    subtitle: 'Instant P2P Network File Transfer',
    description:
      'Browser-based file-sharing utility powered by WebRTC to transfer files directly between devices on a local network without cloud storage limits.',
    tech: ['React.js', 'WebRTC', 'WebSockets', 'Tailwind CSS'],
    features: [
      'Direct peer-to-peer transfer pipeline',
      'Drag-and-drop uploads with active progress queues',
      'No server upload size restrictions',
      'Simultaneous multi-device local support',
    ],
    github: 'https://github.com/Samar727',
    live: 'https://quickshareweb.vercel.app/',
    images: [imgQuickShare],
    isMobileShot: false,
  },
  {
    id: 'payzen',
    title: 'Payzen App',
    category: 'Mobile',
    subtitle: 'Digital Wallet & Personal Finance',
    description:
      'Digital wallet and expense manager designed to streamline peer-to-peer payments, track daily transactions, and surface clear budgeting insights.',
    tech: ['React Native', 'Node.js', 'Firebase Auth', 'Tailwind CSS', 'Chart.js'],
    features: [
      'Peer-to-peer money transfers',
      'Unified QR code generation and camera scanner',
      'Transactional ledgers and category logs',
      'Biometric and secure authentication',
    ],
    github: 'https://github.com/Samar727',
    live: null,
    images: [payzen1, payzen2, payzen3, payzen4, payzen5, payzen6, payzen7],
    isMobileShot: true,
  },
  {
    id: 'astro',
    title: 'Astro App',
    category: 'Mobile',
    subtitle: 'Astrology Consultations & Remedies',
    description:
      'Cross-platform consultation app featuring real-time astrologer scheduling, in-app wallet deposits via Razorpay, and personalized daily forecasts.',
    tech: ['Flutter', 'Dart', 'REST APIs', 'Razorpay SDK', 'Node.js'],
    features: [
      'Active astrologer panel and scheduling',
      'In-app coin wallet with Razorpay integration',
      'Personalized daily planetary remedies charts',
      'Responsive cross-platform interface',
    ],
    github: 'https://github.com/Samar727',
    live: null,
    images: [astro1, asto2, astro3, astro4, astro5, astro6, astro7],
    isMobileShot: true,
  },
  {
    id: 'tvayi',
    title: 'Tvayi Store',
    category: 'Shopify',
    subtitle: 'Custom E-Commerce Storefront Features',
    description:
      'Custom Shopify Liquid enhancements including randomized product ordering on refresh and a tailored "Buy 3 at 1999" cart promotion system.',
    tech: ['Shopify', 'Liquid', 'JavaScript', 'Tailwind CSS', 'CSS'],
    features: [
      'Randomized product loading on every page refresh',
      'Custom Buy 3 at 1999 cart promotion logic',
      'Theme alignment and speed optimizations',
      'Mobile commerce usability improvements',
    ],
    github: null,
    live: 'https://www.tvayi.com/',
    images: [imgTvayi],
    isMobileShot: false,
  },
  {
    id: 'tatsat',
    title: 'Tatsat Universe',
    category: 'Shopify',
    subtitle: 'Store Redesign & Fast Checkout Flow',
    description:
      'Full Shopify theme rebuild focused on conversion rate optimization, adding an instant quick-checkout form directly inside the cart drawer.',
    tech: ['Shopify', 'Liquid', 'JavaScript', 'HTML/CSS'],
    features: [
      'Complete storefront theme configuration rebuild',
      'Quick checkout form integrated into cart popup',
      'Conversion-focused layout updates',
      'Responsive product grid system',
    ],
    github: null,
    live: 'https://tatsatuniverse.com/',
    images: [imgTatsat],
    isMobileShot: false,
  },
];

export const experience = [
  {
    period: '2026',
    role: 'BCA 2nd Year Student',
    company: 'University Commerce College',
    summary:
      'Strengthening computer science fundamentals in data structures, database design, and object-oriented programming alongside active client and product builds.',
  },
  {
    period: '2025',
    role: 'Freelance Software Engineer',
    company: 'Independent',
    summary:
      'Delivering custom Shopify Liquid storefronts, WordPress sites, API integrations, and cross-platform mobile apps for clients.',
  },
  {
    period: '2024',
    role: 'Full Stack Development',
    company: 'Independent Projects',
    summary:
      'Expanded into backend engineering with Node.js, Express.js, MongoDB, and Firebase authentication to ship end-to-end web platforms like Broadcastly and Quick Share.',
  },
  {
    period: '2023',
    role: 'Mobile App Engineering',
    company: 'Independent Projects',
    summary:
      'Focused on cross-platform development with Flutter and React Native, building Payzen App and Astro App with clean state management and payment flows.',
  },
  {
    period: '2022',
    role: 'Web Foundations',
    company: 'Self-Taught',
    summary:
      'Started software development with HTML, CSS, and JavaScript, building core problem-solving habits and responsive frontend interfaces.',
  },
];

export const highlights = [
  { value: '15+', label: 'Projects Completed' },
  { value: '12+', label: 'Technologies Used' },
  { value: '10+', label: 'Happy Clients' },
];
