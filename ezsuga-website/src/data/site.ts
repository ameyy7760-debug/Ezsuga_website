/**
 * Central site configuration for EZSUGA PRIVATE LIMITED.
 * Update values here — no UI component changes are required.
 */
export const siteConfig = {
  legalName: "EZSUGA PRIVATE LIMITED",
  shortName: "EZSUGA",
  tagline: "Learn. Hire. Innovate.",
  brandPromise: "Empowering Talent. Enabling Innovation. Driving Growth.",

  /**
   * Configurable domain. Replace via NEXT_PUBLIC_SITE_URL (or edit the
   * fallback) once the corporate domain is confirmed. Used for metadata,
   * Open Graph, sitemap and robots.
   */
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://ezsuga.example",

  description:
    "EZSUGA PRIVATE LIMITED is a future-focused organization committed to empowering individuals, institutions, and enterprises through innovative solutions in Talent Acquisition, Education, Artificial Intelligence, Technology, Business Consulting, Digital Transformation, Research & Development, and Global Strategic Partnerships.",

  contact: {
    /** Placeholder — replace with the confirmed corporate email. */
    email: "info@ezsuga.example",
    /** Placeholder — replace with the confirmed corporate phone number. */
    phone: "+91 00000 00000",
    /** Registered-office State per the MOA. Full address to be announced. */
    address: "Registered Office: State of Tamil Nadu, India",
    addressNote:
      "Complete registered office address will be published upon confirmation.",
  },

  /**
   * Optional form service endpoint (e.g. Formspree / Basin). When empty,
   * the contact form shows a direct-contact notice instead of pretending
   * to submit.
   */
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "",

  vision:
    "To become a globally trusted ecosystem for talent, education, technology, innovation, and business transformation, creating sustainable value for individuals, organizations, and society.",
  mission:
    "To empower organizations and individuals through strategic talent solutions, innovative education, AI-driven technologies, business consulting, and global partnerships, delivering measurable impact and long-term success.",
};
