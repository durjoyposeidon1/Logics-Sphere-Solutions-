import React, { useState } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { AnimatedWordReveal } from './AnimatedText';
import { FloatingGradientOrbs } from './animations';
import { ServiceId } from '../types';
import { 
  Search, 
  Share2, 
  Target, 
  MessagesSquare, 
  Code2, 
  ArrowRight, 
  Check, 
  X,
  Sparkles,
  ExternalLink
} from 'lucide-react';

interface ServicesSectionProps {
  onSelectService: (serviceId: ServiceId) => void;
}

interface ServiceCardDetail {
  id: ServiceId;
  title: string;
  tagline: string;
  icon: React.ElementType;
  description: string;
  badge: string;
  keyDeliverables: string[];
  idealFor: string;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const [selectedServiceModal, setSelectedServiceModal] = useState<ServiceCardDetail | null>(null);

  const services: ServiceCardDetail[] = [
    {
      id: 'google-ads',
      title: 'Google Ads',
      tagline: 'High-Intent Search Acquisition',
      icon: Search,
      badge: 'Intent Driven',
      description: 'Reach customers actively searching for your products and services through targeted search campaigns.',
      idealFor: 'Businesses wanting immediate leads from people actively searching for solutions.',
      keyDeliverables: [
        'High-intent search & keyword structuring',
        'Conversion-focused ad copy copywriting',
        'Negative keyword optimization to prevent wasted spend',
        'Conversion tracking and bidding strategy management',
        'Transparent weekly search performance reports',
      ],
    },
    {
      id: 'meta-ads',
      title: 'Meta Ads',
      tagline: 'Targeted Social Advertising',
      icon: Share2,
      badge: 'Audience Scale',
      description: 'Build awareness, generate leads and connect with potential customers across Facebook and Instagram.',
      idealFor: 'Brands looking to scale awareness and capture prospective clients on social channels.',
      keyDeliverables: [
        'Laser-focused custom and lookalike audience targeting',
        'Creative ad format design (carousel, video, image)',
        'Full-funnel campaign architecture (Top, Mid, Bottom)',
        'Retargeting campaigns to capture warm prospects',
        'Real-time budget reallocation to winning creatives',
      ],
    },
    {
      id: 'lead-generation',
      title: 'Lead Generation',
      tagline: 'Predictable Pipeline Engineering',
      icon: Target,
      badge: 'Pipeline Growth',
      description: 'Turn digital traffic into meaningful business opportunities through strategic campaigns and optimized lead funnels.',
      idealFor: 'B2B, real estate, healthcare, and professional services looking for qualified prospects.',
      keyDeliverables: [
        'Dedicated high-converting lead capture funnels',
        'Qualification questionnaires to filter serious prospects',
        'Automated lead notification (WhatsApp / Email / CRM)',
        'A/B testing of headlines, offers, and forms',
        'Continuous cost-per-lead (CPL) reduction audits',
      ],
    },
    {
      id: 'social-media',
      title: 'Social Media Marketing',
      tagline: 'Strategic Brand Presence',
      icon: MessagesSquare,
      badge: 'Brand Authority',
      description: 'Build a consistent brand presence with strategic content, creative communication and audience engagement.',
      idealFor: 'Companies seeking consistent visual branding and genuine audience trust.',
      keyDeliverables: [
        'Strategic content calendar tailored to your industry',
        'Brand-aligned visual assets and promotional posts',
        'Copywriting focused on value, trust, and storytelling',
        'Audience engagement and community interaction guidance',
        'Monthly reach and follower engagement breakdown',
      ],
    },
    {
      id: 'web-development',
      title: 'Web Development',
      tagline: 'High-Converting Digital Assets',
      icon: Code2,
      badge: 'Modern Stack',
      description: 'Custom, fast, and responsive websites engineered to build trust and turn visitors into paying clients.',
      idealFor: 'Businesses needing a fast, mobile-optimized site built to convert visitors into inquiries.',
      keyDeliverables: [
        'Custom responsive design optimized for mobile and desktop',
        'Sub-second load speeds and Core Web Vitals optimization',
        'Direct WhatsApp, call, and contact form integration',
        'SEO-ready architecture and metadata optimization',
        'Secure, reliable hosting and domain setup support',
      ],
    },
  ];

  const handleInquire = (serviceId: ServiceId) => {
    setSelectedServiceModal(null);
    onSelectService(serviceId);
  };

  // Framer Motion Animation Variants for Scroll-based Reveal
  const gridContainerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.15,
      },
    },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.55,
        ease: [0.21, 0.47, 0.32, 0.98] as const,
      },
    },
  };

  return (
    <section id="services" className="relative z-10 py-24 bg-[#071A2F]/70 backdrop-blur-md border-b border-white/10 text-white overflow-hidden">
      {/* Ambient Floating Gradient Orbs */}
      <FloatingGradientOrbs count={2} opacity={0.25} blurAmount={85} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header with Scroll Reveal */}
        <motion.div 
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as const }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#2EA8FF]/15 border border-[#2EA8FF]/30 text-xs font-bold uppercase tracking-wider text-[#2EA8FF] mb-4">
            <span>Our Core Services</span>
          </div>

          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4 justify-center"
            style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
          >
            <AnimatedWordReveal
              text="Solutions Built Around Your Business Goals"
              className="justify-center text-center"
              highlightWords={['Business', 'Goals']}
              highlightClass="text-transparent bg-clip-text bg-gradient-to-r from-[#2EA8FF] via-[#70C5FF] to-white"
            />
          </h2>

          <p className="text-base sm:text-lg text-slate-300">
            Tailored digital marketing and technology capabilities designed to generate measurable business results.
          </p>
        </motion.div>

        {/* 5 Service Cards Grid with Scroll-Based Staggered Reveal */}
        <motion.div 
          variants={gridContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service) => {
            const Icon = service.icon;
            const isFeatured = service.id === 'lead-generation';

            return (
              <motion.div
                key={service.id}
                variants={cardVariants}
                whileHover={{ y: -6, transition: { duration: 0.25, ease: 'easeOut' } }}
                className={`relative rounded-2xl p-8 flex flex-col justify-between transition-all duration-300 ${
                  isFeatured
                    ? 'bg-gradient-to-b from-[#0D2A4A]/80 to-[#071A2F]/80 backdrop-blur-md border-2 border-[#2EA8FF]/60 shadow-xl shadow-[#2EA8FF]/10 lg:-translate-y-2'
                    : 'bg-[#0D2A4A]/50 backdrop-blur-md border border-white/10 hover:border-[#2EA8FF]/50 shadow-xl shadow-black/20'
                }`}
              >
                <div>
                  {/* Card Header & Badge */}
                  <div className="flex items-center justify-between mb-6">
                    <div
                      className={`w-14 h-14 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-105 ${
                        isFeatured
                          ? 'bg-[#071A2F] text-[#2EA8FF] border border-[#2EA8FF]/40'
                          : 'bg-[#071A2F]/80 border border-white/10 text-[#2EA8FF]'
                      }`}
                    >
                      <Icon className="w-7 h-7" />
                    </div>

                    <span
                      className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                        isFeatured
                          ? 'bg-[#2EA8FF]/20 text-[#2EA8FF] border border-[#2EA8FF]/40'
                          : 'bg-white/10 text-slate-300 border border-white/10'
                      }`}
                    >
                      {service.badge}
                    </span>
                  </div>

                  {/* Title & Tagline */}
                  <h3
                    className="text-2xl font-bold text-white mb-2"
                    style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
                  >
                    {service.title}
                  </h3>

                  <div className="text-xs font-semibold text-[#2EA8FF] mb-4 uppercase tracking-wider">
                    {service.tagline}
                  </div>

                  {/* Description */}
                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                {/* Card Footer Actions */}
                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <button
                    onClick={() => setSelectedServiceModal(service)}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-200 hover:text-white group cursor-pointer transition-colors"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform text-[#2EA8FF]" />
                  </button>

                  <button
                    onClick={() => handleInquire(service.id)}
                    className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-white/10 hover:bg-[#2EA8FF] text-white hover:text-[#071A2F] transition-colors cursor-pointer"
                  >
                    Select
                  </button>
                </div>
              </motion.div>
            );
          })}

          {/* 6th Card: Custom Solution Box with Scroll Reveal & Hover */}
          <motion.div 
            variants={cardVariants}
            whileHover={{ y: -6, transition: { duration: 0.25, ease: 'easeOut' } }}
            className="rounded-2xl p-8 bg-gradient-to-br from-[#071A2F] to-[#0D2A4A] text-white flex flex-col justify-between border border-[#0D2A4A] shadow-xl"
          >
            <div>
              <div className="w-14 h-14 rounded-xl bg-[#2EA8FF]/15 border border-[#2EA8FF]/30 flex items-center justify-center text-[#2EA8FF] mb-6">
                <Sparkles className="w-7 h-7" />
              </div>

              <span className="text-xs font-mono text-[#2EA8FF] uppercase tracking-wider block mb-2">
                Custom Architecture
              </span>

              <h3
                className="text-2xl font-bold text-white mb-3"
                style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
              >
                Need a Combined Strategy?
              </h3>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
                Combine high-converting web landing pages, targeted Google search ads, and Meta retargeting into a unified growth engine.
              </p>
            </div>

            <button
              onClick={() => handleInquire('other')}
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-semibold text-[#071A2F] bg-white hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <span>Discuss Custom Package</span>
              <ArrowRight className="w-4 h-4 text-[#0070F3]" />
            </button>
          </motion.div>
        </motion.div>

      </div>

      {/* Service Details Modal with Framer Motion AnimatePresence */}
      <AnimatePresence>
        {selectedServiceModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ opacity: 0, scale: 0.93, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.93, y: 15 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] as const }}
              className="relative w-full max-w-xl bg-white rounded-2xl shadow-2xl border border-slate-200 p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedServiceModal(null)}
                className="absolute top-5 right-5 p-2 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
                aria-label="Close details"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Modal Content */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-[#071A2F] text-[#2EA8FF] flex items-center justify-center">
                  <selectedServiceModal.icon className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-bold text-[#0070F3] uppercase tracking-wider">
                    {selectedServiceModal.badge}
                  </span>
                  <h3 className="text-2xl font-bold text-[#071A2F]">
                    {selectedServiceModal.title}
                  </h3>
                </div>
              </div>

              <p className="text-slate-600 text-base mb-6">
                {selectedServiceModal.description}
              </p>

              {/* Ideal For */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 mb-6">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                  Ideal For
                </div>
                <div className="text-sm font-medium text-[#071A2F]">
                  {selectedServiceModal.idealFor}
                </div>
              </div>

              {/* Deliverables */}
              <div className="mb-8">
                <h4 className="text-sm font-bold text-[#071A2F] uppercase tracking-wider mb-3">
                  Key Deliverables & Scope
                </h4>
                <div className="space-y-2.5">
                  {selectedServiceModal.keyDeliverables.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <div className="w-5 h-5 rounded-full bg-[#2EA8FF]/15 text-[#0070F3] flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </div>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-slate-200">
                <button
                  onClick={() => handleInquire(selectedServiceModal.id)}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl font-semibold text-white bg-[#071A2F] hover:bg-[#0D2A4A] transition-colors cursor-pointer"
                >
                  <span>Request {selectedServiceModal.title}</span>
                  <ArrowRight className="w-4 h-4 text-[#2EA8FF]" />
                </button>

                <button
                  onClick={() => setSelectedServiceModal(null)}
                  className="py-3 px-5 rounded-xl font-semibold text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
