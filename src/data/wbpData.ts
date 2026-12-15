import { IndustryItem, IndustryDetail, PracticeArea, WbpPrinciple } from '../types';
import bankingImg from '../assets/images/banking_headquarters_1796128428451.jpg';
import bankingBoardroomImg from '../assets/images/banking_boardroom_1796128791748.jpg';
import equipmentImg from '../assets/images/equipment_fleet_1796128429187.jpg';
import equipmentLogisticsImg from '../assets/images/equipment_logistics_1796128792772.jpg';
import foodImg from '../assets/images/food_facility_1796128429751.jpg';
import foodLaboratoryImg from '../assets/images/food_laboratory_1796128792795.jpg';
import healthtechImg from '../assets/images/healthtech_workstation_1796128431256.jpg';
import cloudDatacenterImg from '../assets/images/cloud_datacenter_1796128431322.jpg';
import legalLibraryImg from '../assets/images/legal_library_1796128792653.jpg';
import manufacturingAutomationImg from '../assets/images/manufacturing_automation_1796128793612.jpg';
import medtechLaboratoryImg from '../assets/images/medtech_laboratory_1796128794422.jpg';
import steelEnergyImg from '../assets/images/steel_energy_plant_1796128431425.jpg';

// Official WorldBridge Partners top hero images & clean non-people secondary industry visuals
const driveBankingHero = 'https://worldbridgepartners.com/wp-content/uploads/2025/05/Banking.jpg';
import driveBankingSecondary from '../assets/images/industries/banking_hero_new.jpg';
const driveEquipmentHero = 'https://worldbridgepartners.com/wp-content/uploads/2025/05/Equipement-Leasing-Finanace.jpg';
import driveEquipmentSecondary from '../assets/images/industries/equipment_hero_new.jpg';
const driveFoodHero = 'https://worldbridgepartners.com/wp-content/uploads/2025/05/Food-Beverage-Dairy-Pet-Food.jpg';
import driveFoodSecondary from '../assets/images/industries/food_hero_new.jpg';
const driveHealthtechHero = 'https://worldbridgepartners.com/wp-content/uploads/2025/05/Healthcare-Software-Services.png';
import driveHealthtechSecondary from '../assets/images/industries/healthtech_hero_new.jpg';
const driveItHero = 'https://worldbridgepartners.com/wp-content/uploads/2025/05/Information-Technology.jpg';
import driveItSecondary from '../assets/images/industries/it_hero_new.jpg';
const driveInsuranceHero = 'https://worldbridgepartners.com/wp-content/uploads/2025/09/Insurance-Industry.jpg';
import driveInsuranceSecondary from '../assets/images/industries/insurance_hero_new.jpg';
const driveLegalHero = 'https://worldbridgepartners.com/wp-content/uploads/2025/05/Legal.jpg';
import driveLegalSecondary from '../assets/images/industries/legal_hero_new.jpg';
const driveManufacturingHero = 'https://worldbridgepartners.com/wp-content/uploads/2025/05/Manufacturing.jpg';
import driveManufacturingSecondary from '../assets/images/industries/manufacturing_hero_new.jpg';
const driveMedtechHero = 'https://worldbridgepartners.com/wp-content/uploads/2025/05/Copy-of-Final-Industry-Images-scaled.jpg';
import driveMedtechSecondary from '../assets/images/industries/medtech_hero_new.jpg';
const driveSteelHero = 'https://worldbridgepartners.com/wp-content/uploads/2024/10/oil-gas-steel-metals-banner-1300x475-1.jpg';
import driveSteelSecondary from '../assets/images/industries/steel_hero_new.jpg';
const driveWealthHero = 'https://worldbridgepartners.com/wp-content/uploads/2025/05/Wealth-Management-Investment.jpg';
import driveWealthSecondary from '../assets/images/industries/wealth_hero_new.jpg';

export const WBP_LOGO_URL = '/assets/aistudio/retina-logo_300741a6.png';

export const WBP_IMAGES = {
  homeHero: '/golden-hour-bridge.png',
  servicesHero: 'https://worldbridgepartners.com/wp-content/uploads/2025/05/Services-Pages-Veterans-Glass-City-Skyway.jpg',
  joinUsHero: 'https://worldbridgepartners.com/wp-content/uploads/2025/05/Join-Us-Page-use-Mike-OCallaghan%E2%80%93Pat-Tillman-Memorial-Bridge.jpg',
  aboutUsHero: 'https://worldbridgepartners.com/wp-content/uploads/2025/05/Final-Industry-Images.jpg',
  contactUsHero: 'https://worldbridgepartners.com/wp-content/uploads/2025/05/Contact-Us-PageHope-Memorial-Bridge-Cleveland.jpg',
  bankingIndustry: bankingImg,
  bankingBoardroom: bankingBoardroomImg,
  equipmentIndustry: equipmentImg,
  equipmentLogistics: equipmentLogisticsImg,
  foodIndustry: foodImg,
  foodLaboratory: foodLaboratoryImg,
  healthcareSoftwareIndustry: healthtechImg,
  itContractVisual: cloudDatacenterImg,
  legalLibrary: legalLibraryImg,
  manufacturingAutomation: manufacturingAutomationImg,
  medtechLaboratory: medtechLaboratoryImg,
  steelEnergyIndustry: steelEnergyImg,
};

export const INDUSTRY_PAGE_IMAGES = {
  banking: {
    hero: driveBankingHero,
    secondary: driveBankingSecondary,
  },
  equipmentLeasingFinancing: {
    hero: driveEquipmentHero,
    secondary: driveEquipmentSecondary,
  },
  foodBeverageDairyPetFood: {
    hero: driveFoodHero,
    secondary: driveFoodSecondary,
  },
  healthcareSoftwareServices: {
    hero: driveHealthtechHero,
    secondary: driveHealthtechSecondary,
  },
  informationTechnology: {
    hero: driveItHero,
    secondary: driveItSecondary,
  },
  insurance: {
    hero: driveInsuranceHero,
    secondary: driveInsuranceSecondary,
  },
  legal: {
    hero: driveLegalHero,
    secondary: driveLegalSecondary,
  },
  manufacturing: {
    hero: driveManufacturingHero,
    secondary: driveManufacturingSecondary,
  },
  medtechLifeSciences: {
    hero: driveMedtechHero,
    secondary: driveMedtechSecondary,
  },
  steelMetalsOilGas: {
    hero: driveSteelHero,
    secondary: driveSteelSecondary,
  },
  wealthManagementInvestment: {
    hero: driveWealthHero,
    secondary: driveWealthSecondary,
  },
} as const;

export const WBP_PRINCIPLES: WbpPrinciple[] = [
  {
    number: '01',
    title: 'Specialization',
    shortDesc: 'Deep vertical expertise across dedicated industry practices.',
    fullDesc: 'We don’t generalize. Each search is led by seasoned consultants who have spent decades immersed in your sector, speaking your language, and knowing where the truest leaders reside.',
  },
  {
    number: '02',
    title: 'Service Excellence',
    shortDesc: 'Uncompromising commitment to responsiveness, discretion, and partnership.',
    fullDesc: 'We view every engagement as an extension of your brand in the marketplace, delivering an elevated candidate experience and meticulous communication at every phase.',
  },
  {
    number: '03',
    title: 'Accuracy',
    shortDesc: 'Precise behavioral, cultural, and technical talent alignment.',
    fullDesc: 'Precision over volume. We target high-impact leaders who meet your exact technical criteria and possess the organizational ethos necessary to thrive in your culture.',
  },
  {
    number: '04',
    title: 'Proven Process',
    shortDesc: 'Our structured 360-degree executive recruitment methodology.',
    fullDesc: 'Refined through more than 15,000 successful executive placements, our proprietary 360-degree search protocol leaves no stone unturned in the global talent ecosystem.',
  },
  {
    number: '05',
    title: 'Efficiency',
    shortDesc: 'Accelerated time-to-hire without sacrificing rigor or evaluation depth.',
    fullDesc: 'By utilizing pre-mapped talent pipelines and proactive market intel, we compress traditional search timelines while upholding the most thorough assessment criteria.',
  },
  {
    number: '06',
    title: 'Consultative Approach',
    shortDesc: 'Strategic advisory that extends beyond mere transactional placement.',
    fullDesc: 'We partner as genuine talent advisors, offering strategic counsel on compensation trends, leadership succession, org design, and competitor intelligence.',
  },
];

export const INDUSTRIES_LIST: IndustryItem[] = [
  {
    id: 'banking',
    name: 'Banking',
    image: driveBankingSecondary,
    externalLink: 'https://worldbridgepartners.com/industries/banking/',
    description: 'Executive leadership across commercial banking, retail institutions, regulatory compliance, risk management, and digital transformation.',
    sampleRoles: ['President & CEO', 'Chief Credit Officer', 'Head of Commercial Lending', 'Chief Risk Officer'],
    keyDisciplines: ['Commercial Banking', 'Credit Risk & Underwriting', 'Treasury Services', 'Retail & Digital Banking'],
  },
  {
    id: 'equipment-leasing-financing',
    name: 'Equipment Leasing & Financing',
    image: driveEquipmentSecondary,
    externalLink: 'https://worldbridgepartners.com/industries/equipment-leasing-financing/',
    description: 'Specialized talent solutions across independent financiers, bank-affiliated equipment finance groups, and captive leasing organizations.',
    sampleRoles: ['Managing Director of Syndications', 'VP Business Development', 'Head of Asset Management', 'Chief Underwriting Officer'],
    keyDisciplines: ['Capital Markets & Syndications', 'Vendor Finance Programs', 'Credit & Portfolio Management', 'Asset Valuation'],
  },
  {
    id: 'food-beverage-dairy-pet-food',
    name: 'Food, Beverage, Dairy & Pet Food',
    image: driveFoodSecondary,
    externalLink: 'https://worldbridgepartners.com/industries/food-beverage-dairy-pet-food/',
    description: 'Recruitment for CPG innovators, processing giants, cold-chain logistics, food science R&D, and premium pet nutrition brands.',
    sampleRoles: ['VP of Supply Chain', 'Director of Food Safety & QA', 'Plant Operations Director', 'R&D Product Formulation Lead'],
    keyDisciplines: ['CPG Brand Management', 'Dairy & Fermentation Science', 'Food Safety & FSMA Compliance', 'Pet Nutrition'],
  },
  {
    id: 'healthcare-software-services',
    name: 'Healthcare Software & Services',
    image: driveHealthtechSecondary,
    externalLink: 'https://worldbridgepartners.com/industries/healthcare-software-services/',
    description: 'Transforming clinical workflows and payer systems by recruiting leaders in HealthTech, EHR, health informatics, and managed services.',
    sampleRoles: ['Chief Medical Officer', 'VP of Healthcare Solutions', 'Director of Clinical Informatics', 'VP Client Success'],
    keyDisciplines: ['EHR Integration & Interoperability', 'Revenue Cycle Management', 'Value-Based Care Solutions', 'Digital Health SaaS'],
  },
  {
    id: 'information-technology',
    name: 'Information Technology',
    image: driveItSecondary,
    externalLink: 'https://worldbridgepartners.com/industries/information-technology/',
    description: 'Critical executive and architectural talent in cybersecurity, enterprise cloud infrastructure, software engineering, and AI systems.',
    sampleRoles: ['Chief Information Officer (CIO)', 'Chief Information Security Officer (CISO)', 'VP Engineering', 'Principal Cloud Architect'],
    keyDisciplines: ['Cloud Architecture (AWS/Azure/GCP)', 'Cybersecurity & Zero Trust', 'Enterprise Applications (ERP/CRM)', 'Data & AI Strategy'],
  },
  {
    id: 'insurance',
    name: 'Insurance',
    image: driveInsuranceSecondary,
    externalLink: 'https://worldbridgepartners.com/industries/insurance/',
    description: 'Sourcing elite actuarial, underwriting, brokerage, and executive leadership for P&C, life, reinsurance, and specialty lines.',
    sampleRoles: ['Chief Actuary (FSA/FCAS)', 'VP Specialty Underwriting', 'Head of Claims Management', 'Managing Director - Brokerage'],
    keyDisciplines: ['Property & Casualty (P&C)', 'Life & Health', 'Reinsurance & Catastrophe Risk', 'InsurTech & Distribution'],
  },
  {
    id: 'legal',
    name: 'Legal',
    image: driveLegalSecondary,
    externalLink: 'https://worldbridgepartners.com/industries/legal/',
    description: 'Partner-level search, practice group lateral moves, General Counsel placements, and corporate legal executive talent.',
    sampleRoles: ['General Counsel', 'Chief Legal Officer', 'Equity Partner - Corporate Practice', 'VP Regulatory Affairs'],
    keyDisciplines: ['In-House Corporate Counsel', 'Law Firm Partner Placement', 'Intellectual Property', 'Cross-Border Compliance'],
  },
  {
    id: 'manufacturing',
    name: 'Manufacturing',
    image: driveManufacturingSecondary,
    externalLink: 'https://worldbridgepartners.com/industries/manufacturing/',
    description: 'High-caliber operations, engineering, continuous improvement, and executive leadership for industrial and advanced manufacturing.',
    sampleRoles: ['VP of Global Operations', 'Director of Lean & Six Sigma', 'General Manager - Multi-Site', 'VP Procurement & Sourcing'],
    keyDisciplines: ['Precision Machining & Tooling', 'Industrial Automation & Robotics', 'Lean Manufacturing', 'Global Supply Chain'],
  },
  {
    id: 'medtech-life-sciences',
    name: 'MedTech & Life Sciences',
    image: driveMedtechSecondary,
    externalLink: 'https://worldbridgepartners.com/industries/medtech-life-sciences/',
    description: 'Connecting groundbreaking medical device, biotech, and life science innovators with leadership that navigates FDA pathways and commercial scale.',
    sampleRoles: ['VP Regulatory Affairs (FDA/EMA)', 'Chief Scientific Officer', 'Director of Clinical Trials', 'VP Quality Assurance'],
    keyDisciplines: ['Class II/III Medical Devices', 'Biopharmaceuticals', 'Clinical Research & Trials', 'Quality & Regulatory Compliance'],
  },
  {
    id: 'steel-metals-oil-gas',
    name: 'Steel, Metals, Oil & Gas',
    image: driveSteelSecondary,
    externalLink: 'https://worldbridgepartners.com/industries/steel-metals-oil-gas/',
    description: 'Specialized executive placement across heavy industry, metallurgy processing, upstream/midstream energy, and renewable transition assets.',
    sampleRoles: ['VP Operations - Heavy Metallurgy', 'Refinery Operations Manager', 'Director of Health, Safety & Environment', 'Commodity Trading Lead'],
    keyDisciplines: ['Steel Making & Rolling Mills', 'Upstream & Midstream Energy', 'Process Engineering', 'HSE & Regulatory Compliance'],
  },
  {
    id: 'wealth-management-investment',
    name: 'Wealth Management & Investment',
    image: driveWealthSecondary,
    externalLink: 'https://worldbridgepartners.com/industries/wealth-management-investment/',
    description: 'Advisory and leadership recruitment for RIAs, multi-family offices, asset managers, private equity, and fiduciary trust companies.',
    sampleRoles: ['Chief Investment Officer (CIO)', 'Managing Director - Private Wealth', 'Senior Portfolio Manager', 'Head of Fiduciary Services'],
    keyDisciplines: ['Registered Investment Advisors (RIAs)', 'Multi-Family Office Practice', 'Asset Allocation & Alternative Investments', 'Trust Administration'],
  },
];

export const PRACTICE_AREAS: PracticeArea[] = [
  { id: 'banking', name: 'Banking', leadTitle: 'Executive Practice Leader - Banking', description: 'Commercial banking, retail, risk, and regulatory leaders.' },
  { id: 'equipment-leasing-financing', name: 'Equipment Leasing & Financing', leadTitle: 'Executive Practice Leader - Equipment Finance', description: 'Syndications, asset management, and independent finance.' },
  { id: 'food-beverage-dairy-pet-food', name: 'Food, Beverage, Dairy & Pet Food', leadTitle: 'Executive Practice Leader - Food & CPG', description: 'Supply chain, plant management, and product development.' },
  { id: 'healthcare-software-services', name: 'Healthcare Software & Services', leadTitle: 'Executive Practice Leader - HealthTech', description: 'Clinical informatics, EHR, and digital health software.' },
  { id: 'information-technology', name: 'Information Technology', leadTitle: 'Executive Practice Leader - IT & Engineering', description: 'CIO, CISO, cloud, and mission-critical engineering leaders.' },
  { id: 'insurance', name: 'Insurance', leadTitle: 'Executive Practice Leader - Insurance Practice', description: 'P&C, life, actuarial, and underwriting executives.' },
  { id: 'legal', name: 'Legal', leadTitle: 'Executive Practice Leader - Legal Search', description: 'General counsel, partner placements, and compliance officers.' },
  { id: 'manufacturing', name: 'Manufacturing', leadTitle: 'Executive Practice Leader - Industrial & Operations', description: 'Plant leadership, lean manufacturing, and engineering heads.' },
  { id: 'medtech-life-sciences', name: 'MedTech & Life Sciences', leadTitle: 'Executive Practice Leader - Life Sciences', description: 'Medical device, biotech, regulatory, and clinical directors.' },
  { id: 'steel-metals-oil-gas', name: 'Steel, Metals, Oil & Gas', leadTitle: 'Executive Practice Leader - Heavy Industrial & Energy', description: 'Energy, metallurgy, and refinery operational managers.' },
  { id: 'wealth-management-investment', name: 'Wealth Management & Investment', leadTitle: 'Executive Practice Leader - Wealth & Capital Markets', description: 'RIAs, family offices, and senior portfolio managers.' },
  { id: 'it-contract-staffing', name: 'IT Contract Staffing', leadTitle: 'Executive Practice Leader - Contract Staffing', description: 'Agile project consulting, specialized contractors, and interim leadership.' },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discovery & Strategic Alignment',
    summary: 'Understanding your organizational DNA, strategic goals, and exact profile expectations.',
  },
  {
    step: '02',
    title: 'Market Intelligence & Mapping',
    summary: 'Targeting top non-job-seeking performers across direct competitors and parallel sectors.',
  },
  {
    step: '03',
    title: '360° Candidate Assessment',
    summary: 'Evaluating behavioral competencies, track records of impact, and cultural synergy.',
  },
  {
    step: '04',
    title: 'Calibrated Presentation',
    summary: 'Delivering comprehensive candidate dossiers with vetted references and objective benchmarks.',
  },
  {
    step: '05',
    title: 'Offer Advisory & Negotiation',
    summary: 'Bridging expectations with strategic compensation advisory and smooth transition execution.',
  },
  {
    step: '06',
    title: 'Onboarding & Retention Follow-up',
    summary: 'Ongoing engagement to ensure immediate operational impact and multi-year retention.',
  },
];

export const EXECUTIVE_RECRUITING_DATA = {
  title: 'Executive Recruiting Aligned With Your Goals',
  subtitle: 'Connecting Dynamic Organizations with Extraordinary Leadership Talent Worldwide',
  heroImage: WBP_IMAGES.servicesHero,
  intro: 'Finding the right talent is crucial, and at WorldBridge Partners, we take pride in our ability to recruit exceptional professionals efficiently for your organization. WBP’s personalized approach understands your unique needs to deliver candidates primed for immediate impact and long-term success in driving your business strategy and goals.',
  overviewParagraphs: [
    'With deep industry expertise, WorldBridge Partners specializes in sourcing top managers, directors, VPs, and executive C-suite leaders through our proven 360-degree process. Our consultative solutions leverage over 15,000 successful placements to navigate marketplace challenges and customize each search for precise hiring.',
    'Trust WBP’s accuracy, efficiency, and service excellence to elevate your leadership team with perfectly matched talent that combines technical mastery with seamless cultural alignment for sustainable growth, innovation, and stakeholder value.',
  ],
  positionsWeFocusOn: [
    {
      tier: 'Executive Leadership',
      roles: ['Chief Executive Officer (CEO)', 'Chief Operating Officer (COO)', 'Chief Financial Officer (CFO)', 'Chief Information Officer (CIO)', 'Chief Technology Officer (CTO)', 'Chief Revenue Officer (CRO)'],
      description: 'Visionary enterprise executives who establish governance, steer organizational strategy, and drive multi-market growth.',
    },
    {
      tier: 'VPs (Vice Presidents)',
      roles: ['VP of Global Sales', 'VP of Operations', 'VP of Engineering', 'VP of Supply Chain & Sourcing', 'VP of Human Resources', 'VP of Product Innovation'],
      description: 'Strategic functional leaders who translate C-suite priorities into rigorous operational execution and team excellence.',
    },
    {
      tier: 'Directors',
      roles: ['Managing Director', 'Director of Operations & Lean', 'Director of Quality & Regulatory', 'Director of Clinical Informatics', 'Director of IT Systems & Architecture'],
      description: 'High-impact tactical directors who manage critical business units, oversee cross-functional programs, and guide departmental managers.',
    },
    {
      tier: 'Managers',
      roles: ['Plant Manager', 'Commercial Branch Manager', 'Operations Manager', 'Project Delivery Manager', 'Engineering & Maintenance Manager'],
      description: 'Front-line operational leaders responsible for day-to-day execution, employee engagement, safety, and continuous improvement.',
    },
    {
      tier: 'Enterprise Sales',
      roles: ['National Account Director', 'Area Vice President of Commercial Sales', 'Strategic Enterprise Account Executive', 'Head of Business Development', 'Channel Sales Director'],
      description: 'Top-tier commercial producers who secure marquee enterprise client relationships and drive sustainable annual recurring revenue.',
    },
  ],
  serviceBenefits: [
    {
      title: 'Vertical Specialization',
      desc: 'Our search consultants average over 10 years of focused industry tenure, speaking your market language and maintaining active relationships with top passive performers.',
    },
    {
      title: 'Proven 360-Degree Process',
      desc: 'Refined across more than 15,000 successful executive placements, our proprietary methodology leaves no stone unturned in the global talent ecosystem.',
    },
    {
      title: 'Accuracy & Cultural Fit',
      desc: 'We calibrate technical credentials, behavioral competencies, and organizational ethos so placed leaders make an immediate operational impact.',
    },
    {
      title: 'Accelerated Time-to-Hire',
      desc: 'By tapping pre-mapped talent pipelines and real-time market intelligence, we compress traditional search cycles without sacrificing assessment depth.',
    },
    {
      title: 'Consultative Advisory',
      desc: 'We act as true talent advisors, providing executive compensation benchmarking, organizational design counsel, and competitive market mapping.',
    },
    {
      title: 'Service Excellence & Discretion',
      desc: 'Every search engagement is handled under strict confidentiality, delivering an elevated candidate experience that reflects your corporate brand.',
    },
  ],
};

export const IT_CONTRACT_STAFFING_DATA = {
  title: 'IT Contract Staffing & Agile Solutions',
  subtitle: 'On-Demand Technical Expertise and Interim Technology Leadership Ready on Day One',
  heroImage: cloudDatacenterImg,
  intro: 'When urgent project deadlines, major technology transformations, or sudden leadership departures demand immediate expertise, WorldBridge Partners provides agile IT contract staffing and interim management solutions tailored to your operational pace.',
  overviewParagraphs: [
    'In today’s hyper-competitive technology landscape, organizations often need specialized technical firepower for time-sensitive initiatives without adding permanent headcount. WorldBridge Partners delivers pre-vetted contractors, interim managers, and project specialists who seamlessly integrate into your engineering and IT teams.',
    'Our technical talent network spans enterprise cloud infrastructure, cybersecurity defense, data analytics, systems engineering, and agile project delivery. Whether you need a single subject-matter specialist or a full project team, we deliver high-performing professionals within days.',
  ],
  roles: [
    {
      title: 'Project Manager',
      specialties: ['Enterprise Cloud Migration', 'Agile / Scrum Master', 'ERP / CRM Implementations', 'PMO Governance'],
      description: 'PMP and Agile-certified project leaders who manage complex timelines, steer cross-functional sprints, and deliver enterprise IT initiatives on time and on budget.',
    },
    {
      title: 'IT / Business Analyst',
      specialties: ['Requirements Engineering', 'Workflow Optimization', 'System Integration Mapping', 'Gap Analysis'],
      description: 'Consultative analysts who bridge the gap between business stakeholders and technical teams, translating strategic objectives into clear functional architecture.',
    },
    {
      title: 'Cybersecurity Specialist',
      specialties: ['Zero Trust Architecture', 'Incident Response & Threat Hunting', 'SIEM & SOC Operations', 'Regulatory Compliance (NIST/SOC2)'],
      description: 'Information security experts who protect critical enterprise infrastructure, perform vulnerability assessments, and safeguard sensitive corporate data assets.',
    },
    {
      title: 'System Administrator',
      specialties: ['AWS / Azure / GCP Hybrid Estates', 'Linux / Windows Server Infrastructure', 'Virtualization (VMware/Hyper-V)', 'Disaster Recovery & High Availability'],
      description: 'Infrastructure engineers who maintain 99.99% uptime, optimize hybrid server environments, and execute smooth system upgrades and backups.',
    },
    {
      title: 'Data Analyst',
      specialties: ['SQL & Python Analytics', 'Power BI & Tableau Reporting', 'ETL Data Pipeline Engineering', 'Data Warehousing & Modeling'],
      description: 'Data professionals who extract, clean, and model complex datasets to deliver actionable executive dashboards and predictive business intelligence.',
    },
  ],
  whyContractStaffing: [
    {
      title: 'Rapid Organizational Growth',
      desc: 'Scale your engineering and IT bandwidth quickly during high-growth phases without taking on permanent long-term overhead or complex severance liabilities.',
    },
    {
      title: 'Investor Requirements & Milestones',
      desc: 'Satisfy critical board deadlines, capital expenditure timelines, and product launch milestones with dedicated contract surge teams.',
    },
    {
      title: 'Sudden Executive & Leadership Exits',
      desc: 'Deploy interim IT directors, CISOs, or lead architects immediately to prevent strategic project stalls while executing a permanent executive search.',
    },
    {
      title: 'Unforeseen Crises & System Migrations',
      desc: 'Mobilize elite recovery teams for emergency ERP cutovers, cyber incident containment, cloud migrations, and regulatory compliance remediation.',
    },
    {
      title: 'Short-Term Projects Requiring Niche Expertise',
      desc: 'Access specialized skill sets—such as AI model integration, cloud infrastructure refactoring, or legacy system deprecation—strictly for the duration required.',
    },
  ],
  keyBenefits: [
    {
      title: 'Rapid Deployment',
      desc: 'Pre-vetted, interview-ready IT professionals presented within 48 to 72 hours.',
    },
    {
      title: 'Contract-to-Hire Flexibility',
      desc: 'Evaluate contractor performance, team dynamics, and culture fit on the job before extending a permanent employment offer.',
    },
    {
      title: 'Thorough Technical Screening',
      desc: 'Every candidate is vetted by technical search specialists for hands-on architectural skills, coding proficiency, and communication.',
    },
    {
      title: 'Compliance & Payroll Ease',
      desc: 'WorldBridge Partners handles contractor payroll, insurance, and statutory compliance, eliminating 1099/W-2 co-employment concerns.',
    },
  ],
};

export const INDUSTRY_DETAILS_MAP: Record<string, IndustryDetail> = {
  banking: {
    id: 'banking',
    slug: 'banking',
    name: 'Banking',
    subtitle: 'Global Executive Search & Talent Advisory for Financial Institutions Since 1981',
    heroImage: driveBankingHero,
    image: driveBankingSecondary,
    externalLink: 'https://worldbridgepartners.com/industries/banking/',
    description: 'Executive leadership across commercial banking, retail institutions, regulatory compliance, risk management, and digital transformation.',
    intro: 'WorldBridge Partners has maintained a dedicated banking practice since 1981. We have evolved from supporting traditional lending institutions to assisting banks of all sizes—ranging from community and regional institutions to major national financial groups—with team building, operational expansion, mergers and acquisitions (M&A), and filling key executive roles.',
    overviewParagraphs: [
      'Finding the right banking leaders requires more than reviewing credentials; it requires deep understanding of regulatory scrutiny, credit cycles, interest-rate risk, and the accelerating transition toward digital banking platforms. WorldBridge Partners consultants have spent decades in the banking sector, fostering long-term relationships with proven performers.',
      'Whether your institution is undergoing geographic expansion, addressing credit risk remediation, launching commercial specialty verticals, or navigating an M&A transition, our specialized search team delivers executive leaders who bring proven track records and immediate credibility.',
    ],
    practiceLeaders: [
      {
        name: 'Seth Styskal',
        title: 'Partner | Banking Team Lead',
        phone: '(419) 843-3800',
        email: 'seth.styskal@worldbridgepartners.com',
      },
      {
        name: 'Mike Costello',
        title: 'Managing Director – Banking & Wealth Management',
        phone: '(419) 843-3800',
        email: 'mike.costello@worldbridgepartners.com',
      },
    ],
    phone: '(866) 387-9271',
    email: 'banking@worldbridgepartners.com',
    professionalsWePlace: [
      'President & Chief Executive Officer (CEO)',
      'Chief Credit Officer (CCO)',
      'Head of Commercial Lending & C&I Loans',
      'Chief Risk Officer (CRO)',
      'Chief Operating Officer (COO)',
      'Chief Financial Officer (CFO)',
      'Head of Treasury Management & Cash Services',
      'BSA / AML Compliance Officer',
      'Senior Commercial Loan Officers & Relationship Managers',
      'Senior Credit Underwriters & Portfolio Managers',
      'Retail Banking Director & Regional Branch Executives',
      'Director of Digital Banking & Core Systems Transformation',
    ],
    keyDisciplines: [
      'Commercial Banking & C&I Lending',
      'Credit Risk Analysis & Underwriting',
      'Regulatory Compliance (OCC, FDIC, Federal Reserve)',
      'Treasury Management & Payments Infrastructure',
      'Retail Banking & Digital Experience',
      'Commercial Real Estate (CRE) Lending',
    ],
    recruitingExpertise: [
      'Over four decades of dedicated banking recruitment experience (established 1981).',
      'Deep nationwide network spanning community banks, regional institutions, and top-tier financial groups.',
      'Proven expertise placing revenue producers with portable books and clean regulatory records.',
      'Consultative advisory on incentive compensation structures and executive retention.',
    ],
    worldBridgeWayPoints: [
      {
        title: 'Vertical Specialization',
        desc: 'Our banking practice is staffed exclusively by consultants who understand loan portfolios, regulatory exams, and banking balance sheets.',
      },
      {
        title: 'Rigorous 360° Candidate Vetting',
        desc: 'We verify historical production figures, credit administration rigor, regulatory standings, and cultural alignment.',
      },
      {
        title: 'Complete Market Discretion',
        desc: 'We navigate sensitive transitions with absolute confidentiality, protecting institutional stability and candidate privacy.',
      },
    ],
  },

  'equipment-leasing-financing': {
    id: 'equipment-leasing-financing',
    slug: 'equipment-leasing-financing',
    name: 'Equipment Leasing & Financing',
    subtitle: 'Specialized Executive Placement for Independent, Captive & Bank-Affiliated Financiers',
    heroImage: driveEquipmentHero,
    image: driveEquipmentSecondary,
    externalLink: 'https://worldbridgepartners.com/industries/equipment-leasing-financing/',
    description: 'Specialized talent solutions across independent financiers, bank-affiliated equipment finance groups, and captive leasing organizations.',
    intro: 'WorldBridge Partners is a recognized leader in executive search for the Equipment Leasing and Finance sector across North America. We partner with bank-affiliated equipment finance divisions, independent leasing companies, captive finance organizations, and private equity-backed platforms to identify high-impact leaders from front-office originators to credit and asset management executives.',
    overviewParagraphs: [
      'The equipment finance industry relies heavily on seasoned originators with established vendor relationships, sophisticated credit analysts, and asset managers who understand residual value risk across diverse asset classes—including transportation, healthcare, technology, construction, and industrial machinery.',
      'Our dedicated search consultants have spent decades embedded in the equipment leasing ecosystem, maintaining real-time intelligence on top-performing business development officers, syndicators, and C-suite leadership.',
    ],
    practiceLeaders: [
      {
        name: 'Executive Practice Leader – Equipment Finance',
        title: 'Managing Partner – Equipment Leasing & Capital Markets',
        phone: '(419) 843-3800',
        email: 'equipmentfinance@worldbridgepartners.com',
      },
    ],
    phone: '(866) 387-9271',
    email: 'equipmentfinance@worldbridgepartners.com',
    professionalsWePlace: [
      'President & Chief Executive Officer',
      'Chief Credit Officer & Head of Underwriting',
      'Senior VP of Sales & Business Development',
      'National & Regional Sales Managers',
      'National Account Managers & Vendor Program Leads',
      'Capital Markets & Syndication Representatives',
      'Program Managers (Captive & Third-Party)',
      'Operations Managers & Portfolio Administrators',
      'Head of Asset Management & Valuation',
      'Inside Sales Managers & Support Specialists',
      'Credit Analysts & Senior Underwriters',
      'Documentation Managers & Legal Specialists',
      'Remarketing Specialists & Equipment Appraisers',
      'Bank & Captive Leasing Representatives',
    ],
    keyDisciplines: [
      'Middle-Market & Large-Ticket Equipment Finance',
      'Vendor Finance Programs & Captive Partnerships',
      'Capital Markets & Buy/Sell Syndications',
      'Credit Risk & Portfolio Administration',
      'Asset Management, Valuation & Remarketing',
      'Specialty Vehicles, Healthcare & Industrial Machinery',
    ],
    recruitingExpertise: [
      'Deep engagement with ELFA (Equipment Leasing and Finance Association) networks.',
      'Track record of recruiting top-decile originators with verifiable volume history.',
      'Specialized search for credit and risk leaders adept at navigating economic cycles.',
      'Rapid placement of syndication and capital markets talent.',
    ],
    worldBridgeWayPoints: [
      {
        title: 'Industry Immersion',
        desc: 'We speak the language of vendor programs, residual values, and capital market syndications.',
      },
      {
        title: 'Verified Performance Calibration',
        desc: 'Every business development candidate is evaluated against audited volume, margin, and credit loss metrics.',
      },
      {
        title: 'Accelerated Time-to-Hire',
        desc: 'Our established industry pipeline allows us to present calibrated candidates within weeks, not months.',
      },
    ],
  },

  'food-beverage-dairy-pet-food': {
    id: 'food-beverage-dairy-pet-food',
    slug: 'food-beverage-dairy-pet-food',
    name: 'Food, Beverage, Dairy & Pet Food',
    subtitle: 'Talent Acquisition for CPG Innovators, Food Processing, Dairy Science & Pet Nutrition',
    heroImage: driveFoodHero,
    image: driveFoodSecondary,
    externalLink: 'https://worldbridgepartners.com/industries/food-beverage-dairy-pet-food/',
    description: 'Recruitment for CPG innovators, processing giants, cold-chain logistics, food science R&D, and premium pet nutrition brands.',
    intro: 'WorldBridge Partners operates a premier national practice group dedicated to the Food, Beverage, Dairy, and Pet Food manufacturing industries. We partner with Fortune 500 CPG corporations, private-label food processors, artisanal brands, dairy cooperatives, and companion animal nutrition companies to source high-caliber operational, technical, and commercial leadership.',
    overviewParagraphs: [
      'From FSMA compliance and SQF Level 3 food safety certification to advanced aseptic packaging, dairy fermentation, and sustainable ingredient sourcing, today’s food and pet food operations require leaders who can balance regulatory rigor with manufacturing efficiency and consumer market demand.',
      'Our specialized consultants have conducted hundreds of successful searches across processing plants, corporate headquarters, and innovation centers nationwide, placing operational executives who drive throughput, elevate quality standards, and safeguard brand equity.',
    ],
    practiceLeaders: [
      {
        name: 'Jack Downing',
        title: 'VP National Accounts & Food/CPG Practice Lead',
        phone: '(419) 843-3800',
        email: 'jack.downing@worldbridgepartners.com',
      },
      {
        name: 'Jamie Griffin',
        title: 'Senior Executive Recruiter – Food & Beverage Operations',
        phone: '(419) 843-3800',
        email: 'jamie.griffin@worldbridgepartners.com',
      },
      {
        name: 'Therese Seefeldt',
        title: 'Executive Search Consultant – Dairy & CPG',
        phone: '(419) 843-3800',
        email: 'therese.seefeldt@worldbridgepartners.com',
      },
    ],
    phone: '(866) 387-9271',
    email: 'foodanddairy@worldbridgepartners.com',
    professionalsWePlace: [
      'VP & Director of Plant Operations',
      'Director of Engineering & Facilities Maintenance',
      'Director of Nutrition & Formulation Science',
      'Process Engineering Director & Packaging Specialists',
      'Director of Supply Chain, Sourcing & Procurement',
      'Multi-Site Plant Managers & General Managers',
      'Director of Quality Assurance (QA) & Food Safety',
      'FSMA, SQF, HACCP & Regulatory Compliance Leads',
      'Product Development (R&D) & Sensory Science Managers',
      'Human Resources Directors – Food Manufacturing',
      'Commercial Sales Directors & National Account Leads',
      'Continuous Improvement & Lean Manufacturing Black Belts',
    ],
    keyDisciplines: [
      'Consumer Packaged Goods (CPG) Manufacturing',
      'Fluid Milk, Cheese, Cultured Dairy & Whey Processing',
      'Companion Animal Food & Treats (Extrusion, Canning, Raw)',
      'Food Safety Modernization Act (FSMA) & SQF Quality Systems',
      'High-Speed Packaging & Aseptic Processing Lines',
      'Cold-Chain Logistics & End-to-End Supply Chain',
    ],
    recruitingExpertise: [
      'National recruiting network covering key agricultural and processing regions.',
      'Expertise in relocating proven plant managers and engineering leads to facility sites.',
      'Extensive pipeline of food scientists, nutritionists, and quality executives.',
      'Track record supporting plant expansions, greenfield launches, and turnaround efforts.',
    ],
    worldBridgeWayPoints: [
      {
        title: 'On-the-Ground Sector Familiarity',
        desc: 'Our recruiters understand USDA, FDA, and SQF standards, sanitary plant design, and high-speed packaging equipment.',
      },
      {
        title: 'Rigorous Technical & Cultural Calibration',
        desc: 'We evaluate candidates for both shop-floor leadership presence and corporate executive acumen.',
      },
      {
        title: 'High Retention Rate',
        desc: 'Our placements achieve higher multi-year retention rates due to thorough community and family relocation assessments.',
      },
    ],
  },

  'healthcare-software-services': {
    id: 'healthcare-software-services',
    slug: 'healthcare-software-services',
    name: 'Healthcare Software & Services',
    subtitle: 'Executive Search for Digital Health, EHR Platforms, Clinical Informatics & Payer/Provider SaaS',
    heroImage: driveHealthtechHero,
    image: driveHealthtechSecondary,
    externalLink: 'https://worldbridgepartners.com/industries/healthcare-software-services/',
    description: 'Transforming clinical workflows and payer systems by recruiting leaders in HealthTech, EHR, health informatics, and managed services.',
    intro: 'WorldBridge Partners (collaborating with HCIT Talent Acquisition) operates as the premier executive search partner for the healthcare information technology, software, and services vendor market. We recruit high-caliber leaders across the entire healthcare ecosystem, including software providers for hospitals, health systems (IDNs), ambulatory practices, post-acute care, and health plans.',
    overviewParagraphs: [
      'Healthcare technology is transforming at breakneck speed, driven by value-based care mandates, EHR interoperability standards, clinical AI integration, and evolving revenue cycle demands. To succeed, HealthTech providers require commercial and executive leaders who deeply understand clinical workflows, regulatory frameworks, and complex enterprise sales cycles.',
      'Our Healthcare Software & Services team has built a vast network of top performers across C-suite leadership, enterprise sales, product management, and professional services implementations, connecting innovative vendors with leaders who accelerate growth and adoption.',
    ],
    practiceLeaders: [
      {
        name: 'Managing Partner – Healthcare Technology Practice',
        title: 'Executive Practice Leader – Digital Health & HCIT',
        phone: '(419) 843-3800',
        email: 'healthtech@worldbridgepartners.com',
      },
    ],
    phone: '(866) 387-9271',
    email: 'healthtech@worldbridgepartners.com',
    professionalsWePlace: [
      'Chief Executive Officer (CEO) & President',
      'Chief Medical Officer (CMO) & Chief Nursing Informatics Officer',
      'Chief Revenue Officer (CRO) & Chief Sales Officer',
      'VP & SVP of Healthcare Enterprise Sales',
      'VP / SVP of Operations & Client Success',
      'VP of Implementations & Professional Services',
      'VP / Director of Clinical Informatics & Healthcare Solutions',
      'Director of Product Management – Digital Health & SaaS',
      'VP of Business Development & Strategic Health System Partnerships',
      'Enterprise Account Executives & Regional Sales Directors',
      'Regulatory Affairs & Healthcare Privacy/HIPAA Compliance Leads',
      'Revenue Cycle Management (RCM) & Billing Solutions Directors',
    ],
    keyDisciplines: [
      'Electronic Health Records (EHR / EMR) & Clinical Charting',
      'Revenue Cycle Management (RCM), Billing & Claims Technology',
      'Health Information Exchange (HIE) & FHIR Interoperability',
      'Clinical Decision Support, Healthcare AI & Predictive Analytics',
      'Hospital, IDN & Ambulatory Care SaaS Platforms',
      'Post-Acute, Skilled Nursing (SNF) & Home Health Software',
      'Payer Solutions, Value-Based Care & Population Health',
    ],
    recruitingExpertise: [
      'Exclusively dedicated to the healthcare IT software and services vendor market.',
      'Proven track record placing sales executives who consistently hit multi-million quota targets with IDNs.',
      'Expertise in clinical informatics roles bridging medical clinicians and software engineering.',
      'Trusted advisor to venture capital and private equity firms backing emerging HealthTech platforms.',
    ],
    worldBridgeWayPoints: [
      {
        title: 'Healthcare Ecosystem Insight',
        desc: 'We understand health system buying cycles, C-suite decision matrices, and clinical workflow friction points.',
      },
      {
        title: 'Quota & Track-Record Verification',
        desc: 'Every commercial candidate is audited against enterprise deal sizes, client retention, and sales quotas.',
      },
      {
        title: 'Rapid Market Access',
        desc: 'Our proprietary network allows clients to hire top 5% HealthTech leaders before they enter the open market.',
      },
    ],
  },

  'information-technology': {
    id: 'information-technology',
    slug: 'information-technology',
    name: 'Information Technology',
    subtitle: 'Executive Search for Enterprise Cloud, Cybersecurity & Mission-Critical Systems',
    heroImage: driveItHero,
    image: driveItSecondary,
    externalLink: 'https://worldbridgepartners.com/industries/information-technology/',
    description: 'Critical executive and architectural talent in cybersecurity, enterprise cloud infrastructure, software engineering, and AI systems.',
    intro: 'WorldBridge Partners provides specialized executive search across the Information Technology sector, connecting forward-thinking organizations with senior technology leaders who architect resilient enterprise systems, protect corporate assets, and drive digital acceleration.',
    overviewParagraphs: [
      'From multi-cloud migrations and Zero Trust security frameworks to scalable SaaS architectures and generative AI implementations, technology leadership has never been more vital to business resilience and competitive differentiation.',
      'Our IT search practice combines deep technical comprehension with executive assessment rigor. We evaluate candidates not just on their technical pedigree, but on their ability to build high-performance engineering cultures, communicate with boards of directors, and tie technology investments directly to bottom-line ROI.',
    ],
    practiceLeaders: [
      {
        name: 'Jack Downing',
        title: 'Practice Lead – Information Technology',
        phone: '(419) 843-3800',
        email: 'it@worldbridgepartners.com',
      },
      {
        name: 'Rob Navarette',
        title: 'Managing Partner – Tech Systems & Engineering',
        phone: '(419) 843-3800',
        email: 'it@worldbridgepartners.com',
      },
    ],
    phone: '(866) 387-9271',
    email: 'it@worldbridgepartners.com',
    professionalsWePlace: [
      'Chief Information Officer (CIO)',
      'Chief Information Security Officer (CISO)',
      'Chief Technology Officer (CTO)',
      'VP of Software Engineering',
      'VP of Cloud Infrastructure & DevOps',
      'Principal Cloud Architect (AWS, Azure, GCP)',
      'Director of Cybersecurity & Threat Intelligence',
      'VP of Enterprise Applications (ERP / CRM / SAP)',
      'Head of Data Science, AI & Machine Learning',
      'Director of Systems Integration & Solutions Architecture',
      'VP / Director of Product Engineering',
      'Enterprise Technology Sales & Commercial Growth Leaders',
    ],
    keyDisciplines: [
      'Cloud Architecture (AWS, Microsoft Azure, Google Cloud)',
      'Cybersecurity, Zero Trust & SOC Operations',
      'Data Center Infrastructure Management (DCIM)',
      'Enterprise Software (ERP, CRM, Supply Chain SaaS)',
      'IT Systems Integration & ITIL Service Management',
      'Data Engineering, AI Models & Advanced Analytics',
    ],
    recruitingExpertise: [
      'Decades of executive search experience across both enterprise end-users and tech vendors.',
      'Strong capabilities spanning full-time permanent executive search and IT contract staffing.',
      'Active access to passive C-suite technology leaders who are not on traditional job boards.',
      'Deep assessment of leadership, board-level communication, and technical depth.',
    ],
    worldBridgeWayPoints: [
      {
        title: 'Technical Depth',
        desc: 'Our recruiters possess the technical fluency required to evaluate cloud architects, CISOs, and software engineering VPs.',
      },
      {
        title: 'Cultural & Behavioral Fit',
        desc: 'We ensure candidates fit your engineering philosophy, whether agile startup, scaling scale-up, or enterprise transformation.',
      },
      {
        title: 'Agile Interim & Permanent Dual Solutions',
        desc: 'We offer both retained executive search and specialized IT contract staffing to cover any organizational timeline.',
      },
    ],
  },

  insurance: {
    id: 'insurance',
    slug: 'insurance',
    name: 'Insurance',
    subtitle: 'Executive Placement for Commercial Carriers, Brokers, TPAs & Specialty Lines',
    heroImage: driveInsuranceHero,
    image: driveInsuranceSecondary,
    externalLink: 'https://worldbridgepartners.com/industries/insurance/',
    description: 'Sourcing elite actuarial, underwriting, brokerage, and executive leadership for P&C, life, reinsurance, and specialty lines.',
    intro: 'WorldBridge Partners delivers executive search solutions across the insurance and risk management industry. We partner with commercial carriers, national brokerage firms, Third-Party Administrators (TPAs), reinsurance groups, and InsurTech platforms to recruit high-performing executives across underwriting, actuarial science, claims management, and commercial sales.',
    overviewParagraphs: [
      'In an era marked by shifting catastrophe models, evolving regulatory requirements, and rapid digital distribution changes, insurance organizations require leaders with sharp analytical minds, disciplined underwriting standards, and dynamic leadership skills.',
      'Our insurance practice team maintains close ties with certified actuaries (FSA/FCAS), specialty underwriters, commercial brokerage producers, and executive suite leaders nationwide, ensuring our clients recruit leaders who strengthen combined ratios and expand market share.',
    ],
    practiceLeaders: [
      {
        name: 'Executive Practice Leader – Insurance Practice',
        title: 'Managing Partner – Commercial Insurance & Actuarial Search',
        phone: '(419) 843-3800',
        email: 'insurance@worldbridgepartners.com',
      },
    ],
    phone: '(866) 387-9271',
    email: 'insurance@worldbridgepartners.com',
    professionalsWePlace: [
      'President & Chief Executive Officer',
      'Chief Actuary (FSA / FCAS) & Lead Pricing Actuary',
      'Senior VP of Specialty Underwriting',
      'VP of Commercial Lines & Personal Lines',
      'Managing Director – Commercial Brokerage & Sales',
      'Head of Claims Management & Litigation Oversight',
      'Product Development & Rate Filing Directors',
      'TPA Operations Directors & Executive Managers',
      'Reinsurance & Catastrophe Risk Modeling Leaders',
      'Regional Sales Directors & Employee Benefits Practice Leads',
      'Chief Risk Officer (CRO) & Compliance Directors',
      'InsurTech Digital Transformation Directors',
    ],
    keyDisciplines: [
      'Property & Casualty (P&C) Commercial Lines',
      'Group Life, Health & Voluntary Employee Benefits',
      'Specialty Lines, Excess & Surplus (E&S)',
      'Actuarial Science & Reserving / Pricing Models',
      'Third-Party Administration (TPA) & Claims Operations',
      'Reinsurance, Capital Risk & Catastrophe Analysis',
    ],
    recruitingExpertise: [
      'Specialized network of credentialed actuaries (FSA, ASA, FCAS, ACAS).',
      'Extensive relationships with commercial brokers holding substantial books of business.',
      'Deep understanding of carrier combined ratios, loss modeling, and reinsurance treaties.',
      'Discreet approach for confidential practice lift-outs and senior leadership succession.',
    ],
    worldBridgeWayPoints: [
      {
        title: 'Industry Precision',
        desc: 'We understand carrier underwriting guidelines, loss ratios, and actuarial credentials.',
      },
      {
        title: 'Confidentiality in Tight Markets',
        desc: 'The insurance sector is closely connected; we handle every search with ironclad discretion.',
      },
      {
        title: 'Performance Alignment',
        desc: 'Candidates are evaluated on multi-year underwriting profitability, renewal rates, and leadership culture.',
      },
    ],
  },

  legal: {
    id: 'legal',
    slug: 'legal',
    name: 'Legal',
    subtitle: 'Partner Lateral Placement, General Counsel & In-House Executive Legal Search',
    heroImage: driveLegalHero,
    image: driveLegalSecondary,
    externalLink: 'https://worldbridgepartners.com/industries/legal/',
    description: 'Partner-level search, practice group lateral moves, General Counsel placements, and corporate legal executive talent.',
    intro: 'WorldBridge Partners provides legal executive search services for major corporate legal departments, national and regional law firms, and high-growth venture-backed enterprises. We specialize in General Counsel placements, in-house practice heads, equity partner lateral transitions, and practice group additions.',
    overviewParagraphs: [
      'Modern general counsel and senior attorneys must operate not only as legal scholars but as strategic business advisors who navigate international compliance, intellectual property protection, complex M&A transactions, and AI-driven workflow transformations.',
      'Our legal search consultants conduct thorough due diligence, evaluating both legal pedigree and commercial judgment. For law firms, we conduct comprehensive portable book verifications and cultural alignment assessments to ensure successful, enduring lateral partner integrations.',
    ],
    practiceLeaders: [
      {
        name: 'Todd Dawson',
        title: 'Managing Partner – Legal Practice',
        phone: '(402) 397-8320 x 222',
        email: 'tdawson@worldbridgepartners.com',
      },
    ],
    phone: '(402) 397-8320',
    email: 'tdawson@worldbridgepartners.com',
    professionalsWePlace: [
      'General Counsel & Chief Legal Officer (CLO)',
      'Corporate Secretary & VP of Legal Affairs',
      'Equity & Non-Equity Law Firm Partners',
      'Lateral Practice Group Lift-Outs',
      'Associate General Counsel (Corporate, Commercial, M&A)',
      'Director of Regulatory Affairs & Trade Compliance',
      'Chief Compliance & Ethics Officer (CCO)',
      'Intellectual Property (IP) Counsel & Patent Attorneys',
      'Labor, Employment & Workforce Relations Counsel',
      'Healthcare & Life Sciences Regulatory Counsel',
      'Data Privacy & Cybersecurity Counsel (CIPP/US)',
      'Senior Legal Operations Directors',
    ],
    keyDisciplines: [
      'Corporate',
      'Finance',
      'Intellectual Property',
      'Labor and Employment',
      'Litigation',
      'Real Estate',
      'Tax',
    ],
    recruitingExpertise: [
      'Trusted advisor to boards and CEOs on General Counsel succession planning.',
      'Deep network across AmLaw 100/200 partners and Fortune 500 corporate counsel.',
      'Sophisticated compensation modeling factoring in equity, bonuses, and partnership draws.',
      'Complete confidentiality for sensitive law firm group moves and in-house replacements.',
    ],
    worldBridgeWayPoints: [
      {
        title: 'Experience –',
        desc: 'Deep-roots understanding of your industry challenges, client needs and your competition. Our search consultants have successfully completed over 15,000 searches.',
      },
      {
        title: 'Process –',
        desc: 'Our proven, rigorous 360-degree methodology is tailored to your needs resulting in delivering high-impact professionals that exceed your hiring goals.',
      },
      {
        title: 'Performance –',
        desc: 'Our specialized approach ensures fast, precise, quality candidates. You will be happy with our performance!',
      },
    ],
  },

  manufacturing: {
    id: 'manufacturing',
    slug: 'manufacturing',
    name: 'Manufacturing',
    subtitle: 'Operations, Engineering, Lean & Executive Leadership for Industrial Producers',
    heroImage: driveManufacturingHero,
    image: driveManufacturingSecondary,
    externalLink: 'https://worldbridgepartners.com/industries/manufacturing/',
    description: 'High-caliber operations, engineering, continuous improvement, and executive leadership for industrial and advanced manufacturing.',
    intro: 'WorldBridge Partners provides specialized talent solutions for manufacturers dealing with complex production environments, highly engineered products, capital goods, consumer durables, industrial automation, and Tier 1 automotive systems. We place plant, operations, and corporate leaders who optimize throughput, reduce scrap, and drive operational excellence.',
    overviewParagraphs: [
      'The modern manufacturing facility requires leaders who master both traditional lean principles (Six Sigma, Kaizen, 5S) and Industry 4.0 digital manufacturing advancements, including robotics, predictive maintenance, and IoT-connected production floors.',
      'Our manufacturing consultants have spent decades touring plants, understanding machining and assembly processes, and identifying operational leaders who can walk the shop floor with credibility while delivering boardroom-level financial performance.',
    ],
    practiceLeaders: [
      {
        name: 'Brian Courtney',
        title: 'Managing Partner – Manufacturing Practice',
        phone: '(702) 445-7255',
        email: 'bcourtney@worldbridgepartners.com',
      },
    ],
    phone: '(702) 445-7255',
    email: 'bcourtney@worldbridgepartners.com',
    professionalsWePlace: [
      'President, CEO, & General Managers',
      'Executive VP & VP of Global Operations',
      'Multi-Site Plant Managers & Facility Directors',
      'Director of Global Supply Chain, Sourcing & Logistics',
      'Director of Lean, Six Sigma & Continuous Improvement',
      'Director of Engineering, Tooling & Automation',
      'Quality Management Directors & Quality Engineers',
      'Health, Safety & Environmental (HSE) Directors',
      'Maintenance Managers & Reliability Engineers',
      'Front-Line Supervisors & Production Managers',
      'VP of Commercial Sales & Business Development',
      'Strategic Purchasing & Sourcing Directors',
    ],
    keyDisciplines: [
      'Precision Machining, Tooling & Metal Fabrication',
      'Industrial Automation, Robotics & Industry 4.0',
      'Lean Manufacturing & Six Sigma Operational Excellence',
      'Tier 1 Automotive & Heavy Equipment Production',
      'Capital Goods, Pumps, Valves & Power Transmission',
      'End-to-End Global Supply Chain & Materials Management',
    ],
    recruitingExpertise: [
      'Decades of placements across North America’s industrial manufacturing hubs.',
      'Specialized ability to recruit talent to plant locations in rural and secondary markets.',
      'Proven expertise in identifying operational turnaround leaders who reduce scrap and boost OEE.',
      'Comprehensive vetting of Lean Master Black Belts and certified manufacturing engineers.',
    ],
    worldBridgeWayPoints: [
      {
        title: 'Shop-Floor Operational Comprehension',
        desc: 'Our recruiters understand cycle times, OEE metrics, CNC equipment, and assembly line balancing.',
      },
      {
        title: 'P&L & Lean Verification',
        desc: 'We verify demonstrated cost savings, scrap reduction percentages, and safety incident records.',
      },
      {
        title: 'Comprehensive Relocation Advisory',
        desc: 'We ensure candidates and their families are fully aligned with manufacturing facility locations.',
      },
    ],
  },

  'medtech-life-sciences': {
    id: 'medtech-life-sciences',
    slug: 'medtech-life-sciences',
    name: 'MedTech & Life Sciences',
    subtitle: 'Commercial, Clinical, Regulatory & Executive Search for Medical Innovation',
    heroImage: driveMedtechHero,
    image: driveMedtechSecondary,
    externalLink: 'https://worldbridgepartners.com/industries/medtech-life-sciences/',
    description: 'Connecting groundbreaking medical device, biotech, and life science innovators with leadership that navigates FDA pathways and commercial scale.',
    intro: 'WorldBridge Partners operates a high-impact MedTech and Life Sciences practice, helping medical device innovators, biopharmaceutical companies, surgical robotics developers, and diagnostics platforms recruit elite leadership across commercial sales, clinical affairs, regulatory pathways, and executive management.',
    overviewParagraphs: [
      'Bringing life-saving medical technologies from discovery through clinical trials, FDA 510(k)/PMA clearance, and national hospital commercialization requires specialized talent. The talent pool in MedTech is fiercely competitive, demanding leaders who combine scientific acumen with aggressive commercial execution.',
      'Our MedTech practice leaders specialize in building high-performing sales forces, placing regulatory executives who negotiate with the FDA and notified bodies, and recruiting C-suite executives who secure capital and drive corporate acquisitions.',
    ],
    practiceLeaders: [
      {
        name: 'Gary Fruchtman',
        title: 'Managing Partner – MedTech & Life Sciences',
        phone: '(419) 537-1100',
        email: 'gfruchtman@worldbridgepartners.com',
      },
    ],
    phone: '(419) 537-1100',
    email: 'gfruchtman@worldbridgepartners.com',
    professionalsWePlace: [
      'Vice President of Sales (US & Global)',
      'Area Vice President & Regional Sales Director',
      'National Accounts Director (IDN & GPO Strategy)',
      'VP of Regulatory Affairs & Quality Assurance (FDA / MDR)',
      'Chief Scientific Officer & Medical Affairs Director',
      'Director of Clinical Trials & Clinical Research',
      'Director of Sales Training & Commercial Enablement',
      'Director of Channel Sales & International Distributor Management',
      'Clinical Sales Specialists & Field Application Trainers',
      'Senior Territory Managers & Account Executives',
      'VP of Research, Development & Product Engineering',
      'Inside Sales & Business Development Representatives (BDR)',
    ],
    keyDisciplines: [
      'Class I, II & III Medical Devices & Implants',
      'Surgical Robotics, Orthopedics & Cardiology Solutions',
      'In Vitro Diagnostics (IVD) & Molecular Testing',
      'Biopharmaceuticals, Biologics & Therapeutics',
      'FDA 510(k), PMA Clearances & EU MDR Compliance',
      'IDN, GPO & Hospital Value Analysis Committee Strategy',
    ],
    recruitingExpertise: [
      'Renowned for sourcing top 5% medical sales producers with established relationships with surgeons and hospital purchasing committees.',
      'Expertise placing regulatory and clinical leaders who accelerate FDA submission timelines.',
      'Experience scaling commercial teams from initial commercialization through Series C and IPO.',
      'Deep national talent network across major life sciences clusters (Boston, San Diego, Minneapolis, Bay Area, Raleigh-Durham).',
    ],
    worldBridgeWayPoints: [
      {
        title: 'Clinical & Commercial Fluency',
        desc: 'We understand clinical study design, hospital value analysis committee dynamics, and FDA clearance pathways.',
      },
      {
        title: 'Sales Rank & Quota Auditing',
        desc: 'Commercial sales candidates are vetted against Presidents Club standings, quota attainment, and IDN penetration.',
      },
      {
        title: 'Speed & Market Coverage',
        desc: 'We identify and engage top passive performers who are actively driving revenue for industry competitors.',
      },
    ],
  },

  'steel-metals-oil-gas': {
    id: 'steel-metals-oil-gas',
    slug: 'steel-metals-oil-gas',
    name: 'Steel, Metals, Oil & Gas',
    subtitle: 'Executive & Operational Search for Heavy Industry, Metallurgy Processing & Energy',
    heroImage: driveSteelHero,
    image: driveSteelSecondary,
    externalLink: 'https://worldbridgepartners.com/industries/steel-metals-oil-gas/',
    description: 'Specialized executive placement across heavy industry, metallurgy processing, upstream/midstream energy, and renewable transition assets.',
    intro: 'WorldBridge Partners provides specialized executive search across heavy industry, metallurgy, steel manufacturing, and the upstream, midstream, and downstream oil & gas sectors. We partner with mill operators, tube/pipe manufacturers, metal service centers, and energy infrastructure firms to place robust operational and corporate leaders.',
    overviewParagraphs: [
      'Heavy industrial production and energy assets operate in challenging operational environments characterized by stringent safety requirements, large-scale capital investments, fluctuating commodity prices, and advancing decarbonization initiatives.',
      'Our search consultants possess firsthand familiarity with steel mills, foundries, refining units, and pipeline operations. We recruit leaders who enforce world-class Health, Safety & Environment (HSE) cultures, maximize furnace and mill uptime, and manage multi-million dollar operational budgets.',
    ],
    practiceLeaders: [
      {
        name: 'Gary Fruchtman',
        title: 'Managing Partner – Steel, Metals, Oil & Gas',
        phone: '(419) 537-1100',
        email: 'gfruchtman@worldbridgepartners.com',
      },
    ],
    phone: '(419) 537-1100',
    email: 'gfruchtman@worldbridgepartners.com',
    professionalsWePlace: [
      'President, CEO, & Managing Directors',
      'Executive Vice President & VP of Operations',
      'Mill General Managers & Plant Operations Directors',
      'Process Engineering & Metallurgy Technical Directors',
      'Health, Safety, and Environmental (HSE) Directors',
      'Six Sigma & Operational Excellence Leaders',
      'Maintenance Directors & Reliability Engineering Managers',
      'Refinery & Terminal Operations Managers',
      'Commodity Purchasing & Scrap Sourcing Directors',
      'Sales, Commercial Marketing & Trading Leaders',
      'Front-Line Melt Shop & Rolling Mill Supervisors',
      'Quality Assurance & Non-Destructive Testing (NDT) Leads',
    ],
    keyDisciplines: [
      'Steel Making, Electric Arc Furnaces (EAF) & Rolling Mills',
      'Metal Service Centers, Slitting & Tube/Pipe Processing',
      'Non-Ferrous Metallurgy (Aluminum, Copper, Titanium)',
      'Upstream, Midstream & Downstream Energy Operations',
      'Process Safety Management (PSM) & OSHA / EPA Compliance',
      'Heavy Industrial Maintenance & Asset Reliability',
    ],
    recruitingExpertise: [
      'Unmatched historical relationships throughout the Midwest, Gulf Coast, and international metallurgy corridors.',
      'Direct access to mill managers and operations leaders who do not participate on public job networks.',
      'Extensive understanding of union and non-union labor dynamics.',
      'Proven ability to successfully relocate key technical leaders to industrial facility locations.',
    ],
    worldBridgeWayPoints: [
      {
        title: 'Heavy Industry Immersion',
        desc: 'Our consultants understand metallurgy, hot-strip mills, refractories, and high-pressure energy systems.',
      },
      {
        title: 'HSE & Safety First Culture',
        desc: 'We verify safety leadership records, OSHA incident rates, and EPA compliance achievements.',
      },
      {
        title: 'Decisive Leadership Calibration',
        desc: 'We evaluate candidates who can make rapid operational decisions in high-stakes manufacturing environments.',
      },
    ],
  },

  'wealth-management-investment': {
    id: 'wealth-management-investment',
    slug: 'wealth-management-investment',
    name: 'Wealth Management & Investment',
    subtitle: 'Advisory, Capital Markets & Leadership Recruitment for RIAs, Family Offices & Trust Companies',
    heroImage: driveWealthHero,
    image: driveWealthSecondary,
    externalLink: 'https://worldbridgepartners.com/industries/wealth-management-investment/',
    description: 'Advisory and leadership recruitment for RIAs, multi-family offices, asset managers, private equity, and fiduciary trust companies.',
    intro: 'WorldBridge Partners provides specialized talent acquisition for the wealth management, private client advisory, and asset management sectors. We partner with Registered Investment Advisors (RIAs), multi-family offices, trust companies, private banks, and boutique asset managers to place premier advisors, portfolio managers, and C-suite leadership.',
    overviewParagraphs: [
      'In high-net-worth (HNW) and ultra-high-net-worth (UHNW) wealth management, reputation and client trust are paramount. Firms seeking growth must recruit seasoned advisors with clean compliance records, proven asset gathering track records, and a client-first fiduciary mindset.',
      'Our wealth management practice consultants navigate the legal, compliance, and protocol complexities of advisor transitions with absolute discretion. We understand restrictive covenants, broker protocol agreements, transition economics, and equity partnership models, facilitating smooth and lucrative integrations.',
    ],
    practiceLeaders: [
      {
        name: 'Jack Downing',
        title: 'Managing Partner – Wealth Management & Investment',
        phone: '(312) 348-1305',
        email: 'jack.downing@worldbridgepartners.com',
      },
    ],
    phone: '(312) 348-1305',
    email: 'jack.downing@worldbridgepartners.com',
    professionalsWePlace: [
      'Regional President & Managing Director',
      'Chief Investment Officer (CIO) & Head of Portfolio Strategy',
      'Director of Investment Research & Asset Allocation',
      'Senior Portfolio Manager & Alternative Investments Lead',
      'Private Client Advisor & Private Banker',
      'Wealth Manager & High-Net-Worth Relationship Manager',
      'Senior Credit Officer & Private Lending Specialist',
      'Financial Advisor & Certified Financial Planner (CFP)',
      'Trust & Estate Administration Attorney',
      'Family Office Executive Director & Chief Operating Officer',
      'Chief Compliance Officer (FINRA / SEC CCO)',
      'Head of Business Development & Advisor Recruiting',
    ],
    keyDisciplines: [
      'Registered Investment Advisors (RIAs) & Fiduciary Advisory',
      'Single & Multi-Family Office (MFO) Management',
      'High-Net-Worth (HNW) & UHNW Private Client Advisory',
      'Discretionary Portfolio Management & Asset Allocation',
      'Fiduciary Trust Administration & Estate Planning',
      'Alternative Investments (Private Equity, Private Credit, Real Assets)',
    ],
    recruitingExpertise: [
      'Deep national network spanning top-performing RIAs, private banks, and family offices.',
      'Proven expertise in analyzing portable Assets Under Management (AUM) and client retention.',
      'Discreet transition advisory respecting Broker Protocol and non-solicitation covenants.',
      'Track record placing investment strategists who deliver consistent risk-adjusted returns.',
    ],
    worldBridgeWayPoints: [
      {
        title: 'Absolute Discretion & Trust',
        desc: 'We safeguard advisor books and firm reputations with strict confidentiality protocols throughout the search.',
      },
      {
        title: 'AUM & Compliance Due Diligence',
        desc: 'Every candidate undergoes thorough BrokerCheck, SEC ADV, and historical production verification.',
      },
      {
        title: 'Fiduciary Culture Fit',
        desc: 'We place advisors who share your firm\'s dedication to high-touch client service and ethical stewardship.',
      },
    ],
  },
};

