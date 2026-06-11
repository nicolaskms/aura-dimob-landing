import BenefitsSection from '@/components/BenefitsSection';
import CommercialPhases from '@/components/CommercialPhases';
import FeaturedProject from '@/components/FeaturedProject';
import FinalCTA from '@/components/FinalCTA';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import InstitutionalSection from '@/components/InstitutionalSection';
import LocationSection from '@/components/LocationSection';
import Navbar from '@/components/Navbar';
import VipForm from '@/components/VipForm';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <InstitutionalSection />
        <BenefitsSection />
        <FeaturedProject />
        <LocationSection />
        <CommercialPhases />
        <FinalCTA />
        <VipForm />
      </main>
      <Footer />
    </>
  );
}
