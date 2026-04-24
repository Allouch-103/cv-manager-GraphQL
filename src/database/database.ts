// This file simulates a relational database using TypeScript arrays
// In a real app, this would be replaced by a real database (PostgreSQL, MySQL, etc.)

// --- USERS TABLE ---
export const users = [
  {
    id: '1',
    name: 'Alice',
    email: 'alice@gmail.com',
    role: 'ADMIN',  // enum value
  },
  {
    id: '2',
    name: 'Bob',
    email: 'bob@gmail.com',
    role: 'USER',
  },
];

// --- SKILLS TABLE ---
export const skills = [
  { id: '1', designation: 'JavaScript' },
  { id: '2', designation: 'TypeScript' },
  { id: '3', designation: 'NestJS' },
  { id: '4', designation: 'GraphQL' },
];

// --- CVS TABLE ---

export const cvs = [
  {
    id: '1',
    name: 'FullStack Developer CV',
    age: 28,
    job: 'Freelancer',
    ownerId: '1',        // Foreign key → refers to users table
    skillIds: ['1', '2', '3'], // Foreign keys → refers to skills table
  },
  {
    id: '2',
    name: 'Backend Developer CV',
    age: 35,
    job: 'Senior Developer',
    ownerId: '2',
    skillIds: ['2', '3', '4'],
  },
];

// --- CV_SKILLS junction table (many-to-many relationship) ---
// This represents the * to * relation between CV and Skill
export const cvSkills = [
  { cvId: '1', skillId: '1' },
  { cvId: '1', skillId: '2' },
  { cvId: '1', skillId: '3' },
  { cvId: '2', skillId: '2' },
  { cvId: '2', skillId: '3' },
  { cvId: '2', skillId: '4' },
];