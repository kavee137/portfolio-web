import type { SkillCategory } from '@/types/portfolio';

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    key: 'WEB',
    label: 'Web & Frontend Development',
    summary: 'Modern, responsive web interfaces built for clarity, speed, and maintainability.',
    items: [
      { name: 'React.js', role: 'Component Architecture' },
      { name: 'Next.js', role: 'Full-Stack React Framework' },
      { name: 'Tailwind CSS', role: 'Utility-First Design Systems' },
      { name: 'NativeWind', role: 'Tailwind for React Native' },
    ],
  },
  {
    key: 'MOBILE',
    label: 'Mobile App Development',
    summary: 'Cross-platform iOS & Android applications published to Google Play.',
    items: [
      { name: 'React Native', role: 'Cross-Platform Mobile' },
      { name: 'Expo', role: 'Universal App Runtime' },
      { name: 'Expo EAS', role: 'Cloud Builds & Releases' },
      { name: 'Android Studio', role: 'Android Tooling & Emulation' },
      { name: 'Xcode', role: 'iOS Builds & Simulators' },
    ],
  },
  {
    key: 'LANGUAGES',
    label: 'Programming Languages',
    summary: 'Strong typed foundations across frontend, mobile, and data querying.',
    items: [
      { name: 'TypeScript', role: 'Strict Type Safety' },
      { name: 'JavaScript', role: 'Modern ES2023+' },
      { name: 'Java', role: 'Object-Oriented Systems' },
      { name: 'SQL', role: 'Relational Data Queries' },
      { name: 'HTML5 & CSS3', role: 'Semantic Markup & Layout' },
    ],
  },
  {
    key: 'STATE_CLOUD',
    label: 'State, Cloud & Services',
    summary: 'Predictable client state, real-time sync, cloud services, and monetization.',
    items: [
      { name: 'Redux', role: 'Global State Management' },
      { name: 'React Context API', role: 'Scoped State & Providers' },
      { name: 'API Integration', role: 'REST & Real-Time Feeds' },
      { name: 'Firebase', role: 'Auth & Realtime Sync' },
      { name: 'Google Cloud (GCP)', role: 'Cloud Infrastructure & APIs' },
      { name: 'Google AdMob', role: 'Mobile Monetization' },
    ],
  },
  {
    key: 'MOTION_DESIGN',
    label: 'UI/UX & Motion Engineering',
    summary: 'Usability-focused interface craft paired with smooth 60fps animations.',
    items: [
      { name: 'UI/UX & Mobile Design', role: 'Figma & Interface Craft' },
      { name: 'Responsive Design', role: 'Desktop, Tablet & Mobile' },
      { name: 'GSAP & ScrollTrigger', role: 'Scroll Choreography' },
      { name: 'Framer Motion', role: 'Declarative Transitions' },
      { name: 'Lenis', role: 'Smooth Scroll Physics' },
    ],
  },
  {
    key: 'TOOLS',
    label: 'Tools & Platforms',
    summary: 'End-to-end delivery from source control to Google Play Console publishing.',
    items: [
      { name: 'Git & GitHub', role: 'Version Control & Workflows' },
      { name: 'Google Play Console', role: 'App Releases & Analytics' },
      { name: 'Vite', role: 'Fast Frontend Bundling' },
      { name: 'macOS & Windows', role: 'Cross-OS Dev Environments' },
    ],
  },
];

export const MARQUEE_TECHNOLOGIES: string[] = [
  'React Native',
  'Expo',
  'Expo EAS',
  'React.js',
  'Next.js',
  'TypeScript',
  'JavaScript',
  'Tailwind CSS',
  'NativeWind',
  'Redux',
  'Firebase',
  'Google Cloud Platform',
  'GSAP',
  'Framer Motion',
  'Lenis',
  'Google Play Console',
  'Figma',
];
