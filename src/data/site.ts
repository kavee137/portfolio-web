import type { EducationItem, NavItem } from '@/types/portfolio';

export const SITE_CONFIG = {
  brandMark: 'KR.',
  fullName: 'Kaveesha Rukshan',
  roleTitle: 'Frontend & Mobile App Developer',
  roleSubtitle: 'React, Next.js, React Native & TypeScript',
  availability: 'AVAILABLE FOR OPPORTUNITIES',
  location: 'Mathugama, Sri Lanka',
  heroHeadline: 'CREATE.',
  heroLeftCopy: 'I build web and mobile digital experiences that inspire, connect and perform.',
  heroLeftCta: 'EXPLORE MY WORK',
  heroRightCopy:
    'Frontend Developer and Mobile App Developer crafting modern web apps with React & Next.js and published cross-platform mobile apps with React Native & Expo.',
  heroTechIndicators: ['REACT', 'NEXT.JS', 'REACT NATIVE', 'EXPO', 'TYPESCRIPT'],
  aboutHeading: 'A LITTLE ABOUT ME',
  aboutIntro:
    "I'm Kaveesha Rukshan, a Frontend Developer and Mobile App Developer with hands-on industry experience through a six-month React Native internship and my current Associate Frontend Developer role at Port City BPO Pvt Ltd.",
  aboutPhilosophy:
    'I build production web and mobile applications using React Native, Expo, TypeScript, React, and Next.js — including independently developed apps published on the Google Play Store. I care deeply about responsive UI, smooth motion, and reliable application performance.',
  education: [
    {
      degree: 'BSc (Hons) in Computer Science (Top-up)',
      institution: 'London Metropolitan University, at Next Campus, Colombo',
      period: 'Jun 2026 – 2027 (Expected)',
    },
    {
      degree: 'Higher National Diploma (HND) in Software Engineering',
      institution: 'IJSE – Institute of Software Engineering, Panadura, Sri Lanka',
      period: 'Aug 2023 – Jun 2026',
    },
  ] as EducationItem[],
  award: {
    badge: '1st Place Project',
    title: 'BlueField Tea Factory Management System',
    detail: 'Featuring the TeaTune AI solution',
  },
  currentRoleSummary: {
    title: 'Associate Frontend Developer',
    company: 'Port City BPO Pvt Ltd',
    period: 'Sep 2026 – Present',
  },
  contact: {
    headline: 'HAVE A PROJECT IN MIND?',
    supporting: "Let's create something meaningful together.",
    email: 'kaveesharukshan137@gmail.com',
    phone: '+94 70 587 9156',
    linkedinUrl: 'https://www.linkedin.com/in/kaveesha-rukshan/',
    googlePlayUrl: 'https://play.google.com/store/apps/dev?id=8535787029159101193&hl=en',
    googlePlayNote: 'Google Play Developer Profile',
    location: 'Mathugama, Sri Lanka',
  },
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'WORK', href: '#work', sectionId: 'work' },
  { label: 'ABOUT', href: '#about', sectionId: 'about' },
  { label: 'SERVICES', href: '#services', sectionId: 'services' },
  { label: 'CONTACT', href: '#contact', sectionId: 'contact' },
];
