export type CategoryFilter =
  | 'All'
  | 'Creative & Design'
  | 'Tech & Web'
  | 'Marketing & Social'
  | 'Content & Research';

export interface ProjectGig {
  id: string;
  title: string;
  category: Exclude<CategoryFilter, 'All'>;
  payoutRange: string;
  duration: string;
  demand: 'High Demand' | 'Trending' | 'Top Rated';
  description: string;
  skills: string[];
  accentBg: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  badge: string;
}

export interface LeaderProfile {
  name: string;
  role: string;
  credentials: string;
  quote: string;
  bio: string;
  initials: string;
  linkedinUrl: string;
  accentColor: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  tag: 'Safety' | 'Payments' | 'Teens' | 'Companies';
}

export const IMPACT_METRICS = [
  { value: 50, suffix: 'L+', label: 'Teenlancers', sublabel: 'Across 1,200+ Indian cities' },
  { value: 4000, suffix: '+', label: 'Companies', sublabel: 'Startups to Fortune 500s' },
  { value: 12, suffix: '+', label: 'Skill Categories', sublabel: 'Vetted digital & creative gigs' },
  { value: 10, prefix: '₹', suffix: 'Cr+', label: 'Teen Earnings', sublabel: 'Paid directly & transparently' },
];

export const MEDIA_PARTNERS = [
  { name: 'Shark Tank India', tag: 'As Seen On' },
  { name: 'Forbes India', tag: 'Featured' },
  { name: 'The Economic Times', tag: 'Spotlight' },
  { name: 'Inc42', tag: 'Top EdFinTech' },
  { name: 'YourStory', tag: 'Startup Story' },
  { name: 'Business Standard', tag: 'Growth' },
  { name: 'Mint', tag: 'Youth Economy' },
];

export const DUAL_AUDIENCE_DATA = {
  teenlancer: {
    headline: 'Turn screen time into skill time—and real income.',
    subtext: 'Designed for ambitious 14–22 year olds ready to build proof of work before graduation.',
    cards: [
      {
        title: 'Learn by Doing Real Projects',
        metric: '12+ Career Tracks',
        description:
          'Skip theoretical case studies. Ship actual reels, websites, pitch decks, and research reports for growing brands.',
      },
      {
        title: 'Earn Directly with Zero Fees',
        metric: '₹2,000 – ₹15,000 / gig',
        description:
          'Every project has upfront milestone escrow. Once approved, payouts land directly in your verified bank or UPI wallet.',
      },
      {
        title: 'Build a Verified Portfolio',
        metric: 'Experience Certificates',
        description:
          'Earn official Funngro & company-endorsed project certificates that give your college and internship resume an unfair edge.',
      },
    ],
  },
  company: {
    headline: 'Tap into India’s sharpest Gen-Z digital natives.',
    subtext: 'Fast turnaround, native cultural fluency, and cost-effective execution for modern teams.',
    cards: [
      {
        title: 'Pre-Vetted Talent in 48 Hours',
        metric: 'Top 8% Assessment Pass Rate',
        description:
          'Only teens who pass Funngro’s practical skill assessments can apply—saving your team hours of resume screening.',
      },
      {
        title: 'Authentic Gen-Z Perspective',
        metric: '3.2x Higher Social Engagement',
        description:
          'Get scroll-stopping reels, meme campaigns, campus insights, and UX feedback straight from India’s core digital demographic.',
      },
      {
        title: 'Managed Escrow & Compliance',
        metric: '100% Milestone Protected',
        description:
          'Standardized briefs, parental consent verification, and automated GST invoicing keep every engagement effortless.',
      },
    ],
  },
};

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Register & Build Profile',
    subtitle: '2-min onboarding',
    description:
      'Sign up on the Funngro app with age verification, parental consent sync (for minors), and your top digital interests.',
    badge: 'Instant Verification',
  },
  {
    step: '02',
    title: 'Pass Skill Assessments',
    subtitle: 'Prove your craft',
    description:
      'Complete short, practical mini-challenges in design, coding, video, or writing to unlock paid live company projects.',
    badge: 'Merit Badge Unlocked',
  },
  {
    step: '03',
    title: 'Apply & Deliver Projects',
    subtitle: 'Work with real founders',
    description:
      'Browse curated briefs, submit your pitch, collaborate in monitored workspaces, and ship work on deadline.',
    badge: 'Escrow Protected',
  },
  {
    step: '04',
    title: 'Get Paid Directly',
    subtitle: 'Financial independence',
    description:
      'Receive verified payouts directly upon milestone approval—plus earn an official company experience certificate.',
    badge: 'Zero Commission',
  },
];

export const PROJECT_CATEGORIES: CategoryFilter[] = [
  'All',
  'Creative & Design',
  'Tech & Web',
  'Marketing & Social',
  'Content & Research',
];

export const PROJECT_GIGS: ProjectGig[] = [
  {
    id: 'social-media-mgmt',
    title: 'Social Media Management',
    category: 'Marketing & Social',
    payoutRange: '₹4,500 – ₹12,000',
    duration: '2–4 Weeks',
    demand: 'High Demand',
    description:
      'Plan content calendars, write crisp captions, and grow Instagram & LinkedIn engagement for D2C brands.',
    skills: ['Content Calendar', 'Instagram Reels', 'Trend Analysis'],
    accentBg: 'from-emerald-500/15 to-teal-500/5',
  },
  {
    id: 'video-editing',
    title: 'Short-Form Video Editing',
    category: 'Creative & Design',
    payoutRange: '₹2,500 – ₹8,000',
    duration: '3–7 Days',
    demand: 'Trending',
    description:
      'Edit high-retention Reels, YouTube Shorts, and product explainers with kinetic typography and clean sound design.',
    skills: ['CapCut / Premiere', 'Motion Captions', 'Pacing'],
    accentBg: 'from-emerald-500/15 to-lime-500/5',
  },
  {
    id: 'website-design',
    title: 'Website & UI Design',
    category: 'Tech & Web',
    payoutRange: '₹6,000 – ₹18,000',
    duration: '1–3 Weeks',
    demand: 'Top Rated',
    description:
      'Design responsive landing pages and interactive prototypes in Figma, Webflow, or React for early-stage startups.',
    skills: ['Figma', 'Responsive UI', 'Landing Pages'],
    accentBg: 'from-slate-800/10 to-emerald-500/10',
  },
  {
    id: 'voice-over',
    title: 'Voice Over & Audio',
    category: 'Creative & Design',
    payoutRange: '₹1,800 – ₹5,000',
    duration: '2–4 Days',
    demand: 'Top Rated',
    description:
      'Record crisp Hindi, English, or regional voice-overs for product demos, animated explainers, and podcast intros.',
    skills: ['Studio Clarity', 'Bilingual', 'Storytelling'],
    accentBg: 'from-emerald-500/15 to-teal-500/5',
  },
  {
    id: 'content-writing',
    title: 'Content & Copywriting',
    category: 'Content & Research',
    payoutRange: '₹2,000 – ₹6,500',
    duration: '4–10 Days',
    demand: 'High Demand',
    description:
      'Craft SEO blogs, newsletter editions, product descriptions, and Gen-Z ad hooks that convert readers into users.',
    skills: ['SEO Writing', 'Ad Copy', 'Storyboarding'],
    accentBg: 'from-teal-500/15 to-emerald-500/5',
  },
  {
    id: 'market-research',
    title: 'Gen-Z Market Research',
    category: 'Content & Research',
    payoutRange: '₹2,500 – ₹7,000',
    duration: '1–2 Weeks',
    demand: 'Trending',
    description:
      'Conduct campus surveys, competitor teardown decks, and consumer perception audits for consumer-tech launches.',
    skills: ['User Surveys', 'Competitor Decks', 'Insights'],
    accentBg: 'from-emerald-500/15 to-slate-500/5',
  },
  {
    id: 'app-testing',
    title: 'App & QA Testing',
    category: 'Tech & Web',
    payoutRange: '₹2,000 – ₹6,000',
    duration: '3–6 Days',
    demand: 'High Demand',
    description:
      'Test iOS, Android, and web apps across real devices to log edge-case bugs, UX friction, and onboarding feedback.',
    skills: ['Bug Reports', 'UX Audit', 'Cross-Device QA'],
    accentBg: 'from-slate-800/10 to-emerald-500/10',
  },
  {
    id: 'graphic-design',
    title: 'Brand & Graphic Design',
    category: 'Creative & Design',
    payoutRange: '₹3,000 – ₹9,500',
    duration: '5–10 Days',
    demand: 'Top Rated',
    description:
      'Create pitch deck visuals, social carousels, packaging mockups, and event creatives aligned with brand guidelines.',
    skills: ['Illustrator / Canva', 'Carousel Systems', 'Typography'],
    accentBg: 'from-emerald-500/15 to-lime-500/5',
  },
];

export const LEADERS: LeaderProfile[] = [
  {
    name: 'Payal Jain',
    role: 'Co-Founder & CEO',
    credentials: '20+ yrs Finance & Strategy • Ex-Corporate Leader',
    quote:
      'When teenagers earn their very first ₹1,000 through their own skill, it doesn’t just fund a purchase—it rewires their confidence for life.',
    bio: 'Leads Funngro’s national mission, parent-trust framework, and strategic partnerships across schools, colleges, and enterprise brands.',
    initials: 'PJ',
    linkedinUrl: 'https://www.linkedin.com/company/funngro/',
    accentColor: 'from-emerald-500 to-teal-600',
  },
  {
    name: 'Anik Jain',
    role: 'Co-Founder & COO',
    credentials: 'Product & FinTech Architect • Shark Tank India Alumni',
    quote:
      'We engineered Funngro like a modern FinTech product: transparent escrow, verified skill proofs, and zero friction between talent and opportunity.',
    bio: 'Heads product engineering, company marketplace operations, and Teenlancer skill assessment pipelines serving 50L+ youth.',
    initials: 'AJ',
    linkedinUrl: 'https://www.linkedin.com/company/funngro/',
    accentColor: 'from-[#0B132B] to-emerald-700',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'safety-parents',
    tag: 'Safety',
    question: 'Is Funngro safe for teenagers under 18? How are parents involved?',
    answer:
      'Safety is foundational at Funngro. Every teen under 18 completes a parent/guardian consent flow during onboarding. All project communication happens inside monitored, structured project workspaces—personal phone numbers or private off-platform deals are never required, and every company is KYC-verified before posting a brief.',
  },
  {
    id: 'payments-withdrawal',
    tag: 'Payments',
    question: 'How do Teenlancers receive payments, and is there any platform fee?',
    answer:
      'Companies deposit the project payout into Funngro’s escrow before work begins. Once you submit the deliverables and the company approves the milestone, funds are released directly to your Funngro wallet and can be withdrawn to a verified bank account or UPI ID (or parent-linked account for minors) with complete transparency.',
  },
  {
    id: 'skill-assessments',
    tag: 'Teens',
    question: 'What if I am a beginner with no prior work experience?',
    answer:
      'You do not need a prior resume! Funngro evaluates you on practical skill assessments—like editing a sample 30-second clip, writing a short social caption, or reviewing a landing page. Passing these bite-sized assessments unlocks paid projects tailored to your current skill level.',
  },
  {
    id: 'company-onboarding',
    tag: 'Companies',
    question: 'How fast can a company hire Teenlancers and how is quality assured?',
    answer:
      'Companies can post a scoped project brief in under 5 minutes and start receiving curated applications from pre-assessed Teenlancers within hours. You review sample portfolios, shortlist candidates, and pay only when deliverables meet the agreed brief milestones.',
  },
];
