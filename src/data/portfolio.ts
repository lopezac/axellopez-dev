import GitHubIcon from '../assets/github.svg';
import GmailIcon from '../assets/gmail.svg';
import LinkedInIcon from '../assets/linkedin.svg';

export const profile = {
  givenNames: 'Axel Carlos',
  surname: 'Lopez',
  role: 'Full Stack Developer',
  summary: 'I build web applications and APIs for accounting and business workflows, from the interfaces people use to the services behind them.',
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/axelcarloslopez', icon: LinkedInIcon },
    { label: 'GitHub', href: 'https://github.com/lopezac', icon: GitHubIcon },
    { label: 'Email', href: 'mailto:lopezaxelcarlos@gmail.com', icon: GmailIcon },
  ],
};

export const experience = {
  company: 'SOS Contador',
  title: 'Full Stack Developer',
  startDate: '2024-11',
  startLabel: 'Nov 2024',
  summary: 'My work includes building and maintaining APIs, developing document signing and PDF generation workflows, and automating tests and cloud deployments.',
  technologies: ['TypeScript', 'Node.js', 'SvelteKit', 'SQL Server', 'PostgreSQL', 'AWS'],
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
