import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Leadership from "@/components/Leadership";
import VisionMission from "@/components/VisionMission";

export const metadata: Metadata = {
  title: "Leadership",
  description:
    "Meet the EZSUGA leadership team — Ezhil Kumar (Founder & CEO), Amrutha S (Co-founder), Sagar S (COO) and Amey Raj (CTO).",
};

export default function LeadershipPage() {
  return (
    <>
      <PageHeader
        eyebrow="Leadership"
        title="Our Leadership"
        subtitle="The people driving our vision, innovation and growth."
      />
      <Leadership />
      <VisionMission />
    </>
  );
}
