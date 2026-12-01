import type {
  AdditionalExperienceItem,
  ExperienceItem,
  ServiceItem,
} from '@/types/portfolio';

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'port-city-bpo',
    order: '01',
    statusLabel: 'Current Role',
    role: 'Associate Frontend Developer',
    company: 'Port City BPO Pvt Ltd',
    location: 'Colombo, Sri Lanka • On-site',
    period: 'Sep 2026 – Present',
    responsibilities: [
      'Develop and maintain web applications with Next.js and React',
      'Develop and maintain mobile applications with React Native and Expo',
      'Focus on responsive UI, smooth user experiences and efficient application performance',
    ],
    stack: ['Next.js', 'React', 'React Native', 'Expo', 'TypeScript'],
  },
  {
    id: 'cybernetic-technologies',
    order: '02',
    statusLabel: '6-Month Internship',
    role: 'Mobile App Developer Intern',
    company: 'Cybernetic Technologies Pvt Ltd',
    location: 'Battaramulla, Sri Lanka • On-site',
    period: 'Sep 2025 – Feb 2026',
    responsibilities: [
      'Developed and maintained cross-platform mobile applications with React Native and Expo',
      'Focused on responsive UI, smooth user experiences and efficient application performance',
    ],
    stack: ['React Native', 'Expo', 'TypeScript', 'Mobile UI'],
  },
];

export const ADDITIONAL_EXPERIENCES: AdditionalExperienceItem[] = [
  {
    title: 'Google Play Publishing',
    period: '2022 – Present',
    description:
      'Manage a personal Google Play Console account, including app releases, updates and performance analytics.',
    url: 'https://play.google.com/store/apps/dev?id=8535787029159101193&hl=en',
    urlLabel: 'Developer Profile',
  },
  {
    title: 'UI/UX Design',
    period: '2022 – Present',
    description:
      'Design responsive, user-friendly mobile app and web interfaces in Figma with a focus on usability and visual appeal (including NaviQ & Portfolio concepts).',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    index: '01',
    title: 'Frontend Web Development',
    summary:
      'Modern, maintainable web applications engineered with React.js, Next.js, TypeScript, and Tailwind CSS.',
    deliverables: ['React & Next.js Apps', 'TypeScript Architecture', 'State Management'],
  },
  {
    index: '02',
    title: 'Mobile App Development',
    summary:
      'Cross-platform iOS and Android apps built with React Native, Expo, EAS, Firebase, and published on Google Play.',
    deliverables: ['React Native & Expo', 'Google Play Releases', 'GPS & Firebase Sync'],
  },
  {
    index: '03',
    title: 'Responsive UI & UX Implementation',
    summary:
      'Figma-faithful, responsive interfaces tailored cleanly for desktop, tablet, and mobile viewports.',
    deliverables: ['Mobile Interface Design', 'Responsive Grids', 'NativeWind & Tailwind'],
  },
  {
    index: '04',
    title: 'API, Cloud & State Integration',
    summary:
      'Reliable integration of REST APIs, Gemini AI workflows, Firebase real-time databases, Redux, and GCP services.',
    deliverables: ['Firebase & Auth', 'Redux & Context API', 'Gemini AI & AdMob'],
  },
  {
    index: '05',
    title: 'Animation & Motion Design',
    summary:
      'Purposeful 60fps micro-interactions, scroll choreography, and smooth transitions using GSAP, Framer Motion, and Lenis.',
    deliverables: ['GSAP ScrollTrigger', 'Framer Motion', 'Reduced-Motion Support'],
  },
];
