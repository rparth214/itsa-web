export type TeamTier = 'core' | 'faculty' | 'coordinator';

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  tier: TeamTier;
  orbit: number; // 0 = trunk, 1 = inner ring, 2 = outer ring
  bio: string;
  socials?: {
    linkedin?: string;
    github?: string;
    instagram?: string;
  };
}

export const team: TeamMember[] = [
  {
    id: 'fc-1',
    name: 'Dr. Anjali Deshpande',
    role: 'Faculty Coordinator',
    tier: 'faculty',
    orbit: 0,
    bio: 'Oversees ITSA initiatives and mentors the student council on vision and execution.',
  },
  {
    id: 'fc-2',
    name: 'Prof. Rohan Kulkarni',
    role: 'Faculty Coordinator',
    tier: 'faculty',
    orbit: 0,
    bio: 'Guides the technical events portfolio and industry partnerships for ITSA.',
  },
  {
    id: 'pres',
    name: 'Aditi Sharma',
    role: 'Student President',
    tier: 'core',
    orbit: 1,
    bio: 'Leads the ITSA council, sets the annual agenda, and represents ITSA to the institution.',
    socials: { linkedin: '#', github: '#' },
  },
  {
    id: 'vp',
    name: 'Karan Mehta',
    role: 'Vice President',
    tier: 'core',
    orbit: 1,
    bio: 'Drives event operations and coordinates across technical and non-technical verticals.',
    socials: { linkedin: '#', github: '#' },
  },
  {
    id: 'treas',
    name: 'Sneha Patil',
    role: 'Treasurer',
    tier: 'core',
    orbit: 1,
    bio: 'Manages budgets, sponsorships, and financial reporting for all ITSA events.',
    socials: { linkedin: '#' },
  },
  {
    id: 'tech-lead',
    name: 'Arjun Nair',
    role: 'Technical Head',
    tier: 'core',
    orbit: 2,
    bio: 'Owns the technical events portfolio — Code Sprint, Algo Arena, Cyber Shield, and more.',
    socials: { linkedin: '#', github: '#' },
  },
  {
    id: 'design-lead',
    name: 'Isha Verma',
    role: 'Design Head',
    tier: 'core',
    orbit: 2,
    bio: 'Leads branding, visual identity, and all creative output for ITSA 2026.',
    socials: { linkedin: '#', instagram: '#' },
  },
  {
    id: 'mgmt-lead',
    name: 'Rahul Joshi',
    role: 'Management Lead',
    tier: 'core',
    orbit: 2,
    bio: 'Coordinates logistics, vendor management, and on-ground operations during the fest.',
    socials: { linkedin: '#' },
  },
  {
    id: 'pr-lead',
    name: 'Pooja Rao',
    role: 'PR & Outreach Head',
    tier: 'core',
    orbit: 2,
    bio: 'Handles sponsorships, college outreach, and ITSA communications across campuses.',
    socials: { linkedin: '#', instagram: '#' },
  },
  {
    id: 'evt-1',
    name: 'Tanvi Bhat',
    role: 'Event Coordinator',
    tier: 'coordinator',
    orbit: 2,
    bio: 'Coordinates the flagship hackathon and workshop tracks at ITSA 2026.',
    socials: { linkedin: '#' },
  },
  {
    id: 'evt-2',
    name: 'Sahil Khan',
    role: 'Event Coordinator',
    tier: 'coordinator',
    orbit: 2,
    bio: 'Runs the non-technical events vertical — quiz, open mic, and photography.',
    socials: { linkedin: '#' },
  },
  {
    id: 'evt-3',
    name: 'Meera Iyer',
    role: 'Event Coordinator',
    tier: 'coordinator',
    orbit: 2,
    bio: 'Manages the design and gallery showcase vertical for ITSA 2026.',
    socials: { linkedin: '#', instagram: '#' },
  },
];
