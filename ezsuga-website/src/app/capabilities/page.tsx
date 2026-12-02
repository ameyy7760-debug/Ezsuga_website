import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Capabilities from "@/components/Capabilities";
import CareersSection from "@/components/CareersSection";

export const metadata: Metadata = {
  title: "Our Capabilities",
  description:
    "Corporate capabilities of EZSUGA PRIVATE LIMITED — technology, AI, SaaS, digital marketing, talent, education, consulting, transformation, sustainability and partnerships.",
};

export default function CapabilitiesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Capabilities"
        title="Our Corporate Capabilities"
        subtitle="The corporate objects and business interests that define what EZSUGA can build, operate and deliver."
      />
      <Capabilities />
      <CareersSection />
    </>
  );
}
