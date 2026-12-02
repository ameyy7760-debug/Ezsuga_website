import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import AboutSection from "@/components/AboutSection";
import VisionMission from "@/components/VisionMission";
import WhyEzsuga from "@/components/WhyEzsuga";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "EZSUGA PRIVATE LIMITED is building a comprehensive business ecosystem integrating Talent Acquisition, Education, Artificial Intelligence, Technology Services, Business Consulting, R&D and Global Partnerships.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Us"
        title="Building Businesses. Creating Opportunities. Driving Innovation."
        subtitle="A future-focused organisation empowering individuals, institutions and enterprises."
      />
      <AboutSection withCta={false} />
      <VisionMission />
      <WhyEzsuga />
    </>
  );
}
