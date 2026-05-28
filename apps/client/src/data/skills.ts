export interface SkillCategory {
  name: string;
  items: string[];
  note?: string;
}

export const skillCategories: SkillCategory[] = [
  {
    name: 'Design Practice',
    items: [
      'Product Design',
      'UX Design',
      'Interaction Design',
      'UI Design',
      'Visual Design',
      'Design Systems',
      'Design Ops',
      'Information Architecture',
      'Data Visualization',
      'Accessibility (ACE Levels 1 & 2)',
    ],
  },
  {
    name: 'Research & Strategy',
    items: [
      'User Research',
      'Usability Testing',
      'Stakeholder Interviews',
      'Journey Mapping',
      'Systems Thinking',
      'Evidence-Based Design',
      'Product Strategy',
    ],
  },
  {
    name: 'Tools & Technologies',
    items: [
      'Figma',
      'FigJam',
      'SharePoint',
      'Coveo',
      'Jira',
      'Power BI',
    ],
  },
  {
    name: 'Domain Experience',
    items: [
      'eCommerce',
      'Supply Chain',
      'ESG',
      'R&D',
      'Legal Tech',
      'Compliance Systems',
      'AI/NLP',
      'AR/VR',
    ],
  },
  {
    name: 'Leadership',
    items: [
      'Design Team Leadership',
      'Cross-functional Facilitation',
      'Mentorship',
      'Community Building',
      'Design Ops',
    ],
  },
];

export const accessibilityNote =
  'ACE Levels 1 & 2 certified — accessibility is embedded in practice, not bolted on at the end.';
