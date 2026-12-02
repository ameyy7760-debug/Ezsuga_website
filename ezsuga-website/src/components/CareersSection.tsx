import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CareersSection() {
  return (
    <section
      id="careers"
      className="relative overflow-hidden bg-navy py-20 sm:py-24"
      aria-label="Careers"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-30 [background:radial-gradient(circle_at_20%_120%,rgba(17,197,189,0.35),transparent_55%)]"
      />
      <div className="relative mx-auto w-full max-w-4xl px-5 text-center sm:px-8">
        <p className="mb-4 text-xs font-bold tracking-[0.22em] text-teal uppercase">
          Careers
        </p>
        <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          Build Your Future With EZSUGA
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
          We believe innovation begins with people. Join us in building
          future-ready businesses and creating meaningful opportunities.
        </p>
        <div className="mt-9">
          <Link
            href="/careers"
            className="inline-flex items-center gap-2 rounded-full bg-teal px-8 py-3.5 text-sm font-bold text-navy transition hover:bg-teal-600 hover:text-white"
          >
            Explore Careers
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
