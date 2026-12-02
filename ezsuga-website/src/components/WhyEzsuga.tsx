import {
  Handshake,
  Layers,
  Lightbulb,
  Sprout,
  Cpu,
  HeartHandshake,
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

const reasons = [
  {
    icon: Layers,
    title: "Diversified Business Ecosystem",
    text: "Multiple independent business brands operating across technology, sustainability and talent under one corporate group.",
  },
  {
    icon: Lightbulb,
    title: "Innovation-Driven Approach",
    text: "Continuous innovation in products, services and business models to stay ahead of changing markets.",
  },
  {
    icon: Cpu,
    title: "Technology-Led Solutions",
    text: "AI, automation and digital platforms at the core of every business we build and operate.",
  },
  {
    icon: HeartHandshake,
    title: "People & Talent Focus",
    text: "We believe innovation begins with people — connecting talent, education and opportunity.",
  },
  {
    icon: Handshake,
    title: "Strategic Partnerships",
    text: "Collaborations with institutions, enterprises and industry leaders to create shared value.",
  },
  {
    icon: Sprout,
    title: "Sustainable Growth",
    text: "Long-term, responsible business development that creates value for society and the environment.",
  },
] as const;

export default function WhyEzsuga() {
  return (
    <section
      id="why-ezsuga"
      className="bg-white py-20 sm:py-24"
      aria-label="Why EZSUGA"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="Why EZSUGA"
          subtitle="What sets our business group apart."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="flex gap-5 rounded-2xl border border-line bg-mist p-6 transition hover:-translate-y-1 hover:bg-white hover:shadow-card"
            >
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-navy text-teal">
                <Icon className="size-5.5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-base font-bold text-navy">
                  {title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-soft">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
