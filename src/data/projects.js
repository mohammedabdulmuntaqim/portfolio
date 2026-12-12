// Everything shown in the Featured Project section.
// Screenshot files live in /public/images/projects/velvet-space-connect/
// Set src/thumb to null for any screenshot you don't have yet – a placeholder is shown.

import {
  Bot, Brain, Calculator, CalendarCheck, Cloud, Cookie, FlaskConical, GitBranch, Lock,
  Mail, Route, ShieldCheck, ShieldHalf, Shield, User, Building2, Server,
} from 'lucide-react'

const img = (name) => `/images/projects/velvet-space-connect/${name}`

export const velvetSpaceConnect = {
  name: 'Velvet Space Connect',
  tagline: 'Discover Spaces. Connect People. Book Experiences.',
  type: 'Full-Stack Property Rental and Booking Marketplace',
  liveUrl: 'https://velvet-space-connect.vercel.app',
  githubUrl: 'https://github.com/mohammedabdulmuntaqim/velvet-space-connect',
  hostingNote:
    'The backend runs on a free plan, so the first request after a quiet period can take up to a minute.',

  cover: {
    light: img('home-light-cover.webp'),
    dark: img('home-dark-cover.webp'),
    alt: 'Velvet Space Connect home page with property search and category navigation',
  },

  overview: [
    'Velvet Space Connect is an Airbnb-like property marketplace that connects property owners with customers looking for accommodation.',
    'Users can explore different types of properties, search for suitable stays, send booking requests, and communicate with property owners. Property owners can publish and manage listings, while administrators manage platform activity and users.',
    'The application also includes AI-powered assistance for natural-language property searches and navigation.',
  ],

  categories: ['Trending', 'Villas', 'Farm Houses', 'Pool Houses', 'Rooms', 'Flats', 'PG Accommodation', 'Cabins', 'Shops'],

  features: [
    {
      id: 'customer',
      label: 'Customer',
      icon: User,
      items: [
        'Browse and search properties.',
        'Filter by location, property type, price, guests, bedrooms, ratings, amenities, and dates. Filters live in the URL, so any search can be shared.',
        'Send booking requests.',
        'Manage bookings.',
        'Add properties to favourites.',
        'Review completed stays.',
        'Receive notifications and emails.',
        'See the owner’s contact details (Call, WhatsApp, Email) only after a booking is confirmed.',
      ],
    },
    {
      id: 'owner',
      label: 'Property Owner',
      icon: Building2,
      items: [
        'Add new listings.',
        'Edit, hide, and delete listings.',
        'Upload up to 30 photos per listing.',
        'Manage booking requests.',
        'Accept or reject requests.',
        'View dashboard statistics and charts.',
      ],
    },
    {
      id: 'admin',
      label: 'Administrator',
      icon: Shield,
      items: [
        'Approve listings, or reject them with a reason.',
        'Remove listings.',
        'Suspend and reactivate accounts.',
        'Delete reviews.',
        'View analytics with six-month charts and top listings.',
        'Monitor platform activity through an activity feed.',
      ],
    },
    {
      id: 'ai',
      label: 'AI Features',
      icon: Bot,
      items: [
        'Text and voice assistant (voice works in Chrome and Edge).',
        'Navigate website pages using voice or text commands.',
        'Search properties using natural language, e.g. “villa in Hyderabad for 6 guests under 15000”.',
        'AI-generated property descriptions that the owner edits and approves before saving.',
        'Rule-based recommendations with a short AI explanation.',
      ],
    },
  ],

  stack: [
    { group: 'Frontend', items: ['React', 'Vite', 'React Router', 'Tailwind CSS', 'Context API + useReducer', 'React Hook Form', 'Zod', 'Axios'] },
    { group: 'Backend', items: ['Node.js', 'Express.js', 'Mongoose', 'Zod', 'JWT in HTTP-only cookies', 'bcryptjs', 'Helmet', 'Rate Limiting'] },
    { group: 'Database', items: ['MongoDB Atlas'] },
    { group: 'Services', items: ['Cloudinary', 'Brevo', 'Google Gemini'] },
    { group: 'Hosting', items: ['Vercel (frontend)', 'Render (backend API)'] },
    { group: 'Testing', items: ['Node.js Built-in Test Runner', 'Role-Based API Authorization Testing'] },
  ],

  highlights: [
    { icon: Cookie, title: 'Secure authentication', text: 'Login tokens are kept in HTTP-only, secure cookies, so browser JavaScript cannot read them.' },
    { icon: Lock, title: 'Refresh token handling', text: 'A short-lived access token plus a rotating refresh token that is stored hashed in the database.' },
    { icon: Calculator, title: 'Server-side pricing', text: 'The server calculates every booking price. A price sent from the browser is never trusted.' },
    { icon: CalendarCheck, title: 'Date & overlap validation', text: 'One overlap rule is checked when a request is made and again when the owner accepts it.' },
    { icon: ShieldHalf, title: 'Role-based access control', text: 'Customer, owner and admin permissions are checked on the server for every request.' },
    { icon: Route, title: 'Listing & booking workflows', text: 'Listings go through admin review. Bookings move from pending to confirmed, rejected or cancelled.' },
    { icon: ShieldCheck, title: 'Input validation with Zod', text: 'Every request is validated on the server before it reaches the database.' },
    { icon: Brain, title: 'AI output validation', text: 'AI responses are checked against a Zod schema, and the assistant can only open a fixed list of pages.' },
    { icon: Server, title: 'Secure API architecture', text: 'Helmet headers, strict CORS, rate limits, and a start-up check that stops the server if a secret is missing or weak.' },
    { icon: Cloud, title: 'Cloud image management', text: 'Listing photos are stored on Cloudinary and delivered in optimised sizes.' },
    { icon: Mail, title: 'Email integration', text: 'Brevo sends verification codes, password resets and booking updates.' },
    { icon: GitBranch, title: 'Deployment & cookies', text: 'Vercel forwards /api to the Render backend, so login cookies work in every browser, including Safari.' },
    { icon: FlaskConical, title: 'Automated testing', text: 'Unit tests with Node’s built-in test runner, plus a script that checks which role may call which API.' },
  ],

  screenshots: [
    { src: img('home-light.webp'), thumb: img('home-light-thumb.webp'), caption: 'Home page – Light mode', alt: 'Velvet Space Connect home page in light mode', device: 'desktop' },
    { src: img('property.webp'), thumb: img('property-thumb.webp'), caption: 'Property details', alt: 'Property details page with photos, price and booking panel', device: 'desktop' },
    { src: img('ai-search.webp'), thumb: img('ai-search-thumb.webp'), caption: 'AI search', alt: 'Natural-language search box on the home page', device: 'desktop' },
    { src: img('assistant.webp'), thumb: img('assistant-thumb.webp'), caption: 'AI assistant', alt: 'Velvet Assistant opening the Villas page from a text command', device: 'desktop' },
    { src: img('owner-dashboard.webp'), thumb: img('owner-dashboard-thumb.webp'), caption: 'Owner dashboard', alt: 'Owner dashboard with listing statistics and booking chart', device: 'desktop' },
    { src: img('admin-overview.webp'), thumb: img('admin-overview-thumb.webp'), caption: 'Admin dashboard', alt: 'Admin overview with platform statistics and six-month charts', device: 'desktop' },
    { src: img('mobile-home.webp'), thumb: img('mobile-home-thumb.webp'), caption: 'Mobile home page', alt: 'Velvet Space Connect home page on a mobile screen', device: 'mobile' },
    { src: img('home-dark.webp'), thumb: img('home-dark-thumb.webp'), caption: 'Home page – Dark mode', alt: 'Velvet Space Connect home page in dark mode', device: 'desktop' },
  ],
}
