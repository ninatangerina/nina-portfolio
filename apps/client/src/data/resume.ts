export interface Role {
  title: string;
  company: string;
  period: string;
  description: string;
  bullets: string[];
}

export interface Education {
  degree: string;
  institution: string;
  year: string;
}

export interface Certification {
  name: string;
  issuer: string;
  year: string;
}

export const dellRoles: Role[] = [
  {
    title: 'User Interface Principal Engineer, Digital Commerce Experience (i8)',
    company: 'Dell Technologies',
    period: '2022–2026',
    description:
      "Senior UX leadership across Dell's internal eCommerce tooling — the platforms merchandisers use to create, manage, and syndicate product offers to Dell.com and Amazon.",
    bullets: [],
  },
  {
    title: 'Product Design Advisor, Dell Digital Design',
    company: 'Dell Technologies',
    period: '2020–2022',
    description:
      'Participated in the library design, communication experience, and launch of the Dell Design System (DDS 2.0). Led community and education initiatives supporting 2,000+ designers, PMs, and developers.',
    bullets: [],
  },
  {
    title: 'Product Design Advisor, Dell Research, Development, and Innovation Center',
    company: 'Dell Technologies',
    period: '2018–2020',
    description:
      "Led a team of 15+ designers at Dell's major R&D center in Brazil. Oversaw digital and marketing needs, managed design strategy and progress on 20+ R&D projects across diverse organizations, and contributed as a Product Designer across 10+ R&D projects.",
    bullets: [],
  },
];

export const priorRoles: Role[] = [
  {
    title: 'Marketing and Design Manager',
    company: '',
    period: '2017',
    description: 'Overseeing design and marketing strategy across 20+ stores in 3 states.',
    bullets: [],
  },
  {
    title: 'UX Designer & Front-end Analyst',
    company: '',
    period: '2011',
    description:
      'Mapped user flows, developed website pages, and designed ads using design methodologies and TypeScript.',
    bullets: [],
  },
];

export const education: Education[] = [
  {
    degree: 'Technology Degree in Graphic Design',
    institution: 'UniFanor Wyden University, Brazil',
    year: '2018',
  },
  {
    degree: 'Systems Analysis and Development (in progress)',
    institution: 'Faculdade Lourenço Filho',
    year: '',
  },
];

export const certifications: Certification[] = [
  { name: 'Leading Design Teams',                              issuer: 'Aprender Design',     year: '2022' },
  { name: 'Design System & Ops',                              issuer: 'Meiuca',               year: '2021' },
  { name: 'Usability Testing',                                issuer: 'Nielsen Norman Group', year: '2021' },
  { name: 'Information Visualization: Getting Dashboards Right', issuer: 'IxDF',              year: '2021' },
  { name: 'UX Management: Strategy and Tactics',              issuer: 'IxDF',                 year: '2020' },
  { name: 'UX Foundations: Accessibility',                    issuer: 'LinkedIn Learning',    year: '2018' },
];
