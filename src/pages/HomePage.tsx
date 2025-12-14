import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import ParticleBackground from '../components/features/ParticleBackground';
import ChatDemo from '../components/features/ChatDemo';
import HeroSection from '../components/sections/HeroSection';
import HowItWorksSection from '../components/sections/HowItWorksSection';
import InteractiveDemoSection from '../components/sections/InteractiveDemoSection';
import FeaturesGridSection from '../components/sections/FeaturesGridSection';
import WhoItsForSection from '../components/sections/WhoItsForSection';
import PricingSection from '../components/sections/PricingSection';
import SocialProofSection from '../components/sections/SocialProofSection';
import FAQSection from '../components/sections/FAQSection';
import FinalCTASection from '../components/sections/FinalCTASection';

export default function HomePage() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      <ParticleBackground />
      <Header />
      
      <main className="relative z-10 pt-20">
        <HeroSection />
        <HowItWorksSection />
        <InteractiveDemoSection />
        <FeaturesGridSection />
        <WhoItsForSection />
        <PricingSection />
        <SocialProofSection />
        <FAQSection />
        <FinalCTASection />
      </main>

      <Footer />
    </div>
  );
}
