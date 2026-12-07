export type Project = {
  id: 'geldflus' | 'faro' | 'cookly' | 'consultacheck' | 'borderio' | 'sobrecarga' | 'famsplit' | 'menscloset' | 'betsafe';
  name: string;
  live?: boolean;
  stack: string[];
  color: string;
  href?: string;
  featured: boolean;
  year: string;
};

export const projects: Project[] = [
  {
    id: 'geldflus',
    name: 'GeldFlus',
    live: true,
    stack: ['Go', 'React', 'PostgreSQL', 'Twilio', 'Webpay', 'Khipu'],
    color: '#3DDC97',
    href: 'https://www.geldflus.com',
    featured: true,
    year: '2026',
  },
  {
    id: 'faro',
    name: 'FARO',
    stack: ['Next.js', 'NestJS', 'PostgreSQL', 'Redis', 'OpenAI'],
    color: '#F4C95D',
    featured: true,
    year: '2025–26',
  },
  {
    id: 'cookly',
    name: 'Cookly',
    stack: ['Go', 'React', 'Flutter', 'MongoDB'],
    color: '#FF6B4A',
    featured: true,
    year: '2025',
  },
  {
    id: 'consultacheck',
    name: 'ConsultaCheck',
    stack: ['Next.js', 'Express', 'MongoDB'],
    color: '#4C8DFF',
    featured: true,
    year: '2025',
  },
  {
    id: 'borderio',
    name: 'BorderioSport',
    stack: ['React', 'Express', 'MongoDB'],
    color: '#2EE6A6',
    featured: false,
    year: '2024',
  },
  {
    id: 'sobrecarga',
    name: 'Sobrecarga',
    stack: ['React', 'Vite', 'Tailwind'],
    color: '#FF3D8A',
    featured: false,
    year: '2024',
  },
  {
    id: 'famsplit',
    name: 'FamSplit',
    stack: ['React', 'Express', 'MongoDB'],
    color: '#A78BFA',
    featured: false,
    year: '2024',
  },
  {
    id: 'menscloset',
    name: 'MensCloset',
    stack: ['React Native', 'Expo'],
    color: '#C4A574',
    featured: false,
    year: '2024',
  },
  {
    id: 'betsafe',
    name: 'BetSafe',
    stack: ['Python', 'FastAPI', 'React'],
    color: '#F5C518',
    featured: false,
    year: '2025',
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const moreProjects = projects.filter((p) => !p.featured);

export type StackGroup = {
  id: 'front' | 'back' | 'data' | 'integrations' | 'ai' | 'team';
  core: string[];
  also: string[];
};

export const stacks: StackGroup[] = [
  {
    id: 'front',
    core: ['TypeScript', 'React', 'Next.js'],
    also: ['JavaScript', 'Tailwind CSS', 'Vite', 'React Native', 'Flutter'],
  },
  {
    id: 'back',
    core: ['Node.js', 'NestJS', 'Go'],
    also: ['Express', 'Gin', 'Python', 'FastAPI', 'PHP'],
  },
  {
    id: 'data',
    core: ['SQL', 'PostgreSQL'],
    also: ['MySQL', 'SQL Server', 'MongoDB', 'Redis', 'BullMQ'],
  },
  {
    id: 'integrations',
    core: ['REST', 'SOAP'],
    also: ['Webpay', 'Khipu', 'Twilio / WhatsApp', 'JWT / SSO', 'dataHarmonization'],
  },
  {
    id: 'ai',
    core: ['OpenAI'],
    also: ['Chatbots'],
  },
  {
    id: 'team',
    core: ['Docker', 'Agile / Scrum'],
    also: ['Git / GitHub', 'GitHub Actions', 'Postman', 'clientWork'],
  },
];
