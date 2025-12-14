import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import ParticleBackground from '../components/features/ParticleBackground';
import PricingSection from '../components/sections/PricingSection';
import FAQSection from '../components/sections/FAQSection';

export default function PricingPage() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      <ParticleBackground />
      <Header />
      
      <main className="relative z-10 pt-32">
        <PricingSection />
        <FAQSection />
      </main>

      <Footer />
    </div>
  );
}
