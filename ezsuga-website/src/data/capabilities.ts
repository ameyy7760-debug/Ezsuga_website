/**
 * Corporate capabilities and business interests, derived from the
 * Memorandum of Association objects and the Company Prospect.
 * These represent corporate capabilities — not all are operational yet.
 */
export interface Capability {
  title: string;
  description: string;
  icon:
    | "code"
    | "brain"
    | "cloud"
    | "megaphone"
    | "users"
    | "graduation"
    | "briefcase"
    | "refresh"
    | "leaf"
    | "handshake";
}

export const capabilities: Capability[] = [
  {
    title: "Technology & Software Development",
    description:
      "Designing, developing and operating software, websites and mobile applications.",
    icon: "code",
  },
  {
    title: "Artificial Intelligence & Automation",
    description:
      "AI solutions, automation systems and intelligent customer-engagement technologies.",
    icon: "brain",
  },
  {
    title: "SaaS & Digital Platforms",
    description:
      "Cloud-based platforms and Software-as-a-Service products for modern enterprises.",
    icon: "cloud",
  },
  {
    title: "Digital Marketing",
    description:
      "Digital marketing, social media management and customer engagement services.",
    icon: "megaphone",
  },
  {
    title: "Talent Acquisition",
    description:
      "Recruitment, campus hiring and workforce solutions connecting talent with opportunity.",
    icon: "users",
  },
  {
    title: "Education & Training",
    description:
      "Industry-oriented learning, upskilling and employability-focused programmes.",
    icon: "graduation",
  },
  {
    title: "Business Consulting",
    description:
      "IT consulting and enterprise advisory supporting business performance.",
    icon: "briefcase",
  },
  {
    title: "Digital Transformation",
    description:
      "Business automation and technology-enabled transformation initiatives.",
    icon: "refresh",
  },
  {
    title: "Environmental & Sustainability Solutions",
    description:
      "Resource recovery, recycling coordination and sustainability services.",
    icon: "leaf",
  },
  {
    title: "Strategic Partnerships",
    description:
      "Subsidiaries, joint ventures, IP development and global commercial collaborations.",
    icon: "handshake",
  },
];
