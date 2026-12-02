import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, GraduationCap, Lightbulb, Rocket, Users } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Build your future with EZSUGA. Join us in building future-ready businesses and creating meaningful opportunities.",
};

const values = [
  {
    icon: Lightbulb,
    title: "Innovate Every Day",
    text: "Work on AI, technology, talent and sustainability initiatives that shape future-ready businesses.",
  },
  {
    icon: Rocket,
    title: "Grow With the Group",
    text: "As our business ecosystem expands, so do opportunities to lead, build and own new initiatives.",
  },
  {
    icon: Users,
    title: "People-First Culture",
    text: "We believe innovation begins with people — collaboration, learning and ownership define how we work.",
  },
  {
    icon: GraduationCap,
    title: "Continuous Learning",
    text: "Education and upskilling are part of our DNA, for our customers and for our own teams.",
  },
] as const;

export default function CareersPage() {
  return (
    <>
      <PageHeader
        eyebrow="Careers"
        title="Build Your Future With EZSUGA"
        subtitle="We believe innovation begins with people. Join us in building future-ready businesses and creating meaningful opportunities."
      />

      <section className="bg-white py-20 sm:py-24" aria-label="Working at EZSUGA">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="rounded-2xl border border-line bg-mist p-6 transition hover:-translate-y-1 hover:shadow-card"
              >
                <span className="grid size-11 place-items-center rounded-xl bg-navy text-teal">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h2 className="mt-4 font-display text-base font-bold text-navy">
                  {title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-soft">{text}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 rounded-3xl bg-navy p-10 text-center sm:p-14">
            <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
              Current Openings
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/70">
              We are not advertising specific vacancies at the moment. We are
              always interested in meeting talented people — share your profile
              and we will reach out as opportunities open across our businesses.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-teal px-8 py-3.5 text-sm font-bold text-navy transition hover:bg-teal-600 hover:text-white"
            >
              Share Your Profile
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <p className="mt-5 text-xs text-white/45">
              Or write to us at {siteConfig.contact.email}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
