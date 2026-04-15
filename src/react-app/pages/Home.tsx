import Header from '@/react-app/components/Header';
import HeroSection from '@/react-app/components/HeroSection';
import ServicesSection from '@/react-app/components/ServicesSection';
import WhyChooseSection from '@/react-app/components/WhyChooseSection';
import ContactSection from '@/react-app/components/ContactSection';

export default function HomePage() {
  return (
    <main className="relative">
      <Header />
      <HeroSection />
      <ServicesSection />
      <WhyChooseSection />
      <ContactSection />
    </main>
  );
}
