import Header from '@/react-app/components/Header';
import HeroSection from '@/react-app/components/HeroSection';
import ServicesSection from '@/react-app/components/ServicesSection';
import WhyChooseSection from '@/react-app/components/WhyChooseSection';
import ContactSection from '@/react-app/components/ContactSection';
import WhatsAppChatButton from '@/react-app/components/WhatsAppChatButton';

export default function HomePage() {
  return (
    <main className="relative">
      <Header />
      <HeroSection />
      <ServicesSection />
      <WhyChooseSection />
      <ContactSection />
      <WhatsAppChatButton />
    </main>
  );
}
