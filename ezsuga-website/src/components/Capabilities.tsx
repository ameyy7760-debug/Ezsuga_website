import {
  Brain,
  Briefcase,
  Cloud,
  Code2,
  GraduationCap,
  Handshake,
  Leaf,
  Megaphone,
  RefreshCw,
  Users,
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { capabilities, type Capability } from "@/data/capabilities";

const icons: Record<Capability["icon"], typeof Code2> = {
  code: Code2,
  brain: Brain,
  cloud: Cloud,
  megaphone: Megaphone,
  users: Users,
  graduation: GraduationCap,
  briefcase: Briefcase,
  refresh: RefreshCw,
  leaf: Leaf,
  handshake: Handshake,
};

export default function Capabilities() {
  return (
    <section
      id="capabilities"
      className="bg-white py-20 sm:py-24"
      aria-label="Corporate capabilities"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="What We Can Do"
          title="Our Corporate Capabilities"
          subtitle="Capabilities and business interests defined by our corporate objects — delivered progressively as our businesses launch and scale."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {capabilities.map((capability) => {
            const Icon = icons[capability.icon];
            return (
              <div
                key={capability.title}
                className="group rounded-2xl border border-line bg-mist p-6 transition hover:-translate-y-1 hover:border-teal/40 hover:bg-white hover:shadow-card"
              >
                <span className="grid size-11 place-items-center rounded-xl bg-navy text-teal transition group-hover:bg-teal group-hover:text-navy">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-[15px] leading-snug font-bold text-navy">
                  {capability.title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-soft">
                  {capability.description}
                </p>
              </div>
            );
          })}
        </div>

        <p className="mx-auto mt-10 max-w-2xl text-center text-xs leading-relaxed text-soft/80">
          The capabilities above represent the corporate objects and business
          interests of EZSUGA PRIVATE LIMITED. Individual capabilities become
          operational through our business divisions as they launch.
        </p>
      </div>
    </section>
  );
}
