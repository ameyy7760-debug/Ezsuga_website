import Link from "next/link";
import { ArrowRight, Brain, GraduationCap, Handshake, Leaf, Users } from "lucide-react";
import { siteConfig } from "@/data/site";

const pillars = [
  { icon: Users, label: "Talent Acquisition" },
  { icon: Brain, label: "AI & Technology" },
  { icon: GraduationCap, label: "Education & Training" },
  { icon: Leaf, label: "Sustainability" },
  { icon: Handshake, label: "Strategic Partnerships" },
] as const;

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy" aria-label="Introduction">
      {/* Decorative background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(115deg,#08243d_0%,#0b2e4e_55%,#123b5d_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute -top-32 -right-32 size-[480px] rounded-full bg-teal/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-40 -left-24 size-[420px] rounded-full bg-blue/40 blur-3xl"
      />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 px-5 py-20 sm:px-8 lg:grid-cols-[1.15fr_1fr] lg:py-28">
        <div>
          <p className="mb-5 text-xs font-bold tracking-[0.3em] text-teal uppercase">
            {siteConfig.tagline}
          </p>
          <h1 className="font-display text-4xl leading-[1.08] font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
            Empowering Talent.
            <br />
            Enabling Innovation.
            <br />
            Driving Growth.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
            {siteConfig.legalName} is a multidisciplinary organisation building
            innovative business solutions across technology, artificial
            intelligence, talent acquisition, education, business consulting,
            digital transformation and sustainability.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/companies"
              className="inline-flex items-center gap-2 rounded-full bg-teal px-7 py-3.5 text-sm font-bold text-navy transition hover:bg-teal-600 hover:text-white"
            >
              Explore Our Companies
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-3.5 text-sm font-bold text-white transition hover:border-teal hover:text-teal"
            >
              Discover EZSUGA
            </Link>
          </div>
        </div>

        {/* Brand pillars panel — abstract corporate visual (no stock imagery). */}
        <div className="relative">
          <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-6 shadow-2xl backdrop-blur-sm sm:p-8">
            <p className="text-xs font-bold tracking-[0.22em] text-white/50 uppercase">
              One Group. Multiple Ventures.
            </p>
            <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {pillars.map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="flex items-center gap-3 rounded-2xl border border-white/10 bg-navy/60 px-4 py-4"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-teal/15 text-teal">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-semibold text-white/90">
                    {label}
                  </span>
                </li>
              ))}
              <li className="flex items-center justify-center rounded-2xl border border-dashed border-teal/40 bg-teal/5 px-4 py-4 text-center text-sm font-semibold text-teal">
                Building a diversified business ecosystem
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
