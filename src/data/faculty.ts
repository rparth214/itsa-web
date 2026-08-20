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
    name: 'Dr. Jayashree Katti',
    designation: 'Head of Department, Information Technology',
    role: 'HOD',
    bio: 'Guides the Information Technology department and supports the student community at PCCOE.',
  },
  {
    id: 'sdw-coordinator',
    name: 'Mrs. Tanuja Patankar',
    designation: 'Student Development and Welfare Coordinator',
    role: 'Faculty Coordinator',
    bio: 'Supports student development, activities, and department initiatives.',
  },
  {
    id: 'itsa-coordinator',
    name: 'Mrs. Shraddha Tawade',
    designation: 'ITSA Coordinator',
    role: 'Faculty Coordinator',
    bio: 'Coordinates ITSA activities and mentors the student team throughout the year.',
  },
];
