import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms & Conditions of EZSUGA PRIVATE LIMITED.",
};

export default function TermsPage() {
  return (
    <>
      <PageHeader eyebrow="Legal" title="Terms &amp; Conditions" />
      <section className="bg-white py-20" aria-label="Terms and conditions">
        <div className="mx-auto w-full max-w-3xl px-5 sm:px-8">
          <p className="text-base leading-relaxed text-soft">
            The complete Terms &amp; Conditions of {siteConfig.legalName} will
            be published on this page prior to the public launch of the
            website. For any questions in the meantime, please contact us at{" "}
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="font-semibold text-teal-600 underline"
            >
              {siteConfig.contact.email}
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
