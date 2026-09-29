import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { ConsultationModal } from './components/ConsultationModal';
import { ClientPortalModal } from './components/ClientPortalModal';
import { MessageCircle } from 'lucide-react';

// Multi-Page Views
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { AboutPage } from './pages/AboutPage';
import { CaseStudiesPage } from './pages/CaseStudiesPage';
import { IndustriesPage } from './pages/IndustriesPage';
import { ProcessPage } from './pages/ProcessPage';
import { ContactPage } from './pages/ContactPage';
import { ClientPortalPage } from './pages/ClientPortalPage';
import { NotFoundPage } from './pages/NotFoundPage';

function AppLayout() {
  const [isConsultationModalOpen, setIsConsultationModalOpen] = useState(false);
  const [isClientPortalOpen, setIsClientPortalOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#F7FAFC] text-[#0B1726] flex flex-col font-sans selection:bg-[#2EA8FF]/20 selection:text-[#071A2F]">
      <ScrollToTop />

      {/* Navigation Header */}
      <Navbar
        onOpenConsultation={() => setIsConsultationModalOpen(true)}
        onOpenClientPortal={() => setIsClientPortalOpen(true)}
      />

      {/* Main Multi-Page Routed Content */}
      <main className="flex-grow">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                onOpenConsultation={() => setIsConsultationModalOpen(true)}
                onOpenClientPortal={() => setIsClientPortalOpen(true)}
              />
            }
          />
          <Route
            path="/services"
            element={
              <ServicesPage
                onOpenConsultation={() => setIsConsultationModalOpen(true)}
              />
            }
          />
          <Route
            path="/about"
            element={
              <AboutPage
                onOpenConsultation={() => setIsConsultationModalOpen(true)}
              />
            }
          />
          <Route
            path="/case-studies"
            element={
              <CaseStudiesPage
                onOpenConsultation={() => setIsConsultationModalOpen(true)}
              />
            }
          />
          <Route
            path="/industries"
            element={
              <IndustriesPage
                onOpenConsultation={() => setIsConsultationModalOpen(true)}
              />
            }
          />
          <Route
            path="/process"
            element={
              <ProcessPage
                onOpenConsultation={() => setIsConsultationModalOpen(true)}
              />
            }
          />
          <Route
            path="/contact"
            element={
              <ContactPage
                onOpenConsultation={() => setIsConsultationModalOpen(true)}
                onOpenClientPortal={() => setIsClientPortalOpen(true)}
              />
            }
          />
          <Route
            path="/portal"
            element={
              <ClientPortalPage
                onOpenConsultation={() => setIsConsultationModalOpen(true)}
              />
            }
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      {/* Professional Footer */}
      <Footer />

      {/* Global Interactive Consultation Modal with Firestore Database Storage */}
      <ConsultationModal
        isOpen={isConsultationModalOpen}
        onClose={() => setIsConsultationModalOpen(false)}
        onSuccessSubmit={() => {}}
      />

      {/* Global Client Hub Modal */}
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
      <BrowserRouter>
        <AppLayout />
      </BrowserRouter>
    </AuthProvider>
  );
}
