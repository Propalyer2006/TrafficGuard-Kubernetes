import HeroSection from "@/components/home/HeroSection.jsx";
import FeaturesSection from "@/components/home/FeaturesSection.jsx";
import HowItWorksSection from "@/components/home/HowItWorksSection.jsx";
import CTASection from "@/components/home/CTASection.jsx";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <main>
        <HeroSection />
        <FeaturesSection />
        <HowItWorksSection />
        <CTASection />
      </main>
    </div>
  );
};

export default Index;
