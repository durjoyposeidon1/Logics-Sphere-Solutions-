import React, { useState } from 'react';
import { AuthProvider } from './contexts/AuthContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TrustSection } from './components/TrustSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyUsSection } from './components/WhyUsSection';
import { ProcessSection } from './components/ProcessSection';
import { IndustriesSection } from './components/IndustriesSection';
import { WhatWeAchieveSection } from './components/WhatWeAchieveSection';
import { PerformanceSection } from './components/PerformanceSection';
import { AboutSection } from './components/AboutSection';
import { FreeConsultationSection } from './components/FreeConsultationSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ConsultationModal } from './components/ConsultationModal';
import { ClientPortalModal } from './components/ClientPortalModal';
import { ServiceId } from './types';
import { MessageCircle } from 'lucide-react';

function AppContent() {
  const [isConsultationModalOpen, setIsConsultationModalOpen] = useState(false);
  const [isClientPortalOpen, setIsClientPortalOpen] = useState(false);
  const [selectedServicePreset, setSelectedServicePreset] = useState<ServiceId>('lead-generation');
  const [objectivePreset, setObjectivePreset] = useState<string>('');

  const scrollToContact = () => {
    const contactElem = document.getElementById('contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToServices = () => {
    const servicesElem = document.getElementById('services');
    if (servicesElem) {
      servicesElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectService = (serviceId: ServiceId) => {
    setSelectedServicePreset(serviceId);
    scrollToContact();
  };

  const handleSelectObjective = (objectiveTitle: string, defaultService: ServiceId) => {
    setObjectivePreset(objectiveTitle);
    setSelectedServicePreset(defaultService);
    scrollToContact();
  };

  const handleConsultIndustry = (industryName: string) => {
    setObjectivePreset(`Digital growth strategy for ${industryName}`);
    scrollToContact();
  };

  return (
    <div className="min-h-screen bg-[#F7FAFC] text-[#0B1726] flex flex-col font-sans selection:bg-[#2EA8FF]/20 selection:text-[#071A2F]">
      
      {/* Navigation Header with Firebase Auth & Client Hub */}
      <Navbar
        onOpenConsultation={() => setIsConsultationModalOpen(true)}
        onOpenClientPortal={() => setIsClientPortalOpen(true)}
      />

      <main className="flex-grow">
        {/* 1. Hero Section — Strong First Impression */}
        <HeroSection
          onOpenConsultation={() => setIsConsultationModalOpen(true)}
          onExploreServices={scrollToServices}
        />

        {/* 2. Trusted Growth Partner Section */}
        <TrustSection />

        {/* 3. Our Core Services */}
        <ServicesSection onSelectService={handleSelectService} />

        {/* 4. Why LogicSphere Solutions */}
        <WhyUsSection />

        {/* 5. Our Process — Interactive Timeline */}
        <ProcessSection />

        {/* 6. Industries We Serve */}
        <IndustriesSection onConsultIndustry={handleConsultIndustry} />

        {/* 7. Featured Solutions / What We Can Help You Achieve */}
        <WhatWeAchieveSection onSelectObjective={handleSelectObjective} />

        {/* 8. Results / Performance Section — Focused on Meaningful Growth */}
        <PerformanceSection />

        {/* 9. About LogicSphere Solutions */}
        <AboutSection onLearnMoreClick={() => setIsConsultationModalOpen(true)} />

        {/* 10. Free Consultation Section */}
        <FreeConsultationSection
          onBookConsultation={() => setIsConsultationModalOpen(true)}
          onMessageUs={() => {
            window.open(
              'https://wa.me/8801618921651?text=Hi%20LogicSphere%20Solutions,%20I%20would%20like%20to%20discuss%20a%20digital%20growth%20strategy.',
              '_blank'
            );
          }}
        />

        {/* 11. Contact Section with Real-Time Cloud Persistence */}
        <ContactSection
          selectedServicePreset={selectedServicePreset}
          objectivePreset={objectivePreset}
          onOpenClientPortal={() => setIsClientPortalOpen(true)}
        />
      </main>

      {/* 12. Professional Footer */}
      <Footer onSelectService={handleSelectService} />

      {/* Interactive Consultation Modal with Firestore Database Storage */}
      <ConsultationModal
        isOpen={isConsultationModalOpen}
        onClose={() => setIsConsultationModalOpen(false)}
        onSuccessSubmit={() => {}}
      />

      {/* LogicSphere Client Portal / Hub (Google Sign-In & Inquiries Tracking) */}
      <ClientPortalModal
        isOpen={isClientPortalOpen}
        onClose={() => setIsClientPortalOpen(false)}
        onBookConsultation={() => {
          setIsClientPortalOpen(false);
          setIsConsultationModalOpen(true);
        }}
      />

      {/* Floating WhatsApp Action Button */}
      <a
        id="floating-whatsapp-btn"
        href="https://wa.me/8801618921651?text=Hi%20LogicSphere%20Solutions,%20I%20have%20an%20inquiry%20regarding%20digital%20marketing%20services."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2.5 bg-[#25D366] hover:bg-[#20ba59] text-white font-bold px-4 py-3 rounded-full shadow-xl shadow-emerald-600/30 hover:shadow-emerald-600/50 transition-all duration-300 transform hover:scale-105 group"
        aria-label="Chat on WhatsApp with LogicSphere Solutions"
      >
        <MessageCircle className="w-5 h-5 fill-white text-[#25D366]" />
        <span className="hidden sm:inline text-sm font-semibold">WhatsApp Us</span>
      </a>

    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
