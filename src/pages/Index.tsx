import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import ExperienceSection from "@/components/ExperienceSection";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import ProjectsSection from "@/components/ProjectsSection";
import FAQSection from "@/components/FAQSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import FloatingBubbles from "@/components/FloatingBubbles";

const Index = () => (
  <div className="min-h-screen relative">
    <FloatingBubbles />
    <Navbar />
    <HeroSection />
    <AboutSection />
    <ExperienceTimeline />
    <SkillsSection />
    <ExperienceSection />
    <ProjectsSection />
    <FAQSection />
    <ContactSection />
    <Footer />
  </div>
);

export default Index;
