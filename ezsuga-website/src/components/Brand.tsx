import Link from "next/link";
import { siteConfig } from "@/data/site";

export function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <span
        aria-hidden="true"
        className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-teal to-teal-600 font-display text-xl font-extrabold text-navy shadow-[0_8px_20px_rgba(17,197,189,0.35)]"
      >
        E
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-lg font-extrabold tracking-[0.06em] text-white">
          {siteConfig.shortName}
          <span className="text-teal">▲</span>
        </span>
        {!compact && (
          <span className="mt-1 text-[9px] font-semibold tracking-[0.3em] text-white/60 uppercase">
            Private Limited
          </span>
        )}
      </span>
    </span>
  );
}

export default function BrandLink({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} aria-label={`${siteConfig.legalName} — Home`}>
      <BrandMark />
    </Link>
  );
}
