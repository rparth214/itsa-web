export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  span: 'sm' | 'md' | 'lg' | 'xl'; // bento grid span
  tag: string;
}

export const gallery: GalleryItem[] = [
  {
    id: 'g1',
    src: 'https://images.pexels.com/photos/5380607/pexels-photo-5380607.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Participants working on computers during a hackathon.',
    caption: 'Code Sprint 2025 — 24 hours of building',
    span: 'xl',
    tag: 'Hackathon',
  },
  {
    id: 'g2',
    src: 'https://images.pexels.com/photos/17485678/pexels-photo-17485678.png?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Abstract digital cube interwoven with greenery.',
    caption: 'Eco-Tech theme reveal',
    span: 'md',
    tag: 'Theme',
  },
  {
    id: 'g3',
    src: 'https://images.pexels.com/photos/6804071/pexels-photo-6804071.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Developers collaborating on a project.',
    caption: 'Team collab at the dev sprints',
    span: 'md',
    tag: 'Technical',
  },
  {
    id: 'g4',
    src: 'https://images.pexels.com/photos/1708912/pexels-photo-1708912.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Speaker presenting to an audience in an auditorium.',
    caption: 'Keynote at ITSA mainstage',
    span: 'lg',
    tag: 'Mainstage',
  },
  {
    id: 'g5',
    src: 'https://images.pexels.com/photos/14146609/pexels-photo-14146609.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Vibrant green light trails in motion.',
    caption: 'Opening ceremony lights',
    span: 'sm',
    tag: 'Cultural',
  },
  {
    id: 'g6',
    src: 'https://images.pexels.com/photos/1181260/pexels-photo-1181260.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Three women working on laptops.',
    caption: 'Web Wizards finals',
    span: 'md',
    tag: 'Technical',
  },
  {
    id: 'g7',
    src: 'https://images.pexels.com/photos/25934977/pexels-photo-25934977.png?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Abstract art installation with moss and futuristic design.',
    caption: 'Sustainability installations',
    span: 'md',
    tag: 'Eco-Tech',
  },
  {
    id: 'g8',
    src: 'https://images.pexels.com/photos/33767780/pexels-photo-33767780.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Students performing on a university stage.',
    caption: 'Open Mic Pulse night',
    span: 'lg',
    tag: 'Cultural',
  },
];
