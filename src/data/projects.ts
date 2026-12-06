import calqThumbnail from '@/assets/project-calq.png';
import cloudAttendThumbnail from '@/assets/project-cloud-attend.png';
import finestThumbnail from '@/assets/project-finest.jpg';
import type { ProjectItem } from '@/types/portfolio';

export const PROJECTS: ProjectItem[] = [
  {
    id: 'cloud-attend',
    index: '01',
    title: 'Cloud Attend',
    group: 'MOBILE',
    category: 'QR Attendance App • Google Play',
    badge: 'Google Play',
    description:
      'Independently built and published QR code attendance app featuring Firebase Authentication, EmailJS, and Google AdMob.',
    highlights: [
      'Independently managed the complete development lifecycle and published the app on the Google Play Store',
      'Built QR code-based attendance using React Native, TypeScript and Expo',
      'Used Firebase Authentication, EmailJS and Google AdMob',
    ],
    technologies: ['React Native', 'TypeScript', 'Expo', 'Firebase Auth', 'EmailJS', 'AdMob'],
    liveUrl: 'https://play.google.com/store/apps/details?id=com.kavee137.CloudAttend&hl=en',
    liveLabel: 'Google Play',
    iconKind: 'qr',
    thumbnailSrc: cloudAttendThumbnail,
    thumbnailAlt: 'Cloud Attend on Google Play Store',
  },
  {
    id: 'finest-trading',
    index: '02',
    title: 'Finest Trading',
    group: 'WEB',
    category: 'Automotive Website • Frontend Web',
    badge: 'Live Site',
    description:
      'Modern automotive showcase built with React, TypeScript, Vite, Tailwind CSS, GSAP, Framer Motion, and Lenis smooth scroll.',
    highlights: [
      'Editorial automotive showcase layout with Lenis smooth scrolling',
      'GSAP & Framer Motion choreographed transitions and hover depth',
      'Built with React, TypeScript, Vite, and Tailwind CSS',
    ],
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'GSAP', 'Framer Motion'],
    liveUrl: 'https://finest-web.vercel.app/',
    liveLabel: 'Live Site',
    iconKind: 'web',
    thumbnailSrc: finestThumbnail,
    thumbnailAlt: 'Finest Trading automotive web application',
  },
  {
    id: 'naviq-bus-tracker',
    index: '03',
    title: 'NaviQ',
    group: 'MOBILE',
    category: 'Real-Time Bus Tracking App',
    badge: 'APK & Figma',
    description:
      'GPS-powered transit tracking mobile app with interactive live route maps and real-time Firebase location synchronization.',
    highlights: [
      'Developed a bus tracking app using React Native, TypeScript, Expo and Tailwind CSS',
      'Integrated Firebase for real-time data synchronization and live location updates',
      'Implemented GPS-based tracking and interactive maps showing live bus locations and routes',
    ],
    technologies: ['React Native', 'TypeScript', 'Expo', 'Tailwind CSS', 'Firebase', 'GPS'],
    urlNote: 'APK Build & Figma UI',
    iconKind: 'bus',
  },
  {
    id: 'dog-breed-identifier',
    index: '04',
    title: 'Dog Breed Identifier',
    group: 'MOBILE',
    category: 'AI Vision Mobile App',
    badge: 'In Progress',
    description:
      'React Native mobile app identifying dog breeds via Gemini API image analysis with Google AdMob and Tailwind CSS UI.',
    highlights: [
      'Developing a React Native app that identifies dog breeds through AI image analysis with the Gemini API',
      'Integrated Google AdMob and built a responsive UI with Tailwind CSS',
    ],
    technologies: ['React Native', 'Gemini API', 'Tailwind CSS', 'Google AdMob'],
    urlNote: 'In Active Development',
    iconKind: 'ai',
  },
  {
    id: 'calq-calculator',
    index: '05',
    title: 'CalQ',
    group: 'MOBILE',
    category: 'Calculator App • Google Play',
    badge: 'Google Play',
    description:
      'Clean mobile calculator supporting core arithmetic operations, built with React Native, TypeScript, Expo, and Tailwind CSS.',
    highlights: [
      'Built and published a calculator app supporting addition, subtraction, multiplication and division',
      'Used React Native, TypeScript, Expo and Tailwind CSS',
    ],
    technologies: ['React Native', 'TypeScript', 'Expo', 'Tailwind CSS'],
    liveUrl: 'https://play.google.com/store/apps/details?id=com.kavee137.CalQ&hl=en',
    liveLabel: 'Google Play',
    iconKind: 'calculator',
    thumbnailSrc: calqThumbnail,
    thumbnailAlt: 'CalQ on Google Play Store',
  },
];
