export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  span: 'sm' | 'md' | 'lg' | 'xl';
  tag: string;
}

const sourceImages = [
  ['bruteforge3', 'BRUTEFORGE - Code Rush', 'Technical'],
  ['bruteforge4', 'BRUTEFORGE - AI Innovation Forge', 'Technical'],
  ['bruteforge1', 'BRUTEFORGE highlights', 'Technical'],
  ['bruteforge2', 'BRUTEFORGE participants', 'Technical'],
  ['ai-workshop', 'AI Workshop', 'Workshop'],
  ['diya-painting', 'Diya Painting Workshop', 'Cultural'],
  ['gate-session', 'Higher Studies Sessions & GATE Mock Exam', 'Guidance'],
  ['ieee-drive', 'IEEE Membership Drive', 'Community'],
  ['teachers-day', 'Teacher’s Day', 'Faculty'],
  ['nss-school', 'NSS School Activity', 'NSS'],
  ['nss-cleanliness', 'NSS Cleanliness Activity', 'NSS'],
  ['techroom', 'TechRoom and Inauguration', 'Department'],
] as const;

const sourceUrls = [
  'https://res.cloudinary.com/devyriv6o/image/upload/v1760284684/bruteforge3_d9zmfj.jpg',
  'https://res.cloudinary.com/devyriv6o/image/upload/v1760284684/bruteforge4_imqjiy.jpg',
  'https://res.cloudinary.com/devyriv6o/image/upload/v1760284685/bruteforge1_n1bij2.jpg',
  'https://res.cloudinary.com/devyriv6o/image/upload/v1760284685/bruteforge2_fx1arg.jpg',
  'https://res.cloudinary.com/devyriv6o/image/upload/v1760285804/IMG-20250721-WA0013_jrh0dn.jpg',
  'https://res.cloudinary.com/devyriv6o/image/upload/v1760286253/IMG_20251010_162139_a0ubyf.jpg',
  'https://res.cloudinary.com/devyriv6o/image/upload/v1760286535/Gate_exam_jz4kpg.jpg',
  'https://res.cloudinary.com/devyriv6o/image/upload/v1760286666/IMG_20250924_164541_obldfo.jpg',
  'https://res.cloudinary.com/devyriv6o/image/upload/v1760287639/IMG_20250908_155928_qrs2cl.jpg',
  'https://res.cloudinary.com/devyriv6o/image/upload/v1760287768/IMG-20251006-WA0114_qpdj8o.jpg',
  'https://res.cloudinary.com/devyriv6o/image/upload/v1760289086/IMG-20250906-WA0010_xbrmqp.jpg',
  'https://res.cloudinary.com/devyriv6o/image/upload/v1760288331/Screenshot_2025-10-12_222823_qyl5wg.png',
];

const spans: GalleryItem['span'][] = ['xl', 'md', 'md', 'sm', 'lg', 'md', 'md', 'sm', 'lg', 'md', 'md', 'lg'];

export const gallery: GalleryItem[] = sourceImages.map(([id, caption, tag], index) => ({
  id,
  src: sourceUrls[index],
  alt: caption,
  caption,
  span: spans[index],
  tag,
}));
