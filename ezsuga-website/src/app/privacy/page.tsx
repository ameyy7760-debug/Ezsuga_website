import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy of EZSUGA PRIVATE LIMITED.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHeader eyebrow="Legal" title="Privacy Policy" />
      <section className="bg-white py-20" aria-label="Privacy policy">
        <div className="mx-auto w-full max-w-3xl px-5 sm:px-8">
          <p className="text-base leading-relaxed text-soft">
            The complete Privacy Policy of {siteConfig.legalName} will be
            published on this page prior to the public launch of the website.
            For any privacy-related questions in the meantime, please contact
            us at{" "}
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
