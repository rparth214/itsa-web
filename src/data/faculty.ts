export interface FacultyMember {
  id: string;
  name: string;
  designation: string;
  role: string;
  bio: string;
}

export const faculty: FacultyMember[] = [
  {
    id: 'hod',
    name: 'Dr. Suresh Pawar',
    designation: 'Head of Department, Information Technology',
    role: 'HOD',
    bio: 'Leads the IT Department at PCCOE with over two decades of academic and research experience in software engineering and distributed systems.',
  },
  {
    id: 'fc-1',
    name: 'Dr. Anjali Deshpande',
    designation: 'Professor, IT Department',
    role: 'Faculty Coordinator',
    bio: 'Mentors the ITSA student council and drives the annual vision for ITSA.',
  },
  {
    id: 'fc-2',
    name: 'Prof. Rohan Kulkarni',
    designation: 'Associate Professor, IT Department',
    role: 'Faculty Coordinator',
    bio: 'Anchors the technical events portfolio and industry partnerships for the fest.',
  },
  {
    id: 'adv-1',
    name: 'Dr. Meena Sambre',
    designation: 'Dean, Student Affairs',
    role: 'Institutional Advisor',
    bio: 'Provides institutional guidance and supports student-led initiatives across PCCOE.',
  },
  {
    id: 'adv-2',
    name: 'Dr. Vijay Kale',
    designation: 'Principal, PCCOE',
    role: 'Patron',
    bio: 'Champions the fest at the institutional level and supports its growth year over year.',
  },
];
