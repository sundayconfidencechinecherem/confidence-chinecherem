// app/lib/data.ts
export const personalInfo = {
  name: 'Confidence Chinecherem',
  title: 'Software Engineer',
  specialty: 'Web Accessibility',
  currentRole: 'Blockwave Software',
  location: 'Nigeria',
  email: 'dev.confidencechinecherem@gmail.com',
  calendly: 'https://calendly.com/sconfidencechinecherem',
  github: 'https://github.com/sundayconfidencechinecherem',
  linkedin: 'https://linkedin.com/in/sconfidencechinecherem',
  website: 'https://confidencechinecherem.com',
};

export const navigation = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'blog', label: 'Blog' },
];

export const hero = {
  greeting: "Hi, my name is",
  oneLiner:
    "I build scalable web applications and digital products that solve real-world problems.",

  companyName: "Blockwave Software",
  companyLink: "https://blockwavesoftware.com",

  descriptionBefore:
    "I'm focused on building accessible, high-performance solutions for startups, professionals, and growing businesses. Currently at ",

  descriptionAfter:
    ", where I transform business vision into robust applications that drive measurable results.",

  focus: "Accessibility · Performance · Scalability",
};


export const about = {
  greeting: "I'm Confidence Chinecherem",
  title: "Software Engineer",
  specialty: "Web Accessibility & Full-Stack Development",
  
  oneLiner:
    "I build full-stack web applications and digital products that solve real-world problems for startups, professionals, and growing businesses.",

  companyName: "Blockwave Software",
  companyLink: "https://blockwavesoftware.com",

  descriptionBefore:
    "I'm focused on building accessible, high-performance solutions that work for everyone. Currently at ",

  descriptionAfter:
    ", I lead full-stack development for Nigerian SMBs—translating business needs into accessible, performant web applications using Next.js, TypeScript, and modern CSS.",

  education: {
    university: "Enugu State University of Science and Technology (ESUT)",
    universityLink: "https://www.esut.edu.ng/",
    program: "Postgraduate Diploma in Computer Science",
    bootcamps: [
      { name: "Codetrain Africa Ghana", link: "https://codetrainafrica.com" },
      { name: "ALX ProDev Software Engineering", link: "https://www.alxafrica.com/software-engineering/" }
    ]
  },

  projects: [
    { name: "Excellent Property", type: "real estate platform", link: "https://alx-listing-app-deployed-1521549.vercel.app/" },
    { name: "Craveo", type: "food ordering system", link: "https://craveo-pi.vercel.app" },
    { name: "Blockwave Software", type: "company", link: "https://blockwavesoftware.com" }
  ],

  focus: "Accessibility · Performance · Scalability · Security",
};

export const experience = [
  {
    company: 'Blockwave Software',
    role: 'Lead Software Engineer',
    period: '2025 — Present',
    description: [
      'Lead the architectural design and development of full-stack web applications for  SMBs, establishing technical standards and development workflows that ensure scalability, security, and maintainability.',
      'Architect end-to-end solutions using Next.js, TypeScript, and Node.js—translating complex business requirements into production-ready applications that drive measurable growth for clients.',
      'Oversee the entire development lifecycle from system design and database architecture to deployment and performance optimization, ensuring 90+ Lighthouse scores across all projects.'
    ],
  },
   {
    company: 'Tech Startup',
    role: 'Full-Stack Engineer',
    period: '2025 — 2026',
    description: [
      'Created Craveo, a social media application for food enthusiasts—building responsive interfaces that let users discover, share, and review dishes in an engaging community platform.',
      'Developed dynamic user interfaces with React, Redux, and Tailwind CSS, implementing complex features like user authentication, real-time feeds, and interactive rating systems.',
    
      'I employ the MoSCoW method for precise prioritization and Atomic Design for creating maintainable, future-proof component ecosystems.',
    ],
  },
  {
    company: 'Freelance',
    role: 'Full Stack Developer',
    period: '2023 — 2024',
    description: [
      'Delivered custom web applications for professionals and SMBs across different  sectors—guiding each project from concept to successful launch.',
      'Managed complete project lifecycle independently: requirements gathering → system architecture → UI/UX design → development → testing & deployment.',
      'Transformed client visions into technical specifications, delivering solutions that solved real business problems while maintaining clean, maintainable codebases.',
    ],
  },
 
  {
    company: 'School',
    role: 'Student Software Developer',
    period: '2021 — 2023',
    description: [
      'Built full-stack web applications that solved real-world problems for individuals and local businesses—creating solutions that enhanced existing workflows and addressed specific user needs.',
      'Developed applications that reached beyond the classroom, @Youthfarms working directly with end-users to understand their challenges and deliver practical, user-centered solutions.',
      'Collaborated on team projects using Git and GitHub workflow, mastering version control and professional development practices while delivering complex academic projects.',
    ],
  },
];

export const projects = [
    {
    title: 'Craveo',
    description: 'Craveo is a highly engaging, food-focused social media platform that connects users through sharing, discovering, and interacting with culinary content in real-time. Users can create posts, follow trends, like, comment, and build a community around food experiences.',
    category: 'api',
    featured: true,
    stars: '72',
    image: '/images/craveo.png',
    imageAlt: 'Craveo social media platform interface for food enthusiasts',
    stack: ['Next.js', 'React', 'TypeScript', 'Node.js', 'Apollo Server', 'GraphQL', 'MongoDB', 'Tailwind CSS'],
    points: [
      'Engineered scalable GraphQL APIs with Apollo Server and Express.js, enabling efficient data fetching and reducing over-fetching by 60% compared to REST architecture',
      'Implemented real-time interactions with GraphQL subscriptions for live feeds, comments, and notifications—creating an engaging, dynamic community experience',
      'Built robust authentication, authorization, and data validation layers ensuring secure user engagement and content moderation at scale',
      'Designed for cross-platform delivery (web, mobile, PWA) with a responsive, accessible interface optimized for performance across all devices',
    ],
    github: 'https://github.com/sundayconfidencechinecherem/craveo',
    live: 'https://craveo-pi.vercel.app/',
    details: {
      overview: 'Craveo is a food-focused social media platform where users share, discover, and engage with culinary content in real-time—building communities around their passion for food.',
      problem: 'Food lovers lack a dedicated social space to share and discover culinary content. Existing platforms are either too general (diluting food content) or lack real-time engagement features. Investors need a platform with clear monetization potential through partnerships with restaurants, food brands, and influencers.',
      solution: 'I built a dedicated food social platform with real-time GraphQL APIs that deliver instant engagement through likes, comments, and notifications. The architecture scales horizontally to handle viral content spikes, while the modular design enables rapid feature additions like sponsored posts, brand partnerships, and premium subscriptions—creating multiple revenue streams.'
    }
  },
  {
    title: 'Excellent Property',
    description: 'A modern, mobile-first real estate platform that makes property discovery fast, intuitive, and accessible. Users can browse global listings, view key property details, and navigate seamlessly across devices.',
    category: 'web',
    featured: true,
    stars: '45',
    image: '/images/excellent-property.png',
    imageAlt: 'Excellent Property real estate platform screenshot',
    stack: ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'Node.js', 'MongoDB'],
    points: [
      'Architected responsive UI with Next.js 14 and TypeScript, achieving 95+ Lighthouse scores through optimized performance and accessibility-first development',
      'Designed component ecosystem using Atomic Design principles for long-term maintainability and rapid feature iteration',
      'Implemented WCAG 2.1 AA accessibility standards with full keyboard navigation and screen reader compatibility, making property discovery inclusive for all users',
    ],
    github: 'https://github.com/sundayconfidencechinecherem/excellent-property',
    live: 'https://alx-listing-app-deployed-1521549.vercel.app/',
    details: {
      overview: 'Excellent Property is a modern real estate discovery platform designed to make property browsing fast, intuitive, and accessible for everyone—from first-time renters to luxury home buyers.',
      problem: 'Real estate platforms often suffer from poor accessibility, slow performance, and complex interfaces that frustrate users. People with disabilities face significant barriers when searching for properties, and agents struggle with inefficient workflows that waste time and miss opportunities.',
      solution: 'I built a mobile-first platform using Next.js 14 that achieves 95+ Lighthouse scores through optimized performance and accessibility-first development. The intuitive component system, designed with Atomic Design principles, makes property discovery seamless while ensuring WCAG 2.1 AA compliance throughout the entire user journey.'
    }
  },

  {
    title: 'Coffee Shop',
    description: 'A cross-platform mobile e-commerce application for coffee lovers—enabling users to browse, customize, and order premium coffee for delivery in real-time.',
    category: 'mobile',
    featured: true,
    stars: '42',
    image: '/images/coffee-shop.png',
    imageAlt: 'Coffee Shop mobile app interface showing coffee products and order tracking',
    stack: ['React Native', 'Expo', 'TypeScript', 'Expo Router', 'Context API', 'AsyncStorage'],
    points: [
      'Built complete mobile e-commerce experience with React Native and Expo, supporting iOS, Android, and web platforms from a single codebase—reducing development time by 40%',
      'Implemented real-time order tracking with visual progress indicators and push notifications, creating a transparent and reassuring customer experience from order to delivery',
      'Engineered persistent shopping cart with AsyncStorage and intuitive product catalog with category filtering, detailed product views, and customization options that increase average order value',
    ],
    github: 'https://github.com/sundayconfidencechinecherem/alx-coffee-shop-app',
    live: 'https://x.com/eldeecodes/status/2015156926397452562?s=20',
    details: {
      overview: 'Coffee Shop is a mobile e-commerce application that transforms coffee cravings into seamless delivery experiences—letting users browse, customize, and track premium coffee orders in real-time across iOS, Android, and web.',
      problem: 'Coffee lovers want the convenience of ordering their favorite brews from anywhere, but existing solutions lack real-time tracking, intuitive interfaces, or consistent experiences across devices. Small coffee businesses need accessible mobile commerce solutions that don\'t require massive development investments to compete with larger chains.',
      solution: 'I built a cross-platform mobile application using React Native and Expo that delivers a seamless shopping experience. The app features real-time order tracking with progress visualization, persistent shopping cart, instant push notifications, and a clean, intuitive interface optimized for coffee discovery and purchase—all from a single codebase that reduces development costs by 40%.'
    }
  },
];

export const contact = {
  email: 'dev.confidencechinecherem@gmail.com',
  calendly: 'https://calendly.com/sconfidencechinecherem/30min',
  social: [
    { name: 'GitHub', url: 'https://github.com/sundayconfidencechinecherem'},
    { name: 'LinkedIn', url: 'https://linkedin.com/in/confidencechinecherem'},
    { name: 'Twitter', url: 'https://x.com/scchinecherem'},
    { name: 'Calendly', url: 'https://calendly.com/sconfidencechinecherem/30min' },
  ],
};

export const skills = {
  development: [
    'React', 'React Native', 'Next.js', 'TypeScript',
    'JavaScript (ES6+)', 'Node.js', 'PWA', 'MongoDB',
    'Firebase', 'Express.js', 'Redux', 'Tailwind CSS',
    'REST API', 'GraphQL', 'Vite', 'Webpack', 'Python',
    'Bootstrap', 'SCSS', 'HTML5', 'Keyboard Navigation',
  ],
  tools: [
    'VS Code', 'Figma', 'Git', 'GitHub', 'GitLab',
    'Postman', 'Vercel', 'Netlify', 'NPM', 'Yarn',
    'Google Cloud', 'AWS', 'Docker', 'Screen Readers',
    'Accessibility DevTools', 'Lighthouse',
  ],
};