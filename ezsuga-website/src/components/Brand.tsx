import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/data/site";

/** Emblem from the official EZSUGA main logo, on a white chip so the
 *  full-colour mark reads cleanly against the navy header/footer. */
export function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <span className="grid size-11 shrink-0 place-items-center overflow-hidden rounded-xl bg-white p-1 shadow-[0_8px_20px_rgba(8,36,61,0.4)]">
        <Image
          src="/images/logos/ezsuga-emblem.png"
          alt=""
          aria-hidden="true"
          width={40}
          height={40}
          priority
        />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-lg font-extrabold tracking-[0.06em] text-white">
          {siteConfig.shortName}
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

/** Horizontal wordmark from the official EZSUGA sub logo. */
export function BrandWordmark({ className = "h-9" }: { className?: string }) {
  return (
    <span className="inline-flex items-center rounded-xl bg-white px-4 py-2.5 shadow-[0_8px_20px_rgba(8,36,61,0.4)]">
      <Image
        src="/images/logos/ezsuga-wordmark.png"
        alt={siteConfig.legalName}
        width={714}
        height={143}
        className={`${className} w-auto`}
      />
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
