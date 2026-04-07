import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { StatsTicker } from "@/components/StatsTicker";
import { ProblemaSection } from "@/components/ProblemaSection";
import { CicloSection } from "@/components/CicloSection";
import { ErrosSection } from "@/components/ErrosSection";
import { CorretoSection } from "@/components/CorretoSection";
import { ImpactoSection } from "@/components/ImpactoSection";
import { VideoSection } from "@/components/VideoSection";
import { CtaSection } from "@/components/CtaSection";
import { Footer } from "@/components/Footer";
import { useReveal } from "@/hooks/useReveal";

const Index = () => {
  const ref = useReveal();

  return (
    <div ref={ref} className="min-h-screen overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <StatsTicker />
      <ProblemaSection />
      <CicloSection />
      <ErrosSection />
      <CorretoSection />
      <ImpactoSection />
      <VideoSection />
      <CtaSection />
      <Footer />
    </div>
  );
};

export default Index;
