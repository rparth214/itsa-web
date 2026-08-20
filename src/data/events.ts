import type { LucideIcon } from 'lucide-react';
import {
  Code2, Cpu, Bot, Brain, Globe, Trophy, Palette, Gamepad2,
  Camera, Mic, Lightbulb, Zap, Network, ShieldCheck, Rocket,
} from 'lucide-react';

export type EventCategory =
  | 'Technical Events'
  | 'Non-Technical Events'
  | 'Workshops'
  | 'Flagship ITSA Competitions';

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
  countdownTo?: string; // ISO date for countdown
}

export const events: PraxisEvent[] = [
  {
    id: 'code-sprint',
    title: 'Code Sprint',
    category: 'Flagship ITSA Competitions',
    status: 'Registration Open',
    icon: Code2,
    tagline: '24-hour hackathon for the boldest builders.',
    description:
      'The flagship hackathon of ITSA 2026. Teams get 24 hours to architect, build, and ship a working solution around the Eco-Tech theme. Mentors from industry walk the floor, and submissions are judged on innovation, engineering quality, and real-world impact.',
    rules: [
      'Teams of 2–4 members; cross-college teams allowed.',
      'All code must be written during the event — no pre-built projects.',
      'Open-source libraries permitted; no proprietary APIs without disclosure.',
      'Final submission includes repo link, 3-minute demo video, and live pitch.',
      'Judging: Innovation (30%), Engineering (30%), Impact (25%), Pitch (15%).',
    ],
    prize: '₹50,000 prize pool + internship interviews',
    date: 'March 14–15, 2026',
    venue: 'IT Department Labs, PCCOE',
    teamSize: '2–4 members',
    registrationUrl: '#register',
    countdownTo: '2026-03-14T09:00:00',
  },
  {
    id: 'algo-arena',
    title: 'Algo Arena',
    category: 'Technical Events',
    status: 'Registration Open',
    icon: Cpu,
    tagline: 'Competitive programming under the clock.',
    description:
      'A fast-paced competitive programming contest with 6 algorithmic problems of escalating difficulty. Optimise for correctness, then speed. ICPC-style scoring with penalty for wrong submissions.',
    rules: [
      'Individual participation only.',
      'Languages: C++, Java, Python, JavaScript.',
      '90 minutes, 6 problems, ICPC scoring.',
      'No internet for solutions; standard library docs allowed.',
      'Ties broken by last correct submission time.',
    ],
    prize: '₹15,000 prize pool',
    date: 'March 13, 2026',
    venue: 'Lab 3, IT Department',
    teamSize: 'Solo',
    registrationUrl: '#register',
    countdownTo: '2026-03-13T10:00:00',
  },
  {
    id: 'ai-forge',
    title: 'AI Forge',
    category: 'Technical Events',
    status: 'Upcoming',
    icon: Bot,
    tagline: 'Build an ML model that thinks green.',
    description:
      'A machine learning challenge where participants build a model on a sustainability-themed dataset released at the event. Evaluated on model performance, approach novelty, and a short technical write-up.',
    rules: [
      'Teams of up to 3 members.',
      'Dataset released at the start of the 8-hour window.',
      'Submit notebook + 500-word approach write-up.',
      'External pre-trained models allowed; must be disclosed.',
      'Judging: Metric score (50%), approach (30%), write-up (20%).',
    ],
    prize: '₹20,000 prize pool',
    date: 'March 14, 2026',
    venue: 'AI Lab, IT Department',
    teamSize: 'Up to 3',
    registrationUrl: '#register',
  },
  {
    id: 'web-wizards',
    title: 'Web Wizards',
    category: 'Technical Events',
    status: 'Registration Open',
    icon: Globe,
    tagline: 'Design and ship a site in 3 hours.',
    description:
      'A front-end development sprint. Participants receive a brief at the start and must build a responsive, accessible, visually polished web experience within 3 hours using any framework.',
    rules: [
      'Solo or pair participation.',
      'Brief revealed at start; 3-hour build window.',
      'Any front-end framework allowed.',
      'Judged on design, responsiveness, accessibility, and code quality.',
      'Hosted preview required for final submission.',
    ],
    prize: '₹10,000 prize pool',
    date: 'March 13, 2026',
    venue: 'Lab 1, IT Department',
    teamSize: 'Solo or pair',
    registrationUrl: '#register',
    countdownTo: '2026-03-13T14:00:00',
  },
  {
    id: 'cyber-shield',
    title: 'Cyber Shield CTF',
    category: 'Technical Events',
    status: 'Upcoming',
    icon: ShieldCheck,
    tagline: 'Capture the flag. Defend the forest.',
    description:
      'A jeopardy-style Capture The Flag competition covering web exploitation, cryptography, reverse engineering, and forensics. Beginner-friendly challenges alongside hard flags for seasoned teams.',
    rules: [
      'Teams of 1–4 members.',
      'Jeopardy format, 4 categories, 20+ challenges.',
      '6-hour window; dynamic scoring.',
      'No attacks on infrastructure; play within scope.',
      'Flags are format itsa{...}.',
    ],
    prize: '₹18,000 prize pool',
    date: 'March 15, 2026',
    venue: 'Network Lab, IT Department',
    teamSize: '1–4',
    registrationUrl: '#register',
  },
  {
    id: 'tech-quiz',
    title: 'Tech Quiz Royale',
    category: 'Non-Technical Events',
    status: 'Registration Open',
    icon: Brain,
    tagline: 'A battle of wits across the tech universe.',
    description:
      'A multi-round quiz spanning computing history, current tech, trivia, and a rapid-fire buzzer round. Open to all — no coding required, just curiosity and reflexes.',
    rules: [
      'Teams of 2 members.',
      '3 rounds: written prelims, stage semifinal, buzzer final.',
      'No negative marking in prelims; -1 in buzzer round.',
      'Top 6 teams from prelims advance to the stage round.',
      'Ties decided by sudden-death buzzer.',
    ],
    prize: '₹8,000 prize pool',
    date: 'March 13, 2026',
    venue: 'Seminar Hall, IT Department',
    teamSize: '2 members',
    registrationUrl: '#register',
    countdownTo: '2026-03-13T11:00:00',
  },
  {
    id: 'design-decode',
    title: 'Design Decode',
    category: 'Non-Technical Events',
    status: 'Registration Open',
    icon: Palette,
    tagline: 'Spot the pixel-perfect eye.',
    description:
      'A UI/UX design challenge where participants critique interfaces, propose redesigns, and solve a live design brief. No tools required — thinking and taste are the weapons.',
    rules: [
      'Solo participation.',
      'Round 1: interface critique (written).',
      'Round 2: live redesign brief on paper/Figma.',
      'Round 3: defend your choices to judges.',
      'Judged on clarity, hierarchy, and reasoning.',
    ],
    prize: '₹7,500 prize pool',
    date: 'March 14, 2026',
    venue: 'Design Studio, IT Department',
    teamSize: 'Solo',
    registrationUrl: '#register',
  },
  {
    id: 'shutter-stories',
    title: 'Shutter Stories',
    category: 'Non-Technical Events',
    status: 'Upcoming',
    icon: Camera,
    tagline: 'Capture nature syncing with code.',
    description:
      'A photography contest themed "Nature Syncs with Code." Participants submit up to 3 photographs that blend the organic and the digital, with a short caption for each.',
    rules: [
      'Solo participation.',
      'Up to 3 photographs, original work only.',
      'Minimal editing allowed; no AI-generated images.',
      'Captions max 40 words each.',
      'Judged on theme fit, composition, and storytelling.',
    ],
    prize: '₹6,000 prize pool',
    date: 'March 15, 2026',
    venue: 'Open — submit online',
    teamSize: 'Solo',
    registrationUrl: '#register',
  },
  {
    id: 'open-mic',
    title: 'Open Mic Pulse',
    category: 'Non-Technical Events',
    status: 'Upcoming',
    icon: Mic,
    tagline: 'Spoken word, music, and a stage of your own.',
    description:
      'An open mic for music, poetry, stand-up, and storytelling. A relaxed, encouraging space to perform. Sign up at the desk or walk in.',
    rules: [
      'Solo or group acts welcome.',
      'Max 6 minutes per act.',
      'Original and covers both allowed.',
      'Content must be audience-friendly.',
      'Audience applause meter contributes to scoring.',
    ],
    prize: '₹5,000 prize pool',
    date: 'March 15, 2026',
    venue: 'Amphitheatre, PCCOE',
    teamSize: 'Solo or group',
    registrationUrl: '#register',
  },
  {
    id: 'game-jam',
    title: 'Pixel Game Jam',
    category: 'Flagship ITSA Competitions',
    status: 'Registration Open',
    icon: Gamepad2,
    tagline: 'Build a playable game in 12 hours.',
    description:
      'A game development jam where teams build a playable game around a sustainability prompt. Any engine welcome — Unity, Godot, web, or scratch. Final builds are played and judged live.',
    rules: [
      'Teams of 1–4 members.',
      '12-hour build window; prompt revealed at start.',
      'Any engine; assets must be licensed or original.',
      'Submit playable build + short design doc.',
      'Judged on fun, theme fit, and polish.',
    ],
    prize: '₹25,000 prize pool',
    date: 'March 14, 2026',
    venue: 'Game Lab, IT Department',
    teamSize: '1–4',
    registrationUrl: '#register',
    countdownTo: '2026-03-14T08:00:00',
  },
  {
    id: 'genai-workshop',
    title: 'Generative AI Workshop',
    category: 'Workshops',
    status: 'Registration Open',
    icon: Lightbulb,
    tagline: 'From prompts to production-grade LLM apps.',
    description:
      'A hands-on workshop on building applications with large language models — prompt engineering, retrieval-augmented generation, and deploying a small assistant. Bring a laptop; no prior ML required.',
    rules: [
      'Open to all students; bring a laptop.',
      'Limited to 60 seats; first-come first-served.',
      'Pre-install Python 3.10+ and an editor.',
      'Workshop materials provided on the day.',
      'Certificate of participation on completion.',
    ],
    prize: 'Certificate + take-home project',
    date: 'March 13, 2026',
    venue: 'Workshop Lab, IT Department',
    teamSize: 'Individual',
    registrationUrl: '#register',
    countdownTo: '2026-03-13T09:30:00',
  },
  {
    id: 'cloud-workshop',
    title: 'Cloud & DevOps Workshop',
    category: 'Workshops',
    status: 'Upcoming',
    icon: Network,
    tagline: 'Ship a containerised app to the cloud.',
    description:
      'A practical workshop covering containerisation with Docker, CI/CD pipelines, and deploying a containerised service to a cloud provider. Ends with each participant deploying a live endpoint.',
    rules: [
      'Open to all students; bring a laptop.',
      'Limited to 50 seats; first-come first-served.',
      'Basic Linux familiarity recommended.',
      'Cloud credits provided for the session.',
      'Certificate of participation on completion.',
    ],
    prize: 'Certificate + take-home project',
    date: 'March 14, 2026',
    venue: 'Cloud Lab, IT Department',
    teamSize: 'Individual',
    registrationUrl: '#register',
  },
  {
    id: 'iot-workshop',
    title: 'Eco-Tech IoT Workshop',
    category: 'Workshops',
    status: 'Upcoming',
    icon: Zap,
    tagline: 'Build a sensor that listens to nature.',
    description:
      'A sustainability-focused IoT workshop. Participants assemble a small environmental sensor node, read data, and visualise it on a live dashboard. Hardware kits provided for the session.',
    rules: [
      'Open to all students; bring a laptop.',
      'Limited to 40 seats; first-come first-served.',
      'Hardware kit provided for session use.',
      'No prior electronics experience required.',
      'Certificate of participation on completion.',
    ],
    prize: 'Certificate + take-home project',
    date: 'March 15, 2026',
    venue: 'IoT Lab, IT Department',
    teamSize: 'Individual',
    registrationUrl: '#register',
  },
  {
    id: 'innovation-summit',
    title: 'Innovation Summit',
    category: 'Flagship ITSA Competitions',
    status: 'Closed',
    icon: Rocket,
    tagline: 'Pitch a green-tech startup in 5 minutes.',
    description:
      'A startup-style pitch competition. Teams identify a sustainability problem, propose a tech-driven solution, and pitch to a panel of founders and faculty. Top pitches win seed support and mentorship.',
    rules: [
      'Teams of 2–4 members.',
      'Submit a 1-page concept note before the event.',
      '5-minute pitch + 3-minute Q&A.',
      'Slides allowed; no live demo required.',
      'Judged on problem clarity, solution, and feasibility.',
    ],
    prize: '₹30,000 prize pool + mentorship',
    date: 'March 15, 2026',
    venue: 'Main Auditorium, PCCOE',
    teamSize: '2–4',
    registrationUrl: '#register',
  },
];

export const eventCategories: { label: EventCategory; icon: LucideIcon }[] = [
  { label: 'Technical Events', icon: Cpu },
  { label: 'Non-Technical Events', icon: Trophy },
  { label: 'Workshops', icon: Lightbulb },
  { label: 'Flagship ITSA Competitions', icon: Rocket },
];
