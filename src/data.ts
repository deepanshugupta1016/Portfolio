import { NavItem, Experience, SkillCategory, Project, Education, Certification, Achievement } from './types';

export const PERSONAL_INFO = {
  name: "Deepanshu Gupta",
  title: "Website Designer",
  shortTitle: "Website Designer",
  summary: "I am a passionate Website Designer and Web Developer with practical experience in designing responsive websites, developing dynamic web applications, and building e-commerce platforms. I have strong knowledge of WordPress, PHP, Python (Django), HTML5, CSS3, JavaScript, and MySQL. I enjoy creating user-friendly, SEO-optimized, and high-performance websites while continuously learning new technologies.",
  email: "deepanshugupta1016@gmail.com",
  phone: "+91 80775 57338",
  location: "Udaipur, Rajasthan, India",
  linkedin: "https://www.linkedin.com/in/deepanshu-gupta-572ba22a5",
  github: "https://github.com/deepanshugupta1016",
  profileImage: "https://rose-certain-crow-158.mypinata.cloud/ipfs/bafybeigaisam7eh6kj3sm44fjm5dlkpamj3jtlvsa7b3peoa4efjiockoi",
  resumeUrl: "https://drive.google.com/file/d/1NdzB8SqOgxSix5_KBD2zVJkKGaJ5Z637/view?usp=sharing",
  heroTitles: [
    "Website Designer"
  ]
};

export const NAV_ITEMS: NavItem[] = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" }
];

export const STATS = [
  { label: "Years Experience", value: "1.5+" },
  { label: "Completed Projects", value: "10+" },
  { label: "Core Technologies", value: "10+" },
  { label: "Happy Clients", value: "100%" }
];

export const WORK_EXPERIENCE: Experience[] = [
  {
    role: "Website Designer",
    company: "Chelson Gordon Consultancy",
    period: "2025 – Present",
    current: true,
    responsibilities: [
      "Designed responsive business websites tailored to modern design standards.",
      "Maintained existing client websites ensuring maximum uptime and security.",
      "Improved website performance and implemented robust SEO strategies.",
      "Optimized layouts and streamlined overall user experience (UI/UX).",
      "Performed rigorous website testing across desktop and mobile browsers.",
      "Worked closely with clients to understand and execute custom design requirements.",
      "Created visually appealing, conversion-focused, and mobile-friendly websites."
    ],
    technologies: ["WordPress", "HTML5", "CSS3", "JavaScript", "PHP"]
  },
  {
    role: "Software Development Intern",
    company: "TechWondoe India Pvt Ltd",
    period: "2024",
    current: false,
    responsibilities: [
      "Developed reliable desktop applications using Python.",
      "Built interactive graphical user interface (GUI) applications using Tkinter.",
      "Improved application usability and workflow efficiency.",
      "Collaborated proactively with agile development teams.",
      "Debugged, tested, and documented software features for smooth deployments."
    ],
    technologies: ["Python", "Tkinter"]
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: "Programming",
    skills: [
      { name: "Python", level: 90 },
      { name: "PHP", level: 85 },
      { name: "JavaScript (ES6)", level: 88 },
      { name: "SQL", level: 82 }
    ]
  },
  {
    category: "Frontend",
    skills: [
      { name: "HTML5", level: 95 },
      { name: "CSS3", level: 92 },
      { name: "Bootstrap 5", level: 90 },
      { name: "Tailwind CSS", level: 88 }
    ]
  },
  {
    category: "Backend & CMS",
    skills: [
      { name: "Django (Python)", level: 86 },
      { name: "Core PHP Applications", level: 88 },
      { name: "WordPress Customization", level: 94 },
      { name: "Advanced Custom Fields (ACF)", level: 90 }
    ]
  },
  {
    category: "Database & Optimization",
    skills: [
      { name: "MySQL", level: 85 },
      { name: "Responsive Web Design", level: 96 },
      { name: "Website Optimization", level: 90 },
      { name: "Technical & On-Page SEO", level: 88 },
      { name: "Cross-browser Compatibility", level: 92 },
      { name: "UI/UX Design Principles", level: 85 }
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    title: "Online Shoe Store",
    category: "E-Commerce",
    description: "A complete e-commerce website built using PHP and MySQL with a responsive Bootstrap interface. Designed for seamless shopping, secure checkouts, and effortless administrative store management.",
    features: [
      "Secure User Authentication & Login System",
      "Dynamic Product Listing with Categories & Filters",
      "Interactive Shopping Cart & Price Calculation",
      "Comprehensive Admin Panel for Inventory Control",
      "Streamlined Order Management & Status Tracking"
    ],
    technologies: ["HTML5", "Bootstrap", "JavaScript", "PHP", "MySQL"],
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
    githubUrl: "https://github.com/deepanshugupta/online-shoe-store",
    liveUrl: "https://demo-shoestore.example.com"
  },
  {
    title: "Charity Home Website",
    category: "Non-Profit / Web",
    description: "A compassionate charity website developed using PHP and MySQL with responsive pages and a clean, accessible user interface. Built to highlight causes, accept volunteer applications, and drive community awareness.",
    features: [
      "Responsive Multi-page Layout with Clean UI",
      "Dynamic Cause & Donation Showcase",
      "Volunteer Signup & Contact Portal",
      "Optimized Fast Loading Images & SEO Structure",
      "Cross-browser Tested & Mobile Friendly"
    ],
    technologies: ["PHP", "MySQL", "HTML5", "CSS3", "JavaScript"],
    image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=800&q=80",
    githubUrl: "https://github.com/deepanshugupta/charity-home",
    liveUrl: "https://demo-charityhome.example.com"
  }
];

export const EDUCATION_LIST: Education[] = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "Amity University, Jaipur",
    period: "2023 – 2025",
    description: "Specialized in Advanced Web Application Development, Database Systems, Software Engineering, and Python Django Frameworks."
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Amity University, Jaipur",
    period: "2020 – 2023",
    description: "Completed comprehensive foundation in Computer Science, PHP programming, Web Designing, Data Structures, and Relational Databases."
  }
];

export const CERTIFICATIONS: Certification[] = [
  {
    title: "Python Professional Course",
    issuer: "DD Informatics"
  },
  {
    title: "Core Python Certification",
    issuer: "DD Informatics"
  },
  {
    title: "PHP & MySQL Training",
    issuer: "Spoken Tutorial (IIT Bombay)"
  }
];

export const WORKSHOPS = [
  {
    title: "Faculty Development Program on Generative AI",
    type: "Workshop & Seminar",
    description: "Explored modern Generative AI tooling, prompt engineering, and AI integrations in modern software development."
  },
  {
    title: "Managing the Millennials Workshop",
    type: "Leadership & Seminar",
    description: "Gained insights into modern workplace collaboration, agile communication strategies, and team management dynamics."
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    title: "2nd Prize in Valorant Competition",
    category: "Esports & Teamwork",
    icon: "Trophy"
  },
  {
    title: "Participated in Techno Quiz",
    category: "Technical Competition",
    icon: "Award"
  },
  {
    title: "Volunteered at Odyssey Event",
    category: "College Cultural Fest",
    icon: "HeartHandshake"
  },
  {
    title: "Volunteered for Institution's Innovation Council",
    category: "Innovation & Leadership",
    icon: "Lightbulb"
  }
];
