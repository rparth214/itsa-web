import type { LucideIcon } from 'lucide-react';
import { Code2, Bot, Globe, Palette, GraduationCap, Users, Sprout, Trophy, ShieldCheck, Lightbulb, Rocket } from 'lucide-react';

export type EventCategory = 'Technical Events' | 'Non-Technical Events' | 'Workshops' | 'Flagship ITSA Competitions';
export type EventStatus = 'Upcoming' | 'Registration Open' | 'Closed';

export interface PraxisEvent {
  id: string;
  title: string;
  category: EventCategory;
  status: EventStatus;
  icon: LucideIcon;
  tagline: string;
  description: string;
  rules: string[];
  prize: string;
  date: string;
  venue: string;
  teamSize: string;
  registrationUrl: string;
  countdownTo?: string;
}

const sourceEvents: Array<{ id: string; title: string; date: string; icon: LucideIcon; category: EventCategory; tagline: string }> = [
  { id: 'bruteforge-code-rush', title: 'BRUTEFORGE - Code Rush', date: '17th September, 2025', icon: Code2, category: 'Flagship ITSA Competitions', tagline: 'A high-energy coding challenge for competitive builders.' },
  { id: 'bruteforge-ai-innovation-forge', title: 'BRUTEFORGE - AI Innovation Forge', date: '17th September, 2025', icon: Bot, category: 'Flagship ITSA Competitions', tagline: 'An innovation challenge focused on practical artificial intelligence.' },
  { id: 'webcrafter', title: 'Webcrafter', date: '17th September, 2025', icon: Globe, category: 'Technical Events', tagline: 'Create and present an engaging web experience.' },
  { id: 'ai-workshop', title: 'AI Workshop', date: '21st July, 2025', icon: Lightbulb, category: 'Workshops', tagline: 'A practical introduction to modern artificial intelligence.' },
  { id: 'diya-painting-workshop', title: 'Diya Painting Workshop', date: '10th October, 2025', icon: Palette, category: 'Non-Technical Events', tagline: 'A creative workshop bringing students together through art.' },
  { id: 'higher-studies-gate', title: 'Higher Studies Sessions & GATE Mock Exam', date: '5th September, 2025', icon: GraduationCap, category: 'Workshops', tagline: 'Guidance and practice for higher studies and competitive exams.' },
  { id: 'ieee-membership-drive', title: 'IEEE Membership Drive', date: '24th September, 2025', icon: Users, category: 'Non-Technical Events', tagline: 'Connect students with technical communities and opportunities.' },
  { id: 'induction', title: 'Induction', date: '30th July, 2025', icon: Trophy, category: 'Flagship ITSA Competitions', tagline: 'Welcoming the new IT department community.' },
  { id: 'tree-plantation', title: 'Tree Plantation', date: '21st August, 2025', icon: Sprout, category: 'Non-Technical Events', tagline: 'A student-led initiative for a greener campus.' },
  { id: 'teachers-day', title: 'Teacher’s Day', date: '8th September, 2025', icon: Users, category: 'Non-Technical Events', tagline: 'Celebrating the faculty who guide the IT community.' },
  { id: 'nss-school-activity', title: 'NSS School Activity', date: '6th October, 2025', icon: ShieldCheck, category: 'Non-Technical Events', tagline: 'Learning, outreach, and social responsibility in action.' },
  { id: 'nss-cleanliness-activity', title: 'NSS Cleanliness Activity', date: '6th September, 2025', icon: ShieldCheck, category: 'Non-Technical Events', tagline: 'Working together to make the community cleaner.' },
  { id: 'techroom-inauguration', title: 'TechRoom and Inauguration', date: '18th August, 2025', icon: Rocket, category: 'Flagship ITSA Competitions', tagline: 'A new space for collaboration, projects, and technical learning.' },
];

export const events: PraxisEvent[] = sourceEvents.map((event) => ({
  ...event,
  status: 'Closed',
  description: `${event.title} was organized by the IT department and ITSA at PCCOE as part of the 2025 student activity calendar.`,
  rules: ['Participation details were shared by the organizing team.', 'Students participated through the official ITSA channels.'],
  prize: 'See event highlights',
  venue: 'PCCOE, Pune',
  teamSize: 'See event details',
  registrationUrl: '#contact',
}));

export const eventCategories: { label: EventCategory; icon: LucideIcon }[] = [
  { label: 'Technical Events', icon: Code2 },
  { label: 'Non-Technical Events', icon: Trophy },
  { label: 'Workshops', icon: Lightbulb },
  { label: 'Flagship ITSA Competitions', icon: Rocket },
];
