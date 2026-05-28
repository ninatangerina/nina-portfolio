export interface CaseStudy {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  tags: string[];
  context: string;
  problem: string;
  steps: string[];
  outcomes: string[];
}

export const caseStudies: CaseStudy[] = [
  {
    id: '1',
    slug: 'cmx-offer',
    title: 'CMX Offer',
    subtitle: 'Unifying a Fragmented eCommerce Ecosystem',
    image: 'https://source.unsplash.com/1200x600/?ecommerce,interface',
    imageAlt: 'eCommerce interface showing unified product tools',
    tags: ['eCommerce', 'Systems Thinking', 'Design Ops', 'Enterprise UX', 'Cross-functional Alignment'],
    context:
      "Dell's legacy go-to-market systems didn't translate cleanly into eCommerce capabilities. IT was executing an accelerated program to rebuild internal commerce management tools from scratch — PIM, ANAV, MAC, and Taxonomy — while keeping operations fully uninterrupted. These four tools were treated as separate products, even though they were part of the same end-to-end Offer journey with nearly identical behaviors. Nina joined to provide senior UX leadership across the Offer space.",
    problem:
      "Merchandisers were deeply dissatisfied. Tools used tabular layouts that made information hard to scan, visually inconsistent components that increased cognitive load, and fragmented interaction patterns that forced users to constantly reorient themselves. Meanwhile, IT teams were under intense deadline pressure and focused almost entirely on technical wiring — usability wasn't on their radar.",
    steps: [
      'Structured usability assessment — Identified major usability and accessibility issues across all four tools and transformed findings into an educational presentation for Software Engineers, with visual examples and clear solutioning rationale.',
      'Discovery and journey mapping — Conducted user interviews, mapped tool-specific scenarios and end-to-end journeys, and translated prioritized business and IT requirements into validated, high-fidelity design concepts.',
      'WYSIWYG authoring experience — Designed an immersive, intuitive authoring experience for managing Technical Specifications — the core workflow for merchandisers. Extended the same solution into ANAV to accelerate engineering implementation and drive adoption.',
      'Systems thinking across tools — Proactively analyzed the Offer ecosystem as a whole: shared information architecture, recurring behaviors, and component usage. Mapped the risks of treating the tools independently. Translated findings into a data-backed presentation for IT and Business leadership.',
      'Capability-based planning — Influenced CMX leadership to shift from managing four separate tool backlogs to operating as one unified capability set with shared patterns: Collections, Templates, and Contextual Authoring.',
      'Delivery infrastructure — Introduced Jira Design Timelines and structured weekly Offer Design Syncs to improve accountability, predictability, and cross-team coordination.',
    ],
    outcomes: [
      '4 separate offer tool backlogs collapsed into 1 unified capability set',
      'IT intake accelerated through consistent, implementation-ready specs and shared patterns',
      'Leadership shifted strategy on design-led evidence — from siloed delivery to reusable foundations',
      'Merchandiser satisfaction improved through clearer, more consistent tooling',
    ],
  },
  {
    id: '2',
    slug: 'supply-chain-dashboard',
    title: 'Supply Chain Dashboard',
    subtitle: 'AI-Assisted Product Transition',
    image: 'https://source.unsplash.com/1200x600/?dashboard,data',
    imageAlt: 'Data dashboard showing supply chain metrics',
    tags: ['Data Visualization', 'AI', 'Dashboard Design', 'Supply Chain'],
    context:
      "Dell's Supply Chain and Merchandising teams needed a way to review AI-generated product configuration recommendations — comparing current and new-generation fixed offers for items in stock during product line transitions.",
    problem:
      'The process previously relied entirely on manual workflows across Domino, Excel, and Power BI — tools that weren\'t integrated and forced teams to piece together information from disconnected sources.',
    steps: [
      'Designed a dashboard that allowed Supply Chain and Merchandising teams to review AI-generated product config recommendations side by side. The tool replaced manual workflows and gave teams a single, integrated view for decision-making.',
    ],
    outcomes: [
      'Eliminated manual dependencies on three separate tools',
      'Gave Supply Chain teams the visibility they needed to act on AI recommendations with confidence',
    ],
  },
  {
    id: '3',
    slug: 'esg-central',
    title: 'ESG Central',
    subtitle: 'Knowledge Platform for Marketing & Sales',
    image: 'https://source.unsplash.com/1200x600/?sustainability,knowledge',
    imageAlt: 'Knowledge platform interface for ESG content',
    tags: ['Information Architecture', 'Enterprise UX', 'Knowledge Management'],
    context:
      "Dell's Marketing IT needed a centralized platform for Environmental, Social, and Governance content — a way for 4,000+ Marketing and Sales team members to search, discover, and access ESG articles and assets efficiently.",
    problem: '',
    steps: [
      "Designed and launched ESG Central — a knowledge platform built on SharePoint and Coveo, enabling intuitive search and structured navigation across Dell's ESG content.",
    ],
    outcomes: [
      'Centralized ESG articles and assets for 4,000+ Marketing and Sales team members',
      'Streamlined information discovery and improved productivity across the organization',
    ],
  },
  {
    id: '4',
    slug: 'ai-bot-nda',
    title: 'AI Bot for NDA Redline Review',
    subtitle: 'Legal Document Intelligence',
    image: 'https://source.unsplash.com/1200x600/?ai,legal',
    imageAlt: 'AI-assisted legal document review interface',
    tags: ['Conversational UX', 'AI/NLP', 'Legal Tech', 'Dashboard Design'],
    context:
      "Dell's legal team needed a faster way to handle first-level NDA clause reviews — a process that was manual, time-consuming, and created bottlenecks for legal stewards.",
    problem: '',
    steps: [
      'Designed the conversational bot workflows for a legal AI/NLP bot that automated first-level NDA clause reviews. Also designed the UI for the metrics dashboard, integrating it with the NDA Direct tool to surface review results and negotiation data.',
    ],
    outcomes: [
      'Enabled faster decision-making in the NDA review process',
      "Reduced first-level review burden for Dell's legal team",
    ],
  },
];
