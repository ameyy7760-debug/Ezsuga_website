import Image from "next/image";
import SectionHeading from "@/components/SectionHeading";
import { leadership } from "@/data/leadership";

export default function Leadership() {
  return (
    <section
      id="leadership"
      className="bg-mist py-20 sm:py-24"
      aria-label="Our leadership"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Leadership Team"
          title="Our Leadership"
          subtitle="The people driving our vision, innovation and growth."
        />

        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {leadership.map((leader) => (
            <article
              key={leader.id}
              className="group overflow-hidden rounded-3xl border border-line bg-white shadow-card transition duration-300 hover:-translate-y-1.5 hover:shadow-card-hover"
              aria-label={`${leader.name}, ${leader.designation}`}
            >
              <div className="relative m-2.5 aspect-[4/4.4] overflow-hidden rounded-2xl bg-line">
                <Image
                  src={leader.photo}
                  alt={`${leader.name}, ${leader.designation}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  style={{ objectPosition: leader.imagePosition ?? "center 30%" }}
                />
              </div>
              <div className="px-6 pt-4 pb-7 text-center">
                <span
                  aria-hidden="true"
                  className="mx-auto mb-3.5 block h-0.5 w-7 rounded-full bg-teal"
                />
                <h3 className="font-display text-lg font-extrabold text-navy">
                  {leader.name}
                </h3>
                <p className="mt-1.5 min-h-10 text-sm font-medium text-soft">
                  {leader.designation}
                </p>
                {leader.bio && (
                  <p className="mt-3 border-t border-line pt-3 text-sm leading-relaxed text-soft">
                    {leader.bio}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
