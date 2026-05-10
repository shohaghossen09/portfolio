// ============================================
// Portfolio Data Layer - All Mock Data
// ============================================

export const siteConfig = {
  name: "Alexandre Moreau",
  shortName: "AM",
  title: "Creative Developer & Designer",
  description: "Crafting digital experiences at the intersection of design and technology. Based in Zurich, Switzerland.",
  email: "hello@alexandremoreau.com",
  phone: "+41 44 123 4567",
  location: "Zurich, Switzerland",
  photo: "/my-photo.png",
  photoOriginal: "/my-photo-original.jpg",
  social: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com",
    dribbble: "https://dribbble.com",
    behance: "https://behance.net",
    instagram: "https://instagram.com",
  },
};

export const navLinks = [
  { label: "Home", href: "home" },
  { label: "About", href: "about" },
  { label: "Services", href: "services" },
  { label: "Portfolio", href: "portfolio" },
  { label: "Products", href: "products" },
  { label: "Blog", href: "blog" },
  { label: "Contact", href: "contact" },
];

// Hero data
export const heroData = {
  headline: "Website & Graphic",
  headlineHighlight: "Designer",
  descriptionRight:
    "I am a creative developer and product designer. I provide website design and product design services that are fresh and minimalist, crafting premium digital experiences for forward-thinking brands.",
  email: "hello@alexandremoreau.com",
  quote: "I will help you make a design with creativity",
  ctaLabel: "Book A Call",
  ctaHref: "contact",
  followMeLabel: "Follow Me On",
};

// Stats
export const stats = [
  { value: 150, suffix: "+", label: "Projects Completed" },
  { value: 12, suffix: "+", label: "Years Experience" },
  { value: 85, suffix: "+", label: "Happy Clients" },
  { value: 25, suffix: "+", label: "Awards Won" },
];

// Skills
export const skills = [
  { name: "UI/UX Design", level: 95 },
  { name: "Frontend Development", level: 92 },
  { name: "React / Next.js", level: 90 },
  { name: "TypeScript", level: 88 },
  { name: "Figma / Design Systems", level: 93 },
  { name: "Node.js / Backend", level: 82 },
  { name: "Motion & Animation", level: 87 },
  { name: "Brand Strategy", level: 85 },
];

// Tools & Technologies
export const tools = [
  { name: "React", category: "Frontend" },
  { name: "Next.js", category: "Frontend" },
  { name: "TypeScript", category: "Language" },
  { name: "Tailwind CSS", category: "Styling" },
  { name: "Framer Motion", category: "Animation" },
  { name: "Figma", category: "Design" },
  { name: "Node.js", category: "Backend" },
  { name: "PostgreSQL", category: "Database" },
  { name: "Docker", category: "DevOps" },
  { name: "AWS", category: "Cloud" },
  { name: "Vercel", category: "Hosting" },
  { name: "Git", category: "Tools" },
  { name: "GraphQL", category: "API" },
  { name: "Prisma", category: "Database" },
  { name: "Vite", category: "Build" },
  { name: "Adobe CC", category: "Design" },
];

// Experience timeline
export const experience = [
  {
    year: "2023 — Present",
    role: "Lead Creative Developer",
    company: "Studio Nouveau, Zurich",
    description:
      "Leading a team of 8 developers in crafting premium digital experiences for luxury brands and high-end clients. Overseeing design systems, architecture decisions, and creative direction for web and mobile projects.",
  },
  {
    year: "2020 — 2023",
    role: "Senior UI/UX Designer & Developer",
    company: "Minimal AG, Basel",
    description:
      "Designed and developed award-winning web applications for Swiss fintech and healthcare companies. Introduced a component-based design system that reduced development time by 40% across all teams.",
  },
  {
    year: "2018 — 2020",
    role: "Frontend Developer",
    company: "PixelCraft Digital, Berlin",
    description:
      "Built responsive, performance-optimized web applications for e-commerce and SaaS clients. Collaborated closely with design teams to translate Figma prototypes into pixel-perfect implementations.",
  },
  {
    year: "2016 — 2018",
    role: "Junior Developer & Designer",
    company: "Creative Labs, Zurich",
    description:
      "Started my career combining design and development. Created landing pages, email templates, and contributed to various client projects while learning modern web technologies.",
  },
];

// Education
export const education = [
  {
    year: "2014 — 2016",
    degree: "M.Sc. Human-Computer Interaction",
    school: "ETH Zurich",
    description: "Specialized in interaction design, cognitive psychology, and user research methodologies.",
  },
  {
    year: "2011 — 2014",
    degree: "B.A. Visual Communication",
    school: "Zurich University of the Arts (ZHdK)",
    description: "Focused on typography, editorial design, and digital media design.",
  },
];

// Services
export const services = [
  {
    title: "Web Development",
    description:
      "Full-stack web development with cutting-edge technologies. I build performant, scalable, and beautifully crafted web applications using React, Next.js, and modern tooling that deliver exceptional user experiences.",
    icon: "code" as const,
    features: [
      "Custom Web Applications",
      "E-commerce Solutions",
      "Progressive Web Apps",
      "API Development & Integration",
    ],
  },
  {
    title: "UI/UX Design",
    description:
      "Human-centered design that drives results. From research and wireframing to high-fidelity prototypes and design systems, I create interfaces that users love and businesses depend on.",
    icon: "palette" as const,
    features: [
      "User Research & Strategy",
      "Wireframing & Prototyping",
      "Design Systems",
      "Usability Testing",
    ],
  },
  {
    title: "Brand Identity",
    description:
      "Comprehensive branding that tells your story. I craft visual identities, brand guidelines, and strategic positioning that resonate with your audience and set you apart from the competition.",
    icon: "sparkles" as const,
    features: [
      "Logo Design",
      "Visual Identity Systems",
      "Brand Guidelines",
      "Brand Strategy",
    ],
  },
  {
    title: "SEO & Performance",
    description:
      "Technical SEO and performance optimization that drives organic growth. I ensure your website ranks well, loads fast, and meets the highest standards of web performance and accessibility.",
    icon: "search" as const,
    features: [
      "Technical SEO Audit",
      "Performance Optimization",
      "Core Web Vitals",
      "Accessibility Compliance",
    ],
  },
  {
    title: "Mobile Development",
    description:
      "Native-quality mobile experiences with cross-platform efficiency. I build beautiful, responsive mobile applications using React Native that feel natural on both iOS and Android.",
    icon: "smartphone" as const,
    features: [
      "Cross-Platform Apps",
      "Native Performance",
      "Push Notifications",
      "Offline Support",
    ],
  },
  {
    title: "Consulting & Strategy",
    description:
      "Strategic digital consulting to guide your technology decisions. From architecture reviews to team mentoring, I help organizations build better digital products and stronger engineering cultures.",
    icon: "lightbulb" as const,
    features: [
      "Architecture Review",
      "Tech Stack Advisory",
      "Team Mentoring",
      "Digital Strategy",
    ],
  },
];

// Pricing
export const pricing = [
  {
    name: "Starter",
    price: "2,500",
    period: "per project",
    description: "Perfect for small businesses and personal projects",
    features: [
      "Single Page Website",
      "Responsive Design",
      "Basic SEO Setup",
      "Contact Form",
      "1 Round of Revisions",
      "2-Week Delivery",
    ],
    highlighted: false,
    cta: "Get Started",
  },
  {
    name: "Professional",
    price: "5,000",
    period: "per project",
    description: "Ideal for growing businesses and startups",
    features: [
      "Multi-Page Website",
      "Custom UI/UX Design",
      "Advanced Animations",
      "CMS Integration",
      "SEO Optimization",
      "3 Rounds of Revisions",
      "4-Week Delivery",
      "30-Day Support",
    ],
    highlighted: true,
    cta: "Most Popular",
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "contact for pricing",
    description: "For large-scale projects and organizations",
    features: [
      "Full-Stack Application",
      "Design System",
      "Custom Integrations",
      "Performance Audit",
      "Ongoing Maintenance",
      "Unlimited Revisions",
      "Priority Support",
      "Dedicated Project Manager",
    ],
    highlighted: false,
    cta: "Contact Me",
  },
];

// Process / Workflow
export const workflow = [
  {
    step: 1,
    title: "Discovery",
    description: "Understanding your goals, audience, and vision through in-depth research and collaborative workshops.",
  },
  {
    step: 2,
    title: "Strategy",
    description: "Defining the project scope, technical architecture, and design direction that aligns with your objectives.",
  },
  {
    step: 3,
    title: "Design",
    description: "Creating wireframes, prototypes, and high-fidelity designs with iterative feedback and refinement.",
  },
  {
    step: 4,
    title: "Development",
    description: "Building clean, performant code with modern technologies, following best practices and design systems.",
  },
  {
    step: 5,
    title: "Testing",
    description: "Comprehensive QA, cross-browser testing, performance optimization, and accessibility validation.",
  },
  {
    step: 6,
    title: "Launch",
    description: "Deploying to production with monitoring, documentation, and ongoing support to ensure long-term success.",
  },
];

// Portfolio projects
export const projects = [
  {
    id: "1",
    title: "Lumina Studio",
    category: "Web Design",
    tags: ["React", "Next.js", "GSAP", "Figma"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
    description:
      "A premium website for a luxury architecture studio in Geneva, featuring immersive 3D showcases, elegant animations, and a minimalist design language that reflects the studio's philosophy.",
    client: "Lumina Architecture",
    year: "2024",
    link: "#",
    github: "#",
    featured: true,
  },
  {
    id: "2",
    title: "Nexus Finance",
    category: "Web App",
    tags: ["React", "TypeScript", "PostgreSQL", "Chart.js"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
    description:
      "A comprehensive financial dashboard for a Swiss fintech startup, featuring real-time data visualization, portfolio tracking, and an intuitive user interface for complex financial data.",
    client: "Nexus AG",
    year: "2024",
    link: "#",
    github: "#",
    featured: true,
  },
  {
    id: "3",
    title: "Bloom Wellness",
    category: "Branding",
    tags: ["Brand Identity", "Figma", "Illustrator", "Packaging"],
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800&h=600&fit=crop",
    description:
      "Complete brand identity for a premium wellness brand, including logo design, packaging, web presence, and a cohesive visual system that communicates natural luxury.",
    client: "Bloom Wellness",
    year: "2023",
    link: "#",
    github: "#",
    featured: true,
  },
  {
    id: "4",
    title: "Alpine Retreat",
    category: "Web Design",
    tags: ["Next.js", "Tailwind", "Sanity CMS", "Vercel"],
    image: "https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?w=800&h=600&fit=crop",
    description:
      "An elegant website for a luxury hotel in the Swiss Alps, featuring seamless booking integration, immersive photography galleries, and a design that captures mountain serenity.",
    client: "Alpine Retreat Hotels",
    year: "2023",
    link: "#",
    github: "#",
    featured: false,
  },
  {
    id: "5",
    title: "Pulse Fitness",
    category: "Mobile App",
    tags: ["React Native", "TypeScript", "Node.js", "MongoDB"],
    image: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=800&h=600&fit=crop",
    description:
      "A cross-platform fitness tracking app with workout planning, progress analytics, social features, and an engaging UI that motivates users to achieve their fitness goals.",
    client: "Pulse Technologies",
    year: "2023",
    link: "#",
    github: "#",
    featured: false,
  },
  {
    id: "6",
    title: "Atelier Noir",
    category: "E-Commerce",
    tags: ["Shopify", "Liquid", "Custom Theme", "Payment API"],
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop",
    description:
      "A sophisticated e-commerce platform for a luxury fashion brand, with custom product configurators, editorial content integration, and a checkout experience that matches the brand's premium positioning.",
    client: "Atelier Noir",
    year: "2023",
    link: "#",
    github: "#",
    featured: false,
  },
];

export const projectCategories = [
  "All",
  "Web Design",
  "Web App",
  "Branding",
  "Mobile App",
  "E-Commerce",
];

// Products
export const products = [
  {
    id: "1",
    title: "Minimal UI Kit",
    category: "Design Template",
    price: "49",
    image: "https://images.unsplash.com/photo-1545235617-9465d2a55698?w=600&h=400&fit=crop",
    description:
      "A comprehensive UI component library with 200+ components built for modern web applications. Clean, minimal, and fully customizable.",
    features: ["200+ Components", "Figma & React", "Dark Mode", "Regular Updates"],
    rating: 4.9,
    reviews: 124,
    link: "#",
  },
  {
    id: "2",
    title: "SaaS Dashboard",
    category: "Web Template",
    price: "79",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
    description:
      "A complete admin dashboard template for SaaS products. Includes authentication, analytics, user management, and more.",
    features: ["50+ Pages", "React + Next.js", "Charts & Graphs", "Auth System"],
    rating: 4.8,
    reviews: 89,
    link: "#",
  },
  {
    id: "3",
    title: "Portfolio Template",
    category: "Web Template",
    price: "39",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
    description:
      "An elegant portfolio template for creatives and developers. Features smooth animations, project showcases, and a blog section.",
    features: ["10+ Sections", "Smooth Animations", "Blog Built-in", "SEO Optimized"],
    rating: 4.9,
    reviews: 156,
    link: "#",
  },
  {
    id: "4",
    title: "Icon Pack Pro",
    category: "Design Asset",
    price: "29",
    image: "https://images.unsplash.com/photo-1558655146-d09347e92766?w=600&h=400&fit=crop",
    description:
      "A premium collection of 1000+ minimal icons for web and mobile projects. Available in SVG, Figma, and React component formats.",
    features: ["1000+ Icons", "SVG & Figma", "React Components", "Commercial License"],
    rating: 4.7,
    reviews: 203,
    link: "#",
  },
  {
    id: "5",
    title: "Next.js Starter",
    category: "Developer Tool",
    price: "0",
    image: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=600&h=400&fit=crop",
    description:
      "A production-ready Next.js starter template with TypeScript, Tailwind CSS, authentication, database, and deployment configured out of the box.",
    features: ["TypeScript", "Auth System", "Database", "CI/CD Config"],
    rating: 4.8,
    reviews: 312,
    link: "#",
  },
  {
    id: "6",
    title: "Brand Identity Pack",
    category: "Design Asset",
    price: "59",
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=600&h=400&fit=crop",
    description:
      "Complete brand identity templates including logo variations, business cards, letterheads, social media kits, and brand guidelines.",
    features: ["Logo Templates", "Business Cards", "Social Media Kit", "Brand Guide"],
    rating: 4.6,
    reviews: 78,
    link: "#",
  },
];

// Blog posts
export const blogPosts = [
  {
    id: "1",
    title: "The Art of Minimalist Web Design in 2024",
    excerpt:
      "Exploring the principles of minimalist design and how stripping away the unnecessary creates more impactful, user-focused digital experiences.",
    category: "Design",
    date: "2024-12-15",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1545235617-9465d2a55698?w=800&h=450&fit=crop",
    featured: true,
    tags: ["Design", "UI/UX", "Minimalism"],
  },
  {
    id: "2",
    title: "Building Performant React Applications at Scale",
    excerpt:
      "Practical strategies for optimizing React applications, from code splitting and lazy loading to effective state management patterns.",
    category: "Development",
    date: "2024-11-28",
    readTime: "12 min read",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=450&fit=crop",
    featured: false,
    tags: ["React", "Performance", "TypeScript"],
  },
  {
    id: "3",
    title: "Design Systems: From Concept to Implementation",
    excerpt:
      "A comprehensive guide to building and maintaining design systems that scale across teams and products while maintaining consistency.",
    category: "Design",
    date: "2024-11-10",
    readTime: "10 min read",
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800&h=450&fit=crop",
    featured: false,
    tags: ["Design Systems", "Figma", "Components"],
  },
  {
    id: "4",
    title: "The Future of Web Typography",
    excerpt:
      "How variable fonts, modern CSS features, and thoughtful type choices are reshaping the visual language of the web.",
    category: "Typography",
    date: "2024-10-22",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&h=450&fit=crop",
    featured: false,
    tags: ["Typography", "CSS", "Web Design"],
  },
  {
    id: "5",
    title: "Motion Design Principles for Web Interfaces",
    excerpt:
      "Understanding how purposeful animation enhances user experience, guides attention, and creates delightful interactions in modern web applications.",
    category: "Animation",
    date: "2024-10-05",
    readTime: "9 min read",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&h=450&fit=crop",
    featured: false,
    tags: ["Animation", "UX", "Framer Motion"],
  },
  {
    id: "6",
    title: "Color Theory for Digital Designers",
    excerpt:
      "A deep dive into color psychology, accessible palettes, and how strategic color choices can elevate your digital designs.",
    category: "Design",
    date: "2024-09-18",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&h=450&fit=crop",
    featured: false,
    tags: ["Color", "Design", "Accessibility"],
  },
];

// Testimonials
export const testimonials = [
  {
    id: "1",
    name: "Sophie Laurent",
    role: "CEO, Lumina Architecture",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face",
    content:
      "Alexandre transformed our online presence completely. The website he designed perfectly captures our architectural philosophy and has significantly increased our client inquiries. His attention to detail and creative vision are truly exceptional.",
    rating: 5,
  },
  {
    id: "2",
    name: "Marcus Chen",
    role: "CTO, Nexus AG",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
    content:
      "Working with Alexandre was a game-changer for our product. He brought both technical excellence and design sensibility that elevated our dashboard from functional to delightful. The code quality and documentation were outstanding.",
    rating: 5,
  },
  {
    id: "3",
    name: "Elena Rossi",
    role: "Founder, Bloom Wellness",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
    content:
      "Alexandre created a brand identity that truly represents our values and resonates with our customers. Every touchpoint, from packaging to web, feels cohesive and premium. He understood our vision from the very first meeting.",
    rating: 5,
  },
  {
    id: "4",
    name: "David Keller",
    role: "Director, Alpine Retreat Hotels",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
    content:
      "The website Alexandre built for us drives 40% of our bookings now. The user experience is seamless, the design captures the beauty of our locations, and the booking integration works flawlessly. Highly recommend his services.",
    rating: 5,
  },
  {
    id: "5",
    name: "Anna Müller",
    role: "Product Manager, Pulse Technologies",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=face",
    content:
      "Our fitness app went from concept to App Store in record time, thanks to Alexandre's full-stack expertise and design skills. Users love the interface and we've maintained a 4.8-star rating since launch.",
    rating: 5,
  },
];

// Client logos / Collaborations
export const clients = [
  "ETH Zurich",
  "Swisscom",
  "UBS",
  "Nestlé",
  "Roche",
  "ABB",
  "Novartis",
  "Julius Baer",
];

// Awards
export const awards = [
  { title: "Awwwards Site of the Day", year: "2024", organization: "Awwwards" },
  { title: "CSS Design Awards - Best UI", year: "2023", organization: "CSSDA" },
  { title: "FWA of the Month", year: "2023", organization: "FWA" },
  { title: "Behance Featured Project", year: "2023", organization: "Behance" },
  { title: "Webby Awards Nominee", year: "2022", organization: "Webby Awards" },
  { title: "Swiss Design Awards", year: "2022", organization: "Swiss Design" },
];

// FAQ items
export const faqItems = [
  {
    question: "What is your typical project process?",
    answer:
      "My process follows a structured six-phase approach: Discovery, Strategy, Design, Development, Testing, and Launch. Each phase includes clear deliverables and regular check-ins to ensure we stay aligned. I believe in transparent communication and collaborative decision-making throughout the entire project lifecycle.",
  },
  {
    question: "How long does a typical project take?",
    answer:
      "Project timelines vary based on scope and complexity. A single-page website typically takes 2-3 weeks, a multi-page website 4-6 weeks, and a full web application 8-12 weeks. During our initial consultation, I'll provide a detailed timeline based on your specific requirements and project goals.",
  },
  {
    question: "Do you offer ongoing maintenance and support?",
    answer:
      "Yes, I offer flexible maintenance packages that include regular updates, security patches, performance monitoring, and technical support. I believe in building long-term partnerships and ensuring your digital products continue to perform optimally long after launch. Custom support plans are available based on your needs.",
  },
  {
    question: "What technologies do you specialize in?",
    answer:
      "My primary tech stack includes React, Next.js, TypeScript, Tailwind CSS, Node.js, and PostgreSQL. For design, I work extensively with Figma. I also have experience with various cloud platforms (AWS, Vercel), databases, and DevOps tools. I choose technologies based on what best serves each project's unique requirements.",
  },
  {
    question: "Can you work with my existing team?",
    answer:
      "Absolutely. I frequently collaborate with in-house teams, agencies, and freelancers. I can integrate into your existing workflow, whether that involves daily standups, design reviews, or async communication. I'm comfortable with various project management tools and methodologies including Agile and Scrum.",
  },
  {
    question: "What is your pricing structure?",
    answer:
      "I offer both project-based and retainer pricing. Project-based pricing is determined after a detailed discovery phase where we define scope, deliverables, and timeline. Retainer arrangements are available for ongoing work. I provide transparent proposals with no hidden costs, and I'm happy to discuss options that fit your budget.",
  },
];

// Blog categories
export const blogCategories = [
  "All",
  "Design",
  "Development",
  "Typography",
  "Animation",
  "Branding",
];

// Marquee text
export const marqueeText =
  "UI/UX Design \u2022 Web Development \u2022 Brand Identity \u2022 Creative Direction \u2022 Interactive Experiences \u2022 ";
