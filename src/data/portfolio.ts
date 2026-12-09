export const profile = {
  name: 'Paul Barnett',
  initials: 'PB',
  role: 'Senior Developer, Bronze Labs',
  base: 'Shrewsbury, UK',
  experience: '13 years',
  status: 'Open to senior & lead roles',
};

export const nav = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Work', href: '#work' },
  { label: 'Contact', href: '#contact' },
];

export const stripItems = ['Node.js', 'GraphQL', 'Azure', 'TypeScript', 'PostgreSQL', 'PHP', 'Python', 'Docker', '13 years shipping'];

export const toolbox = ['Node.js', 'TypeScript', 'GraphQL', 'Azure', 'PostgreSQL', 'PHP', 'Python', 'Docker', 'CI/CD', 'REST'];

export const figures = [
  { value: '13+', label: 'Years' },
  { value: '4', label: 'Languages' },
  { value: 'BSc', label: 'CompSci' },
];

export type Tint = 'accent' | 'warm' | 'green';

export const projects: { title: string; description: string; glyph: string; stack: string[]; href: string; tint: Tint }[] = [
  {
    title: 'Care Management API',
    description: 'GraphQL services for scheduling, care plans and medication records.',
    glyph: '{ }',
    stack: ['Node', 'GraphQL', 'Azure'],
    href: '#',
    tint: 'accent',
  },
  {
    title: 'Event Pipeline',
    description: "Queue-driven processing for audit trails and notifications that doesn't drop messages.",
    glyph: '→→',
    stack: ['Service Bus', 'TypeScript'],
    href: '#',
    tint: 'warm',
  },
  {
    title: 'Platform Migration',
    description: 'A PHP monolith moved to modular services, with zero downtime.',
    glyph: '⇄',
    stack: ['PHP', 'Node', 'Docker'],
    href: '#',
    tint: 'green',
  },
];

export const jobs = [
  {
    years: '2023 — Now',
    title: 'Senior Backend Developer',
    company: 'Bronze Labs',
    description: 'Node.js/GraphQL services for an AI-led social care management platform hosted on Azure.',
    current: true,
  },
  {
    years: '2018 — 2023',
    title: 'Web Developer/Senior Web Developer',
    company: 'Reech',
    description: 'Agency specialising in PHP development and SaaS projects and custom API integrations.',
  },
  {
    years: '2013 — 2018',
    title: 'Web Developer',
    company: 'Lighthouse',
    description: 'Marketing agency building Wordpress sites.',
  },
];

export const cvHref = '/paul-barnett-cv.pdf';

export const contactLinks = [
  // { label: 'hello@example.com', kind: 'Email', href: 'mailto:hello@example.com' },
  { label: 'github.com/paul-barnett-91', kind: 'GitHub', href: 'https://github.com/paul-barnett-91' },
  { label: 'linkedin.com/in/paul-barnett', kind: 'LinkedIn', href: 'https://www.linkedin.com/in/paul-barnett-5a11286a/' },
];

// Web3Forms access keys are public by design: they are sent in the page's HTML.
export const contactForm = {
  endpoint: 'https://api.web3forms.com/submit',
  accessKey: '7c5b155e-22cf-4b40-aeda-e6a2270376c0',
  subject: 'New message from your portfolio',
};
