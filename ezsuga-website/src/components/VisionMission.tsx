import { Compass, Rocket } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { siteConfig } from "@/data/site";

export default function VisionMission() {
  return (
    <section
      id="vision"
      className="relative overflow-hidden bg-navy py-20 sm:py-24"
      aria-label="Vision and mission"
    >
      <div
        aria-hidden="true"
        className="absolute -top-28 right-0 size-96 rounded-full bg-teal/10 blur-3xl"
      />
      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Our Direction"
          title="Vision & Mission"
          subtitle="The purpose guiding every EZSUGA business."
          dark
        />

        <div className="mt-14 grid gap-7 lg:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-white/[0.05] p-9 backdrop-blur-sm transition hover:border-teal/40">
            <span className="grid size-12 place-items-center rounded-2xl bg-teal/15 text-teal">
              <Compass className="size-6" aria-hidden="true" />
            </span>
            <h3 className="mt-5 font-display text-xl font-extrabold tracking-wide text-white uppercase">
              Vision
            </h3>
            <p className="mt-4 text-base leading-relaxed text-white/80 sm:text-lg">
              “{siteConfig.vision}”
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.05] p-9 backdrop-blur-sm transition hover:border-teal/40">
            <span className="grid size-12 place-items-center rounded-2xl bg-teal/15 text-teal">
              <Rocket className="size-6" aria-hidden="true" />
            </span>
            <h3 className="mt-5 font-display text-xl font-extrabold tracking-wide text-white uppercase">
              Mission
            </h3>
            <p className="mt-4 text-base leading-relaxed text-white/80 sm:text-lg">
              “{siteConfig.mission}”
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
