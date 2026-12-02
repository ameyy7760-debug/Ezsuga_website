/**
 * Central business-ecosystem configuration.
 * Add a new company here — the UI renders from this file without changes.
 */
export type CompanyStatus = "active" | "coming-soon";

export interface Company {
  id: string;
  /** Website-facing brand name (configurable). */
  name: string;
  category: string;
  tagline: string;
  description: string;
  services: string[];
  status: CompanyStatus;
  statusLabel: string;
  /**
   * Independent company website URL. Keep empty until the domain is
   * confirmed — the CTA then links to the detailed section on the
   * Our Companies page instead of a non-existent site.
   */
  websiteUrl: string;
  ctaLabel: string;
  /** Visual accent + icon key used by the card component. */
  icon: "technology" | "environment" | "talent";
  note?: string;
}

export const companies: Company[] = [
  {
    id: "linkproweb",
    name: "Linkproweb",
    category: "Technology",
    tagline: "Connect. Automate. Market. Convert. Grow.",
    description:
      "AI Automation, Digital Marketing, CRM and Technology Solutions — an integrated digital technology and marketing business helping organisations strengthen their online presence, automate customer engagement, generate qualified leads and manage customer relationships.",
    services: [
      "AI & Automation",
      "Social Media Management",
      "AI-Powered Customer Replies",
      "Digital Marketing (SEO & SEM)",
      "Google Ads & Meta Ads",
      "Lead Generation",
      "CRM Solutions",
      "Ecommerce Solutions",
      "Creative Design & Branding",
      "Business Analytics & Reporting",
      "Technology Integration",
    ],
    status: "active",
    statusLabel: "Active Business Brand",
    // Configure via NEXT_PUBLIC_LINKPROWEB_URL once the independent
    // Linkproweb website is live.
    websiteUrl: process.env.NEXT_PUBLIC_LINKPROWEB_URL ?? "",
    ctaLabel: "Visit Company Website",
    icon: "technology",
  },
  {
    id: "environmental",
    name: "Environmental Solutions",
    category: "Environmental & Sustainability",
    tagline: "Collect. Recover. Recycle. Renew.",
    description:
      "Waste Collection, Recycling and Resource Recovery — environmental resource management connecting waste generators with authorised recycling partners through technology-enabled solutions.",
    services: [
      "Waste Collection & Logistics",
      "Commercial Waste Management",
      "Residential Waste Management",
      "Industrial Waste Management",
      "Recycling Coordination",
      "Resource Recovery",
      "Recycling Partnerships",
      "Environmental Technology",
      "Sustainability Solutions",
    ],
    status: "coming-soon",
    statusLabel: "Coming Soon",
    websiteUrl: "",
    ctaLabel: "Coming Soon",
    icon: "environment",
    note: "Final company name to be announced.",
  },
  {
    id: "ezsuga-talent",
    name: "EZSUGA Talent",
    category: "Talent & Workforce Solutions",
    tagline: "Connecting organisations with future-ready talent.",
    description:
      "Recruitment, Campus Hiring, Education and Workforce Consulting — connecting organisations with skilled talent through recruitment, education, training and workforce transformation.",
    services: [
      "Campus Hiring",
      "Lateral Recruitment",
      "Talent Acquisition",
      "Recruitment Consulting",
      "Education & Training",
      "Workforce Transformation",
      "Strategic Talent Partnerships",
    ],
    status: "coming-soon",
    statusLabel: "Coming Soon",
    websiteUrl: "",
    ctaLabel: "Coming Soon",
    icon: "talent",
  },
];
