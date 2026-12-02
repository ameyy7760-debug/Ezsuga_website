import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ContactSection from "@/components/ContactSection";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with EZSUGA PRIVATE LIMITED — partnerships, business enquiries and talent opportunities.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's Work Together"
        subtitle="Partnerships, business enquiries, careers — we would love to hear from you."
      />
      <ContactSection />
    </>
  );
}
