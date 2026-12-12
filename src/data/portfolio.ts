export const profile = {
  name: 'Axel Carlos Lopez',
  role: 'Full Stack Developer',
  summary: 'I build web apps, APIs and AI integrations with TypeScript, Node.js and AWS. At SOS Contador, I automate accounting workflows and connect AI assistants to financial software.',
  resumeSummary: 'Full stack developer with 2+ years of experience building web apps and APIs with TypeScript, Node.js and Svelte. I integrate AI assistants with financial software and automate document workflows on AWS.',
  email: 'lopezaxelcarlos@gmail.com',
  linkedIn: 'axelcarloslopez',
  github: 'lopezac',
  domain: 'axellopez.dev',
};

export const contacts = {
  email: { label: 'Email', text: profile.email, href: `mailto:${profile.email}` },
  linkedin: { label: 'LinkedIn', text: profile.linkedIn, href: `https://www.linkedin.com/in/${profile.linkedIn}` },
  github: { label: 'GitHub', text: profile.github, href: `https://github.com/${profile.github}` },
  portfolio: { label: 'Portfolio', text: profile.domain, href: `https://${profile.domain}` },
};

export const experience = {
  company: 'SOS Contador',
  title: 'Full Stack Developer',
  startDate: '2024-11',
  startLabel: 'Nov 2024',
  cases: [
    {
      title: 'AI integrations and developer portal',
      description: 'I brought five APIs into one SvelteKit portal with interactive OpenAPI docs. I also built an MCP server that lets Claude and ChatGPT run over 40 read-only queries, from listing sales to checking account balances. Users sign in with OAuth and choose which company the assistant can access.',
      bullets: [
        'Built a SvelteKit developer portal with interactive OpenAPI docs for 5 APIs and a Model Context Protocol (MCP) server exposing 40+ read-only accounting tools.',
        'Implemented single sign-on (SSO) and OAuth 2.1 with PKCE to restrict Claude and ChatGPT to the data each user can access for their selected company.',
      ],
    },
    {
      title: 'Automated ticket analysis',
      description: 'A scheduled workflow uses Claude Code to investigate my Jira issues and Freshdesk tickets. It checks the relevant code in read-only mode and prepares a report for me to review. I used Python and Bash to coordinate the analysis, handle retries and send notifications.',
      bullets: [
        'Automated ticket analysis with Claude Code, Python and Bash. The workflow investigates Jira and Freshdesk issues in read-only mode and prepares reports for review.',
      ],
    },
    {
      title: 'Document signing and delivery',
      description: 'I built Ofinube’s signing flow in Svelte and Node.js. Employees can sign a payslip on their phone. The service generates a signed PDF and notifies the payroll system. If the notification fails, the employee still has access to the signed document.',
      bullets: [
        'Built a document signing workflow in Svelte, Express and PostgreSQL that captures signatures, regenerates PDFs and reports signing status to the payroll system.',
        'Migrated the PDF engine to TypeScript and automated document processing and delivery with AWS Lambda, SQS and Step Functions.',
      ],
    },
    {
      title: 'APIs and cloud infrastructure',
      description: 'I migrated accounting APIs to TypeScript and Hono, added functional tests against SQL Server and implemented permission checks in NestJS. I also set up GitHub Actions pipelines that run tests before deploying to AWS, including Ofinube’s backend on ECS Fargate.',
      bullets: [
        'Rebuilt accounting APIs with TypeScript and Hono, added functional tests against SQL Server and automated AWS deployments with GitHub Actions, Docker and Terraform.',
      ],
    },
  ],
};

export const skills = [
  { label: 'Programming', items: ['TypeScript', 'JavaScript', 'Python', 'Java'] },
  { label: 'Frontend', items: ['Svelte', 'SvelteKit', 'HTML', 'CSS', 'Tailwind CSS'] },
  { label: 'Backend', items: ['Node.js', 'NestJS', 'Express', 'Hono', 'REST APIs', 'OpenAPI'] },
  { label: 'AI & Automation', items: ['MCP', 'AI agents', 'Claude Code', 'Workflow automation'] },
  { label: 'Databases', items: ['PostgreSQL', 'SQL Server', 'DynamoDB'] },
  { label: 'AWS', items: ['Lambda', 'EC2', 'ECS', 'Fargate', 'RDS', 'S3', 'SQS', 'API Gateway', 'CloudWatch'] },
  { label: 'Testing & DevOps', items: ['Vitest', 'Playwright', 'Docker', 'Terraform', 'Git', 'GitHub Actions', 'CI/CD'] },
];

export const education = {
  university: 'Universidad de Buenos Aires',
  faculty: 'Facultad de Ingeniería',
  degree: 'Computer Engineering',
  startDate: '2023',
  startLabel: '2023',
};

type PersonalProject = {
  title: string;
  description: string;
  technologies: string[];
  repository: string;
  demo?: string;
  resumeSummary: string;
  resumePriority?: number;
};

export const personalProjects: PersonalProject[] = [];
