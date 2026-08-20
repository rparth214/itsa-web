export const NAV_LINKS = [
  { id: 'home', label: 'Home', path: '/' },
  { id: 'about', label: 'About', path: '/about' },
  { id: 'events', label: 'Events', path: '/events' },
  { id: 'team', label: 'Team', path: '/team' },
  { id: 'gallery', label: 'Gallery', path: '/gallery' },
  { id: 'faculty', label: 'Faculty', path: '/faculty' },
  { id: 'contact', label: 'Contact', path: '/contact' },
] as const;

export type NavId = (typeof NAV_LINKS)[number]['id'];
