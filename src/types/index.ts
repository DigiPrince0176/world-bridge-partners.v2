export type PageId =
  | 'home'
  | 'services'
  | 'services/executive-recruiting'
  | 'services/it-contract-staffing'
  | 'industries'
  | 'industries/banking'
  | 'industries/equipment-leasing-financing'
  | 'industries/food-beverage-dairy-pet-food'
  | 'industries/healthcare-software-services'
  | 'industries/information-technology'
  | 'industries/insurance'
  | 'industries/legal'
  | 'industries/manufacturing'
  | 'industries/medtech-life-sciences'
  | 'industries/steel-metals-oil-gas'
  | 'industries/wealth-management-investment'
  | 'join-us'
  | 'join-us/for-recruiter'
  | 'join-us/for-candidate'
  | 'about-us'
  | 'about-us/functional-expertise'
  | 'about-us/the-worldbridge-advantage'
  | 'about-us/leadership-team'
  | 'about-us/affiliate-partners'
  | 'about-us/our-consultants'
  | 'about-us/vision-and-values'
  | 'contact-us';

export interface PracticeLeader {
  name: string;
  title: string;
  phone?: string;
  email?: string;
  image?: string;
}

export interface IndustryItem {
  id: string;
  name: string;
  slug?: string;
  image: string;
  externalLink: string;
  description: string;
  sampleRoles: string[];
  keyDisciplines?: string[];
}

export interface IndustryDetail extends Omit<IndustryItem, 'sampleRoles'> {
  sampleRoles?: string[];
  subtitle: string;
  intro: string;
  heroImage?: string;
  overviewParagraphs: string[];
  practiceLeaders: PracticeLeader[];
  phone: string;
  email: string;
  professionalsWePlace: string[];
  keyDisciplines: string[];
  recruitingExpertise: string[];
  worldBridgeWayPoints: Array<{ title: string; desc: string }>;
}

export interface PracticeArea {
  id: string;
  name: string;
  leadTitle: string;
  description: string;
}

export interface WbpPrinciple {
  number: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
}

