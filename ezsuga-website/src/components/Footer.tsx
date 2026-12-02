import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { BrandMark } from "@/components/Brand";
import { companies } from "@/data/companies";
import { siteConfig } from "@/data/site";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/companies", label: "Our Companies" },
  { href: "/capabilities", label: "Our Capabilities" },
  { href: "/leadership", label: "Leadership" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact Us" },
] as const;

export default function Footer() {
  return (
    <footer className="bg-navy text-white" aria-label="Footer">
      <div className="mx-auto grid w-full max-w-7xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div>
          <Link href="/" aria-label={`${siteConfig.legalName} — Home`}>
            <BrandMark />
          </Link>
          <p className="mt-5 text-sm font-bold text-teal">{siteConfig.tagline}</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/60">
            {siteConfig.brandPromise} A multidisciplinary organisation building
            a diversified business ecosystem across talent, technology,
            education and sustainability.
          </p>
        </div>

        <nav aria-label="Quick links">
          <h3 className="font-display text-sm font-extrabold tracking-wider uppercase">
            Quick Links
          </h3>
          <ul className="mt-5 space-y-3">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-white/65 transition hover:text-teal"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Our companies">
          <h3 className="font-display text-sm font-extrabold tracking-wider uppercase">
            Our Companies
          </h3>
          <ul className="mt-5 space-y-3">
            {companies.map((company) => (
              <li key={company.id}>
                <Link
                  href={`/companies#${company.id}`}
                  className="text-sm text-white/65 transition hover:text-teal"
                >
                  {company.name}
                  {company.status === "coming-soon" && (
                    <span className="ml-2 rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-bold tracking-wide uppercase">
                      Soon
                    </span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="font-display text-sm font-extrabold tracking-wider uppercase">
            Get In Touch
          </h3>
          <ul className="mt-5 space-y-4">
            <li className="flex items-start gap-3 text-sm text-white/65">
              <MapPin className="mt-0.5 size-4 shrink-0 text-teal" aria-hidden="true" />
              {siteConfig.contact.address}
            </li>
            <li className="flex items-start gap-3 text-sm">
              <Mail className="mt-0.5 size-4 shrink-0 text-teal" aria-hidden="true" />
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="text-white/65 transition hover:text-teal"
              >
                {siteConfig.contact.email}
              </a>
            </li>
            <li className="flex items-start gap-3 text-sm text-white/65">
              <Phone className="mt-0.5 size-4 shrink-0 text-teal" aria-hidden="true" />
              {siteConfig.contact.phone}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-4 px-5 py-6 text-xs text-white/50 sm:flex-row sm:px-8">
          <p>
            © {new Date().getFullYear()} {siteConfig.legalName}. All rights
            reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="transition hover:text-teal">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition hover:text-teal">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
