// Section Z positions in 3D world space
export const SECTION_POSITIONS = {
  HERO: 0,
  ABOUT: -25,
  PROJECTS: -50,
  SKILLS: -75,
  EXPERIENCE: -100,
  CERTIFICATIONS: -125,
  PROFILES: -150,
  EDUCATION: -175,
  BLOG: -200,
  CONTACT: -225,
} as const;

export const SECTION_NAMES = [
  'Hero',
  'About',
  'Projects',
  'Skills',
  'Experience',
  'Certifications',
  'Profiles',
  'Education',
  'Blog',
  'Contact',
];

export const SECTION_KEYS = Object.keys(SECTION_POSITIONS) as (keyof typeof SECTION_POSITIONS)[];

// Color palette
export const COLORS = {
  void: '#000000',
  electricIndigo: '#4444ff',
  deepPurple: '#8844ff',
  neonTeal: '#00ffcc',
  cosmicWhite: '#ffffff',
  nebulaGray: '#aaaaaa',
  starGold: '#ffcc44',
  alertRed: '#ff4444',
  warmAmber: '#ffaa44',

  // Section accents
  hero: '#4444ff',
  about: '#8844ff',
  projects: '#00ffcc',
  skills: '#4444ff',
  experience: '#ffaa44',
  certifications: '#ffcc44',
  profiles: '#ffffff',
  education: '#8844ff',
  blog: '#00ffcc',
  contact: '#ff6644',
};

// API configuration
export const GITHUB_USERNAME = 'Devansh1974';
export const LEETCODE_USERNAME = 'devansh1974';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/devanshsingh2006/';
export const GITHUB_URL = 'https://github.com/Devansh1974';
export const CONTACT_EMAIL = 'devanshsingh1974@gmail.com';

// Lighting config
export const LIGHTS = {
  ambient: { intensity: 0.3, color: '#ffffff' },
  point1: { position: [-10, 10, -5] as [number, number, number], color: '#4444ff', intensity: 2 },
  point2: { position: [10, -5, -5] as [number, number, number], color: '#8844ff', intensity: 2 },
  point3: { position: [0, 0, 10] as [number, number, number], color: '#ffffff', intensity: 0.5 },
};

// Physics config
export const PHYSICS = {
  gravity: [0, -0.5, 0] as [number, number, number],
  cursorRadius: 3,
  attractForce: 0.5,
  repelForce: 0.8,
};

// Post-processing config
export const POST_PROCESSING = {
  bloom: { intensity: 0.8, luminanceThreshold: 0.2, luminanceSmoothing: 0.9 },
  dof: { focusDistance: 0.02, focalLength: 0.03, bokehScale: 3 },
  ca: { offset: [0.0005, 0.0005] as [number, number] },
  noise: { opacity: 0.03 },
  vignette: { offset: 0.3, darkness: 0.8 },
};

// Category colors for skills
export const SKILL_CATEGORY_COLORS: Record<string, string> = {
  Languages: '#4444ff',
  Frontend: '#8844ff',
  Backend: '#00ffcc',
  Databases: '#ff8844',
  'DevOps & Cloud': '#44aaff',
  Tools: '#ffaa44',
};

// Scroll config
export const SCROLL_PAGES = 10;
export const SCROLL_DAMPING = 0.3;

// Animation timing
export const ANIMATION = {
  sectionTransition: 1.2,
  cardHover: 0.3,
  cardClick: 0.6,
  typewriterDelay: 50,
  orbitSpeed: 0.5,
};
