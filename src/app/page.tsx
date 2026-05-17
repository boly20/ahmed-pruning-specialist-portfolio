import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import SpecializationsSection from "@/components/SpecializationsSection";
import BeforeAfterGallery from "@/components/BeforeAfterGallery";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import ToolsSection from "@/components/ToolsSection";
import EnvironmentSection from "@/components/EnvironmentSection";
import SafetySection from "@/components/SafetySection";
import ContactSection from "@/components/ContactSection";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between w-full">
      <HeroSection />
      <AboutSection />
      <SpecializationsSection />
      <BeforeAfterGallery />
      <ExperienceTimeline />

      <ToolsSection />
      <EnvironmentSection />
      <SafetySection />
      <ContactSection />
    </main>
  );
}
