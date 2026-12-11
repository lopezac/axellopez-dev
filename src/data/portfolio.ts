export const profile = {
  givenNames: 'Axel Carlos',
  surname: 'Lopez',
  role: 'Full Stack Developer',
  summary: 'I build web applications and APIs for accounting and business workflows, from the interfaces people use to the services behind them.',
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/axelcarloslopez' },
    { label: 'GitHub', href: 'https://github.com/lopezac' },
  ],
};

export const experience = {
  company: 'SOS Contador',
  title: 'Full Stack Developer',
  startDate: '2024-11',
  startLabel: 'Nov 2024',
  summary: 'My work includes building and maintaining APIs, developing document signing and PDF generation workflows, and automating tests and cloud deployments.',
  technologies: ['TypeScript', 'Node.js', 'SvelteKit', 'SQL', 'AWS'],
};

export const education = {
  university: 'University of Buenos Aires',
  faculty: 'Faculty of Engineering (FIUBA)',
  degree: 'Computer Engineering',
  startDate: '2023',
  startLabel: '2023',
};

type PersonalProject = {
  title: string;
  description: string;
  url?: string;
};

export const personalProjects: PersonalProject[] = [];
