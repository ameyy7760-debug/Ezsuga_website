interface PageHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
}

export default function PageHeader({ eyebrow, title, subtitle }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-navy" aria-label={title}>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(115deg,#08243d_0%,#0b2e4e_60%,#123b5d_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute -top-24 right-0 size-80 rounded-full bg-teal/10 blur-3xl"
      />
      <div className="relative mx-auto w-full max-w-7xl px-5 py-16 text-center sm:px-8 sm:py-20">
        <p className="mb-4 text-xs font-bold tracking-[0.25em] text-teal uppercase">
          {eyebrow}
        </p>
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          {title}
        </h1>
        {subtitle ? (
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">
            {subtitle}
          </p>
        ) : null}
      </div>
    </section>
  );
}
