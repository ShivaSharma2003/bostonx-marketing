import {
  BarChart3,
  CalendarDays,
  Clapperboard,
  Code2,
  MousePointerClick,
  Search,
  Target,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  id: string;
  slug: string;
  name: string;
  icon: LucideIcon;
  shortDescription: string;
  longDescription: string;
  problemsSolved: string[];
  deliverables: string[];
  processSteps: string[];
  recommendedFor: string[];
  faq: { question: string; answer: string }[];
  ctaLabel: string;
};

const standardProcess = [
  "Audit your current digital presence and conversion path.",
  "Define the clearest growth priority and campaign structure.",
  "Build the creative, page, tracking, or content system needed.",
  "Launch, measure, report, and improve based on real signals.",
];

export const services: Service[] = [
  {
    id: "google-ads",
    slug: "google-ads-management",
    name: "Google Ads Management",
    icon: Target,
    shortDescription:
      "High-intent search and performance campaigns built to attract qualified leads and maximize ROI.",
    longDescription:
      "Google Ads management for businesses that need measurable demand capture, cleaner campaign structure, and more useful conversion signals.",
    problemsSolved: ["Low-quality traffic", "Wasted ad spend", "Poor conversion tracking", "Weak keyword targeting"],
    deliverables: [
      "Campaign setup",
      "Keyword research",
      "Ad copy",
      "Conversion tracking guidance",
      "Search campaigns",
      "Performance optimization",
      "Reporting",
    ],
    processSteps: standardProcess,
    recommendedFor: ["Local services", "Clinics", "B2B teams", "Real estate", "High-intent lead generation"],
    faq: [
      {
        question: "Can Google Ads start quickly?",
        answer: "Yes. Setup speed depends on tracking, landing pages, and offer clarity, but search campaigns can often move faster than long-term organic channels.",
      },
      {
        question: "Is ad spend included?",
        answer: "Ad spend is usually separate from management fees and is planned during consultation.",
      },
    ],
    ctaLabel: "Enquire for this service",
  },
  {
    id: "meta-ads",
    slug: "meta-ads-management",
    name: "Meta Ads Management",
    icon: BarChart3,
    shortDescription:
      "Strategic Facebook and Instagram ad campaigns built for awareness, retargeting, and conversions.",
    longDescription:
      "Meta Ads management for brands that need sharper audiences, better creative direction, and a stronger retargeting path.",
    problemsSolved: ["Poor lead quality", "Low social ad performance", "Weak retargeting", "Inconsistent campaign structure"],
    deliverables: ["Campaign setup", "Audience research", "Creative direction", "Retargeting setup", "Ad copy", "Performance reporting"],
    processSteps: standardProcess,
    recommendedFor: ["D2C brands", "Restaurants", "Real estate", "Coaching businesses", "Social-first campaigns"],
    faq: [
      {
        question: "Do you create ad creatives?",
        answer: "BostonX Marketing can guide creative direction, ad concepts, copy, and campaign-ready visual planning.",
      },
      {
        question: "Can Meta Ads work for lead generation?",
        answer: "Yes, when the audience, offer, landing page, and follow-up system are built together.",
      },
    ],
    ctaLabel: "Enquire for this service",
  },
  {
    id: "social-media",
    slug: "social-media-management",
    name: "Social Media Management",
    icon: CalendarDays,
    shortDescription:
      "Consistent content planning, creative direction, posting, and engagement systems for brand growth.",
    longDescription:
      "Social media management that turns scattered posting into a clear brand presence with planned content and consistent execution.",
    problemsSolved: ["Inconsistent posting", "Weak brand presence", "Low engagement", "No content calendar"],
    deliverables: ["Content calendar", "Post ideas", "Captions", "Creative direction", "Scheduling support", "Engagement planning", "Monthly content strategy"],
    processSteps: standardProcess,
    recommendedFor: ["Local brands", "Fashion and D2C", "Clinics", "Restaurants", "Professional services"],
    faq: [
      {
        question: "Can I choose only social media?",
        answer: "Yes. You can start with social media management and add ads, landing pages, or SEO later.",
      },
      {
        question: "Do you plan monthly content?",
        answer: "Yes. Content strategy and planning are core parts of the service.",
      },
    ],
    ctaLabel: "Enquire for this service",
  },
  {
    id: "commercial-video",
    slug: "commercial-video",
    name: "Commercial Video",
    icon: Clapperboard,
    shortDescription:
      "Premium commercial video concepts, scripts, ad creatives, and campaign-ready brand visuals.",
    longDescription:
      "Commercial video planning for businesses that need stronger storytelling, sharper campaign assets, and a more professional first impression.",
    problemsSolved: ["Weak brand presentation", "Low ad creative quality", "No professional video assets", "Poor product/service storytelling"],
    deliverables: ["Video concepts", "Scripts", "Storyboards", "Short-form commercial ad ideas", "Creative direction", "Editing guidance", "Campaign-ready video planning"],
    processSteps: standardProcess,
    recommendedFor: ["Real estate", "Restaurants", "D2C brands", "Clinics", "Service launches"],
    faq: [
      {
        question: "Is this only for ads?",
        answer: "No. Commercial video can support ads, websites, landing pages, social media, and sales presentations.",
      },
      {
        question: "Can you help with scripts?",
        answer: "Yes. Concepts, scripts, and campaign-ready planning are included in the service scope.",
      },
    ],
    ctaLabel: "Enquire for this service",
  },
  {
    id: "website",
    slug: "website-deployment",
    name: "Website Deployment",
    icon: Code2,
    shortDescription:
      "Fast, secure, modern business websites built for trust, speed, and lead generation.",
    longDescription:
      "Modern website deployment for businesses that need a faster, clearer, more credible web presence built around enquiries.",
    problemsSolved: ["Outdated website", "Slow website", "Poor mobile experience", "Weak trust and conversion"],
    deliverables: ["Modern website build", "Responsive design", "SEO-friendly structure", "Contact forms", "Service pages", "Landing sections", "Deployment support"],
    processSteps: standardProcess,
    recommendedFor: ["SMEs", "New brands", "Service businesses", "Local companies", "International-facing teams"],
    faq: [
      {
        question: "Will the site be mobile-friendly?",
        answer: "Yes. Mobile responsiveness, speed, structure, and conversion flow are central to the website process.",
      },
      {
        question: "Can service pages be included?",
        answer: "Yes. Service pages are recommended for clarity, SEO, and better enquiry intent.",
      },
    ],
    ctaLabel: "Enquire for this service",
  },
  {
    id: "landing-page",
    slug: "landing-page-optimization",
    name: "Landing Page Optimization",
    icon: MousePointerClick,
    shortDescription:
      "High-converting landing pages designed to turn traffic into real enquiries and customers.",
    longDescription:
      "Landing page optimization for paid and organic traffic that needs clearer messaging, stronger CTAs, and fewer conversion leaks.",
    problemsSolved: ["Paid traffic not converting", "Weak CTAs", "Confusing page structure", "Poor mobile landing experience"],
    deliverables: ["Landing page audit", "Conversion-focused copy", "CTA improvement", "Form optimization", "Layout improvement", "A/B testing suggestions", "Performance scorecard"],
    processSteps: standardProcess,
    recommendedFor: ["Ad campaigns", "Lead magnets", "Real estate funnels", "Local service offers", "Campaign launches"],
    faq: [
      {
        question: "Do I need a full website redesign?",
        answer: "Not always. A focused landing page can often improve campaign performance without rebuilding the whole site.",
      },
      {
        question: "Can you review an existing page?",
        answer: "Yes. Audits and scorecards are useful starting points for optimization.",
      },
    ],
    ctaLabel: "Enquire for this service",
  },
  {
    id: "seo-aeo",
    slug: "seo-aeo",
    name: "SEO & AEO",
    icon: Search,
    shortDescription:
      "Search visibility and answer-engine optimization to help your business get discovered across Google and AI search.",
    longDescription:
      "SEO and AEO support for businesses that want better discovery, clearer content structure, and more useful visibility in search and AI answer experiences.",
    problemsSolved: ["Low search visibility", "Weak local discovery", "Poor content structure", "No AI-search readiness"],
    deliverables: ["SEO audit", "Keyword research", "On-page SEO", "Technical SEO suggestions", "Content structure", "FAQ schema guidance", "AEO-ready content structure"],
    processSteps: standardProcess,
    recommendedFor: ["Local services", "B2B companies", "Education businesses", "Healthcare", "Content-led brands"],
    faq: [
      {
        question: "What is AEO?",
        answer: "AEO stands for Answer Engine Optimization. It structures content for AI answers, featured snippets, and question-based search.",
      },
      {
        question: "How long does SEO take?",
        answer: "SEO is usually a long-term channel. The right timeline depends on your market, site health, and content depth.",
      },
    ],
    ctaLabel: "Enquire for this service",
  },
];

export const serviceOptions = [...services, { slug: "not-sure-yet", name: "Not Sure Yet" }];

export function getServiceBySlug(slug: string) {
  return services.find((service) => service.slug === slug);
}
