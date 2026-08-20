export type TeamTier = 'core' | 'faculty' | 'coordinator';

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  tier: TeamTier;
  orbit: number;
  bio: string;
  photo?: string;
  socials?: { linkedin?: string; github?: string; instagram?: string };
}

type SourceMember = { name: string; role: string; photo?: string };

const photos = {
  bhagyesh: 'https://res.cloudinary.com/devyriv6o/image/upload/v1759676914/IMG-20250822-WA0294_yd6rp1.jpg',
  sharwari: 'https://drive.google.com/uc?export=view&id=1eejZ4Nqjl7-NeFtvajnYghZ1aa9rfMRV',
  saloni: 'https://res.cloudinary.com/devyriv6o/image/upload/v1759676970/Saloni_ryefx1.jpg',
  ishan: 'https://res.cloudinary.com/devyriv6o/image/upload/v1759676919/Ishan_Toraskar_o1fdi8.jpg',
  sampada: 'https://drive.google.com/uc?export=view&id=1iih1-pVxbozFwjqWc7XxGIRCWXqpZ7RP',
  piyusha: 'https://res.cloudinary.com/devyriv6o/image/upload/v1759676976/PiyushaKate_ej2vde.jpg',
  aditya: 'https://res.cloudinary.com/devyriv6o/image/upload/v1759676914/aditya_bwqnbm.jpg',
  vedant: 'https://res.cloudinary.com/devyriv6o/image/upload/v1759676977/Vedant_Sarode_omvwyd.jpg',
  shriya: 'https://res.cloudinary.com/devyriv6o/image/upload/v1759676963/Shriya_Marlegaonkar_aoinh9.jpg',
  vikas: 'https://res.cloudinary.com/devyriv6o/image/upload/v1759676975/Vikas_Shirsath_ib2frq.jpg',
  pradnya: 'https://res.cloudinary.com/dtmrnm1lq/image/upload/v1760260880/Pradnya_Kulkarni_1_q6rncg.png',
  soham: 'https://drive.google.com/uc?export=view&id=11pjCGh1TkLLqE-n_yxbUfDbAf2dHnkF5',
  pratik: 'https://res.cloudinary.com/devyriv6o/image/upload/v1759676933/Pratik_Mulik_tvrbnx.jpg',
  vansh: 'https://res.cloudinary.com/devyriv6o/image/upload/v1759676574/Vansh_Sanjay_Raina_jbwgyy.jpg',
  saniya: 'https://res.cloudinary.com/devyriv6o/image/upload/v1759676575/Saniya_Patil_bow7ng.jpg',
  vedantKengale: 'https://res.cloudinary.com/devyriv6o/image/upload/v1759676974/Vedant_Kengale_im1ggx.jpg',
  gauri: 'https://res.cloudinary.com/devyriv6o/image/upload/v1759676915/Gauri_Chavan_uoziga.jpg',
  shreya: 'https://res.cloudinary.com/devyriv6o/image/upload/v1759676961/Shreya_birla_wnarh6.jpg',
  shruti: 'https://res.cloudinary.com/devyriv6o/image/upload/v1759676569/Shruti_Jadhav_e6xar4.jpg',
  parthJadhav: 'https://res.cloudinary.com/devyriv6o/image/upload/v1759676924/Parth_Jadhav_iwykce.jpg',
  parthPatil: 'https://res.cloudinary.com/devyriv6o/image/upload/v1759676991/Parth_Patil_f4dgse.jpg',
  atharva: 'https://res.cloudinary.com/devyriv6o/image/upload/v1759676929/atharva_thakur_zzsxpm.jpg',
  om: 'https://res.cloudinary.com/devyriv6o/image/upload/v1759676937/Om_shelke_mmq1ts.jpg',
};

const faculty: SourceMember[] = [
  { name: 'Dr. Jayashree Katti', role: 'HOD' },
  { name: 'Mrs. Tanuja Patankar', role: 'SDW Coordinator' },
  { name: 'Mrs. Shraddha Tawade', role: 'ITSA Coordinator' },
];

const core: SourceMember[] = [
  { name: 'Bhagyseh Mali', role: 'President', photo: photos.bhagyesh },
  { name: 'Sharwari Kathole', role: 'Vice President', photo: photos.sharwari },
  { name: 'Saloni Khandelwal', role: 'Secretary', photo: photos.saloni },
  { name: 'Ishan Toraskar', role: 'Treasurer', photo: photos.ishan },
  { name: 'Sampada Sawant', role: 'Joint Secretary', photo: photos.sampada },
  { name: 'Piyusha Kate', role: 'Core Team', photo: photos.piyusha },
  { name: 'Aditya Solunke', role: 'Core Team', photo: photos.aditya },
];

const departmentMembers: SourceMember[] = [
  { name: 'Vedant Sarode', role: 'Technical Lead', photo: photos.vedant },
  { name: 'Shriya Marlegaonkar', role: 'Technical Team', photo: photos.shriya },
  { name: 'Uday Lingayat', role: 'Technical Team' },
  { name: 'Vikrant Tavhare', role: 'Technical Team' },
  { name: 'Vikas Shirsath', role: 'Webmasters', photo: photos.vikas },
  { name: 'Pradnya Kulkarni', role: 'Webmasters', photo: photos.pradnya },
  { name: 'Soham Awati', role: 'Webmasters', photo: photos.soham },
  { name: 'Aditya Deore', role: 'Webmasters' },
  { name: 'Madhura Hukkire', role: 'Webmasters' },
  { name: 'Prajjwal Singh', role: 'Webmasters' },
  { name: 'Pratik Mulik', role: 'Event Management & Logistics Lead', photo: photos.pratik },
  { name: 'Vansh Raina', role: 'Event Management & Logistics', photo: photos.vansh },
  { name: 'Mandar Patil', role: 'Event Management & Logistics' },
  { name: 'Trijal Katti', role: 'Event Management & Logistics' },
  { name: 'Ayush Chandwadkar', role: 'Event Management & Logistics' },
  { name: 'Saleha Shaikh', role: 'Event Management & Logistics' },
  { name: 'Kaumudi Gite', role: 'Event Management & Logistics' },
  { name: 'Sarang Kolekar', role: 'Event Management & Logistics' },
  { name: 'Om Polawar', role: 'Event Management & Logistics' },
  { name: 'Saniya Patil', role: 'Event Documentation', photo: photos.saniya },
  { name: 'Vedant Kengalei', role: 'Event Documentation', photo: photos.vedantKengale },
  { name: 'Bhaktee Patil', role: 'Event Documentation' },
  { name: 'Viraj Pathare', role: 'Event Documentation' },
  { name: 'Sarang Gaikwad', role: 'Video Editing and Photography' },
  { name: 'Ayush Kate', role: 'Video Editing and Photography' },
  { name: 'Aniket Gawande', role: 'Video Editing and Photography' },
  { name: 'Gauri Chavan', role: 'Design Team', photo: photos.gauri },
  { name: 'Swastika Sinha', role: 'Design Team' },
  { name: 'Prathamesh Pawar', role: 'Design Team' },
  { name: 'Khushi Fulwani', role: 'Design Team' },
  { name: 'Pranav Shirode', role: 'Design Team' },
  { name: 'Nida Kamil', role: 'Design Team' },
  { name: 'Samiksha Mote', role: 'Design Team' },
  { name: 'Anannya Jadhav', role: 'Design Team' },
  { name: 'Shreya Birla', role: 'Publicity Team', photo: photos.shreya },
  { name: 'Shruti Jadhav', role: 'Publicity Team', photo: photos.shruti },
  { name: 'Heet Oswal', role: 'Publicity Team' },
  { name: 'Vaidehi Behare', role: 'Publicity Team' },
  { name: 'Siddhi More', role: 'Publicity Team' },
  { name: 'Badal Dadwani', role: 'Publicity Team' },
  { name: 'Kshitija Ahire', role: 'Higher Studies & CDPC', photo: 'https://drive.google.com/uc?export=view&id=1O6U00wj5ffMIsISc5lwfc7CiNKH_FJFl' },
  { name: 'Parth Jadhav', role: 'Higher Studies & CDPC', photo: photos.parthJadhav },
  { name: 'Ojas Barhate', role: 'Higher Studies & CDPC' },
  { name: 'Parth Patil', role: 'ISR & NSS', photo: photos.parthPatil },
  { name: 'Soham Sapkal', role: 'ISR & NSS' },
  { name: 'Samarth Gawade', role: 'ISR & NSS' },
  { name: 'Apurv Sagare', role: 'ISR & NSS' },
  { name: 'Atharva Thakur', role: 'Art Circle', photo: photos.atharva },
  { name: 'Aastha Chaudhari', role: 'Art Circle' },
  { name: 'Om Shelke', role: 'Sports', photo: photos.om },
  { name: 'Sanket Yamgar', role: 'Sports' },
  { name: 'Shravani Patil', role: 'Sports' },
  { name: 'Atharva Deshmukh', role: 'Sports' },
  { name: 'Nishtha Parve', role: 'Sponsorship and Budget' },
  { name: 'Kanak Kushwaha', role: 'Sponsorship and Budget' },
  { name: 'Rehaan Shaikh', role: 'Sponsorship and Budget' },
  { name: 'Adi Maitre', role: 'SY Interaction Coordinator' },
  { name: 'Ishwari Jadhav', role: 'SY Interaction Coordinator' },
];

const toMember = (member: SourceMember, index: number, tier: TeamTier, orbit: number): TeamMember => ({
  id: `${tier}-${index}-${member.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
  name: member.name,
  role: member.role,
  tier,
  orbit,
  bio: `${member.role} for the ITSA student community at PCCOE.`,
  photo: member.photo,
});

export const team: TeamMember[] = [
  ...faculty.map((member, index) => toMember(member, index, 'faculty', 0)),
  ...core.map((member, index) => toMember(member, index, 'core', 1)),
  ...departmentMembers.map((member, index) => toMember(member, index, 'coordinator', 2)),
];
