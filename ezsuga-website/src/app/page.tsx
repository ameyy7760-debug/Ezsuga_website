import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
import CompanyCards from "@/components/CompanyCards";
import Capabilities from "@/components/Capabilities";
import VisionMission from "@/components/VisionMission";
import WhyEzsuga from "@/components/WhyEzsuga";
import CareersSection from "@/components/CareersSection";
import ContactSection from "@/components/ContactSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutSection />
      <CompanyCards />
      <Capabilities />
      <VisionMission />
      <WhyEzsuga />
      <CareersSection />
      <ContactSection />
    </>
  );
}
