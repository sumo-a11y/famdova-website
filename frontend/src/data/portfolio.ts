export interface Industry {
  slug: string;
  num: string;
  name: string;
  short: string;
  desc: string;
  flagship?: boolean;
}

export interface Subsidiary {
  id: string;
  name: string;
  monogram: string;
  industry: string;
  description: string;
  founded: string;
  location: string;
  website?: string;
  flagship?: boolean;
}

export const industries: Industry[] = [
  {
    slug: 'financial-services',
    num: '01',
    name: 'Financial Services',
    short: 'Finance',
    desc: 'Banking, capital, and investment',
  },
  {
    slug: 'technology',
    num: '02',
    name: 'Technology & Digital',
    short: 'Technology',
    desc: 'Software, platforms, AI',
  },
  {
    slug: 'consumer-retail',
    num: '03',
    name: 'Consumer & Retail',
    short: 'Consumer',
    desc: 'Goods, hospitality, lifestyle',
  },
  {
    slug: 'industrial-infrastructure',
    num: '04',
    name: 'Industrial & Infrastructure',
    short: 'Industrial',
    desc: 'Energy, logistics, construction',
  },
  {
    slug: 'agriculture',
    num: '05',
    name: 'Agriculture & Agribusiness',
    short: 'Agriculture',
    desc: 'Farming, processing, food security',
  },
  {
    slug: 'community-impact',
    num: '06',
    name: 'Community & Impact',
    short: 'Community',
    desc: 'Education, healthcare, civic',
  },
];

export const subsidiaries: Subsidiary[] = [
  { id: 'komen-capital', name: 'Komen Capital', monogram: 'KC', industry: 'financial-services', description: 'Private investment and long-horizon capital for the Famdova family of enterprises and selected partners.', founded: '2008', location: 'Monrovia' },
  { id: 'atlas-trust', name: 'Atlas Trust', monogram: 'AT', industry: 'financial-services', description: 'Wealth management and fiduciary services for families and institutional clients across two continents.', founded: '2012', location: 'Monrovia & London' },
  { id: 'mano-microfinance', name: 'Mano Microfinance', monogram: 'MM', industry: 'financial-services', description: 'Inclusive lending for entrepreneurs and small businesses in underbanked communities across West Africa.', founded: '2017', location: 'Monrovia' },
  { id: 'atlantic-bridge', name: 'Atlantic Bridge', monogram: 'AB', industry: 'financial-services', description: 'Trade finance facilitating cross-border commerce between African and global markets.', founded: '2020', location: 'Monrovia & Accra' },
  { id: 'dovecode-labs', name: 'Dovecode Labs', monogram: 'DL', industry: 'technology', description: 'Software engineering studio building productivity and finance tools for emerging markets.', founded: '2018', location: 'Monrovia & Nairobi' },
  { id: 'nimba-cloud', name: 'Nimba Cloud', monogram: 'NC', industry: 'technology', description: 'Cloud infrastructure and managed services tailored to African enterprises.', founded: '2021', location: 'Monrovia' },
  { id: 'famdova-ai', name: 'Famdova AI', monogram: 'FA', industry: 'technology', description: 'Applied machine-learning research focused on language and agricultural use cases.', founded: '2023', location: 'Accra & Boston' },
  { id: 'sankore-networks', name: 'Sankoré Networks', monogram: 'SN', industry: 'technology', description: 'Fibre and wireless telecommunications across Liberia and neighbouring markets.', founded: '2015', location: 'Monrovia' },
  { id: 'liberty-pixel', name: 'Liberty Pixel', monogram: 'LP', industry: 'technology', description: 'Brand design and digital media studio for purpose-driven organisations.', founded: '2019', location: 'Monrovia' },
  { id: 'hearth-and-hand', name: 'Hearth & Hand', monogram: 'HH', industry: 'consumer-retail', description: 'Home goods and household design inspired by craft traditions from across West Africa.', founded: '2019', location: 'Monrovia & Lagos' },
  { id: 'mano-coffee', name: 'Mano Coffee', monogram: 'MC', industry: 'consumer-retail', description: 'Specialty coffee roasting and a growing chain of neighbourhood cafés.', founded: '2016', location: 'Monrovia' },
  { id: 'sankofa-apparel', name: 'Sankofa Apparel', monogram: 'SA', industry: 'consumer-retail', description: 'Ready-to-wear apparel produced by partner ateliers across Liberia and Ghana.', founded: '2018', location: 'Monrovia' },
  { id: 'famdova-energy', name: 'Famdova Energy', monogram: 'FE', industry: 'industrial-infrastructure', description: 'Renewable energy generation and rural electrification across West Africa.', founded: '2014', location: 'Monrovia' },
  { id: 'mano-logistics', name: 'Mano Logistics', monogram: 'ML', industry: 'industrial-infrastructure', description: 'Freight forwarding, warehousing, and supply-chain services across the region.', founded: '2015', location: 'Monrovia' },
  { id: 'concord-construction', name: 'Concord Construction', monogram: 'CC', industry: 'industrial-infrastructure', description: 'Real estate development and civil construction across residential and commercial sectors.', founded: '2010', location: 'Monrovia' },
  { id: 'atlantic-power', name: 'Atlantic Power', monogram: 'AP', industry: 'industrial-infrastructure', description: 'Independent power producer focused on hybrid solar-and-grid generation.', founded: '2020', location: 'Monrovia' },
  { id: 'famdova-farms', name: 'Famdova Farms', monogram: 'FF', industry: 'agriculture', description: 'Sustainable cocoa, coffee, and food-crop farming on certified-organic acreage.', founded: '2013', location: 'Bong County' },
  { id: 'komen-mills', name: 'Komen Mills', monogram: 'KM', industry: 'agriculture', description: 'Grain processing and staple-food production serving local markets and aid distribution.', founded: '2016', location: 'Bong County' },
  { id: 'sankofa-foods', name: 'Sankofa Foods', monogram: 'SF', industry: 'agriculture', description: 'Branded foods and food-security partnerships across West African markets.', founded: '2019', location: 'Monrovia' },
  { id: 'famdova-academy', name: 'Famdova Academy', monogram: 'FA', industry: 'community-impact', description: 'A professional education academy advancing shared dignity through skills, empathy, and leadership training across five certificate tracks.', founded: '2024', location: 'Monrovia, Liberia', flagship: true },
  { id: 'komen-foundation', name: 'Komen Foundation', monogram: 'KF', industry: 'community-impact', description: 'Education and community development programmes in Liberia and across the diaspora.', founded: '2008', location: 'Monrovia' },
  { id: 'famdova-health', name: 'Famdova Health', monogram: 'FH', industry: 'community-impact', description: 'Community health clinics and maternal-care services in rural counties.', founded: '2020', location: 'Nimba & Bong' },
];

export interface CertificateTrack {
  name: string;
  purpose: string;
  audience: string;
  duration: string;
  levels: string;
  modes: string;
  technology: string;
  collaborators: string;
  modules?: string[];
  courses?: string[];
}

export interface AcademyOverview {
  intro: string;
  trainingStructure: string;
  industriesExpertise: string;
  certification: string;
  collaborators: string;
}

export interface SubsidiaryDetail {
  tagline: string;
  companyOverview: string;
  academyOverview?: AcademyOverview;
  trainingContents?: string[];
  certificateTracks?: CertificateTrack[];
}

const sharedCollaborators =
  'International development partners, government agencies, business incubators & accelerators, embassies & academic institutions, private sector & corporate partners.';
const sharedModes = 'In-person and online approaches, peer mentorship and community showcase.';
const sharedTechnology = 'Both traditional physical training tools and online training resources.';
const sharedDuration = '3 months to 1 year';
const sharedLevels = 'Beginner, Intermediate & Professional';

export const subsidiaryDetails: Record<string, SubsidiaryDetail> = {
  'famdova-academy': {
    tagline: 'Journey to accelerate shared dignity.',
    companyOverview:
      'Famdova LLC is working toward igniting shared values in human dignity through alternative actions. We envision human rights through shared dignity guided by commitment, inclusivity and authenticity. We are delivering inclusive solutions in marketing, finance, technology, infrastructure and community impact.',
    academyOverview: {
      intro:
        'Famdova Academy is a professional education academy designed to uproot systemic inequalities by empowering individuals and institutions with the skills, empathy, and leadership frameworks needed to champion human worth.',
      trainingStructure:
        'Our training courses are dynamic, inclusive and diversified, serving cross sections of cultural interest and sectors. We have a blended delivery model, leveraging in-person and online sections with a practical, project-driven design.',
      industriesExpertise:
        'The training is facilitated by well-trained industry experts who are published authors and professional leaders. They focus on practical, real-world scenarios and applications rather than theories.',
      certification:
        'We offer licensed certificates and diplomas that enhance a candidate’s credibility and competence in the job market as well as in private sector enterprises. We particularly offer certificate and diploma courses.',
      collaborators: sharedCollaborators,
    },
    trainingContents: [
      'General Professional Certificate Courses',
      'Entrepreneurship Management Professional Certificate Course',
      'Agribusiness Enterprise Management Certificate Course',
      'Education Management & Administration Certificate Course',
      'Healthcare Management & Administration Professional Certificate Course',
    ],
    certificateTracks: [
      {
        name: 'General Professional Certificates',
        purpose:
          'Designed to cultivate an equitable, inclusive workplace where every individual’s worth is honoured. Moving beyond traditional hard skills, it equips teams with the frameworks of empathy, mutual respect and ethical engagement. Its goal is to build cultures of belonging that prevent discrimination and marginalization.',
        audience:
          'Aspiring and professional leaders, advocates, teachers and facilitators, peacekeepers.',
        duration: sharedDuration,
        levels: sharedLevels,
        modes: sharedModes,
        technology: sharedTechnology,
        collaborators: sharedCollaborators,
        courses: [
          'Dignity in the Workplace and Harassment Prevention',
          'Compassionate Leadership & Communication',
          'Healthcare & Human Rights',
          'Inclusive Customer & Community Engagement',
          'Compassionate Communication & De-Escalation',
          'Inclusive Leadership & Allyship',
          'Dignity Intelligence and Emotional Intelligence',
          'Accessible Career Readiness (vocational and life skills)',
          'Inclusive Pedagogy & Cultural Humility',
          'Leadership Through Adversity',
          'Learning Analytics',
        ],
      },
      {
        name: 'Entrepreneurship Management Professional Certificate Course',
        purpose:
          'Designed to balance practical business-building skills with a strong focus on social impact, equity, and empowerment. This course provides practical business leadership orientation for employees, producers and distributors.',
        audience:
          'Aspiring and early-stage founders, small business owners, corporate innovators (intrapreneurs).',
        duration: sharedDuration,
        levels: sharedLevels,
        modes: sharedModes,
        technology: sharedTechnology,
        collaborators: sharedCollaborators,
        modules: [
          'The Entrepreneurial Mindset & Ideation',
          'Basic Business & Financial Literacy',
          'Business Strategy & Go-To-Market',
          'Innovation & Prototype Development',
          'Resource Mobilization & Access to Funding',
        ],
      },
      {
        name: 'Agribusiness Enterprise Management Certificate Course',
        purpose:
          'Designed to empower agricultural workers, smallholder farmers, and entrepreneurs with business and leadership skills. The goal is to eradicate poverty and exploitation by shifting the narrative of farming from subsistence to profitable, sustainable and respectful entrepreneurship.',
        audience:
          'Aspiring and emerging agripreneurs, rural and cooperative leaders, development professionals and advisors.',
        duration: sharedDuration,
        levels: sharedLevels,
        modes: sharedModes,
        technology: sharedTechnology,
        collaborators: sharedCollaborators,
        modules: [
          'Sustainable Agriculture & Agroecology',
          'Farm Management & Economic Viability',
          'Business & Cooperative Development',
          'Community & Social Responsibility',
        ],
      },
      {
        name: 'Education Management & Administration Certificate Course',
        purpose:
          'Designed to equip educational leaders with the core competencies required to operate high-performing institutions while ensuring every member of the school community feels valued, respected, and heard. The course provides the practical, day-to-day frameworks for inclusive and equity-driven leadership.',
        audience:
          'School administrators and principals, emerging teacher-leaders, diversity-equity-inclusion (DEI) coordinators, education ministry officials.',
        duration: sharedDuration,
        levels: sharedLevels,
        modes: sharedModes,
        technology: sharedTechnology,
        collaborators: sharedCollaborators,
        modules: [
          'Educational Equity and Diversity',
          'Trauma-Informed Practice in Education',
          'Dignity Curriculum Facilitation',
          'Leading Institutional Change',
          'Motivating Staff & Teams',
          'Resource and Program Management',
          'Cross-Cultural Communication in Education',
          'Community-Connected Schools',
        ],
      },
      {
        name: 'Healthcare Management & Administration Professional Certificate Course',
        purpose:
          'Designed to equip professionals with operational skills that prioritize human-centered care. It aims to fundamentally transform the way healthcare environments are led and structured.',
        audience:
          'Clinical managers & department heads, health administrative executives, patient experience directors, healthcare educators and dignity champions.',
        duration: sharedDuration,
        levels: sharedLevels,
        modes: sharedModes,
        technology: sharedTechnology,
        collaborators: sharedCollaborators,
        modules: [
          'Introduction to Healthcare Management and Administration',
          'Cross-Cultural & Compassionate Care',
          'Clinical Excellence & Austere Medicine',
          'Ethics & Boundaries in Healthcare',
          'Health Equity & Leadership',
        ],
      },
    ],
  },
};

export const continentsServed = 4;

export const totalSubsidiaries = subsidiaries.length;

export function countByIndustry(slug: string): number {
  return subsidiaries.filter((s) => s.industry === slug).length;
}

export function industryBySlug(slug: string): Industry | undefined {
  return industries.find((i) => i.slug === slug);
}

export function industryLabel(slug: string): string {
  return industryBySlug(slug)?.name ?? slug;
}

export function getSubsidiaryById(id: string): Subsidiary | undefined {
  return subsidiaries.find((s) => s.id === id);
}

export function getSubsidiaryDetail(id: string): SubsidiaryDetail | undefined {
  return subsidiaryDetails[id];
}

export function hasSubsidiaryDetail(id: string): boolean {
  return id in subsidiaryDetails;
}
