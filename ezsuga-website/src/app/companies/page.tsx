import type { Metadata } from "next";
import { ArrowUpRight, CheckCircle2, Clock } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import CompanyCards from "@/components/CompanyCards";
import { companies } from "@/data/companies";

export const metadata: Metadata = {
  title: "Our Companies",
  description:
    "The EZSUGA business ecosystem — Linkproweb (Technology), Environmental Solutions (Sustainability) and EZSUGA Talent (Workforce Solutions).",
};

export default function CompaniesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Companies"
        title="Our Business Ecosystem"
        subtitle="Independent business brands with their own identity, operated under the EZSUGA group."
      />
      <CompanyCards heading={false} />

      {/* Detailed company profiles */}
      <section className="bg-white py-20 sm:py-24" aria-label="Company profiles">
        <div className="mx-auto w-full max-w-5xl space-y-16 px-5 sm:px-8">
          {companies.map((company) => (
            <article
              key={company.id}
              id={company.id}
              className="scroll-mt-28 rounded-3xl border border-line bg-mist p-8 sm:p-12"
              aria-label={`${company.name} profile`}
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="text-[11px] font-bold tracking-[0.18em] text-teal-600 uppercase">
                    {company.category}
                  </span>
                  <h2 className="mt-1 font-display text-2xl font-extrabold text-navy sm:text-3xl">
                    {company.name}
                  </h2>
                  <p className="mt-1 text-sm font-semibold text-soft italic">
                    {company.tagline}
                  </p>
                </div>
                <span
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold tracking-wide uppercase ${
                    company.status === "active"
                      ? "bg-teal text-navy"
                      : "bg-navy/8 text-soft"
                  }`}
                >
                  {company.status === "active" ? (
                    <CheckCircle2 className="size-3.5" aria-hidden="true" />
                  ) : (
                    <Clock className="size-3.5" aria-hidden="true" />
                  )}
                  {company.statusLabel}
                </span>
              </div>

              <p className="mt-6 max-w-3xl text-base leading-relaxed text-soft">
                {company.description}
              </p>
              {company.note && (
                <p className="mt-3 text-sm font-medium text-soft/80">
                  {company.note}
                </p>
              )}

              <h3 className="mt-8 font-display text-sm font-extrabold tracking-wider text-navy uppercase">
                Core Services &amp; Activities
              </h3>
              <ul className="mt-4 grid gap-x-8 gap-y-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {company.services.map((service) => (
                  <li
                    key={service}
                    className="flex items-center gap-2.5 text-sm text-ink"
                  >
                    <span
                      aria-hidden="true"
                      className="size-1.5 shrink-0 rounded-full bg-teal"
                    />
                    {service}
                  </li>
                ))}
              </ul>

              {company.status === "active" && company.websiteUrl && (
                <a
                  href={company.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-9 inline-flex items-center gap-2 rounded-full bg-navy px-7 py-3 text-sm font-bold text-white transition hover:bg-teal hover:text-navy"
                >
                  {company.ctaLabel}
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              )}
              {company.status === "active" && !company.websiteUrl && (
                <p className="mt-9 text-sm font-semibold text-soft">
                  Independent company website launching soon.
                </p>
              )}
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
