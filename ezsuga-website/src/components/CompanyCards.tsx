import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  Cpu,
  Recycle,
  Users,
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { companies, type Company } from "@/data/companies";

const visuals = {
  technology: {
    icon: Cpu,
    gradient: "from-[#123b5d] via-[#0f3a60] to-[#0b2e4e]",
    accent: "text-teal",
  },
  environment: {
    icon: Recycle,
    gradient: "from-[#0e4d43] via-[#0f5c4d] to-[#0b2e4e]",
    accent: "text-emerald-300",
  },
  talent: {
    icon: Users,
    gradient: "from-[#1d3f6e] via-[#123b5d] to-[#08243d]",
    accent: "text-sky-300",
  },
} as const;

function CompanyCta({ company }: { company: Company }) {
  if (company.status === "coming-soon") {
    return (
      <span className="inline-flex items-center gap-2 text-sm font-bold text-soft">
        <Clock className="size-4" aria-hidden="true" />
        Coming Soon
      </span>
    );
  }
  if (company.websiteUrl) {
    return (
      <a
        href={company.websiteUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 text-sm font-bold text-teal-600 transition hover:text-navy"
      >
        {company.ctaLabel}
        <ArrowUpRight className="size-4" aria-hidden="true" />
      </a>
    );
  }
  // Website URL not configured yet — link to the detailed profile instead
  // of a non-existent external site.
  return (
    <Link
      href={`/companies#${company.id}`}
      className="inline-flex items-center gap-2 text-sm font-bold text-teal-600 transition hover:text-navy"
    >
      Explore Company
      <ArrowRight className="size-4" aria-hidden="true" />
    </Link>
  );
}

export default function CompanyCards({ heading = true }: { heading?: boolean }) {
  return (
    <section
      id="ecosystem"
      className="bg-mist py-20 sm:py-24"
      aria-label="Our business ecosystem"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        {heading && (
          <SectionHeading
            eyebrow="Our Companies"
            title="Our Business Ecosystem"
            subtitle="Independent business divisions under the EZSUGA group."
          />
        )}

        <div className="mt-14 grid gap-7 md:grid-cols-2 xl:grid-cols-3">
          {companies.map((company) => {
            const visual = visuals[company.icon];
            const Icon = visual.icon;
            return (
              <article
                key={company.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-card transition duration-300 hover:-translate-y-1.5 hover:shadow-card-hover"
              >
                <div
                  className={`relative flex h-44 items-center justify-center bg-gradient-to-br ${visual.gradient}`}
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 opacity-20 [background:radial-gradient(circle_at_75%_20%,rgba(17,197,189,0.5),transparent_55%)]"
                  />
                  <Icon
                    className={`relative size-14 ${visual.accent} transition-transform duration-300 group-hover:scale-110`}
                    aria-hidden="true"
                  />
                  <span
                    className={`absolute top-4 right-4 rounded-full px-3 py-1 text-[11px] font-bold tracking-wide uppercase ${
                      company.status === "active"
                        ? "bg-teal text-navy"
                        : "bg-white/15 text-white backdrop-blur"
                    }`}
                  >
                    {company.statusLabel}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-7">
                  <span className="text-[11px] font-bold tracking-[0.18em] text-teal-600 uppercase">
                    {company.category}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-extrabold text-navy">
                    {company.name}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-soft italic">
                    {company.tagline}
                  </p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-soft">
                    {company.description}
                  </p>
                  {company.note && (
                    <p className="mt-3 text-xs font-medium text-soft/80">
                      {company.note}
                    </p>
                  )}
                  <div className="mt-6 border-t border-line pt-5">
                    <CompanyCta company={company} />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
