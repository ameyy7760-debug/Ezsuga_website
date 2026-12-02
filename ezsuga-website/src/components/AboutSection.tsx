import Link from "next/link";
import { ArrowRight, Building2, Globe2, Lightbulb, Target } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { siteConfig } from "@/data/site";

const highlights = [
  {
    icon: Building2,
    title: "Who We Are",
    text: "A parent organisation building and managing a diversified business ecosystem across talent, technology, education and sustainability.",
  },
  {
    icon: Target,
    title: "What We Do",
    text: "We integrate recruitment expertise, industry-oriented learning, AI-powered technologies, enterprise consulting and workforce transformation.",
  },
  {
    icon: Lightbulb,
    title: "Our Approach to Innovation",
    text: "We transform ideas into opportunities, talent into leadership, and technology into sustainable business value.",
  },
  {
    icon: Globe2,
    title: "Long-Term Growth",
    text: "We partner with corporations, institutions, startups and industry leaders to create lasting impact through collaboration and continuous learning.",
  },
] as const;

export default function AboutSection({ withCta = true }: { withCta?: boolean }) {
  return (
    <section id="about" className="bg-white py-20 sm:py-24" aria-label="About EZSUGA">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Who We Are"
          title="Building Businesses. Creating Opportunities. Driving Innovation."
          subtitle={`About ${siteConfig.legalName}`}
        />

        <div className="mt-14 grid items-start gap-12 lg:grid-cols-[1.05fr_1fr]">
          <div className="space-y-5 text-base leading-relaxed text-soft sm:text-[1.05rem]">
            <p>
              At {siteConfig.legalName}, we believe that innovation begins with
              people. We are building a comprehensive business ecosystem that
              integrates Talent Acquisition, Education, Artificial Intelligence,
              Technology Services, Business Consulting, Research &amp;
              Development, and Global Partnerships to help individuals and
              organisations thrive in a rapidly changing world.
            </p>
            <p>
              Our expertise spans recruitment, workforce transformation, digital
              technologies, enterprise consulting, learning solutions and
              innovation, enabling us to deliver comprehensive solutions that
              address today&apos;s business challenges while preparing for
              tomorrow&apos;s opportunities.
            </p>
            <p>
              With a commitment to excellence, integrity, innovation and
              customer success, EZSUGA is dedicated to transforming ideas into
              opportunities, talent into leadership, and technology into
              sustainable business value.
            </p>
            {withCta && (
              <Link
                href="/about"
                className="inline-flex items-center gap-2 pt-2 text-sm font-bold text-teal-600 transition hover:text-navy"
              >
                Know More About Us
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {highlights.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="rounded-2xl border border-line bg-mist p-6 transition hover:-translate-y-1 hover:shadow-card"
              >
                <span className="grid size-11 place-items-center rounded-xl bg-navy text-teal">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-base font-bold text-navy">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-soft">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
