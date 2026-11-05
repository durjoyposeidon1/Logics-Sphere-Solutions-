import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { AnimatedWordReveal } from './AnimatedText';
import { FloatingGradientOrbs, ScrollRevealHeading } from './animations';
import { CinematicBackgroundSystem } from './CinematicBackgroundSystem';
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
  ExternalLink,
  Globe,
  TrendingUp,
  Cpu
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
      id: 'digital-marketing',
      title: 'Digital Marketing',
      tagline: 'Synchronized Acquisition Systems',
      icon: Globe,
      badge: 'Full Funnel',
      description: 'Unified marketing systems combining paid search, performance social ads, landing pages, and automated lead funnels into one revenue engine.',
      idealFor: 'Businesses wanting a cohesive client acquisition engine rather than disjointed marketing tactics.',
      keyDeliverables: [
        'Multi-channel inbound lead funnels (Search + Social)',
        'Full-funnel attribution tracking with GA4 & Meta CAPI',
        'High-converting landing pages & lead qualification flows',
        'Weekly transparent pipeline and return on ad spend reviews',
        'Direct founder strategy and performance calibration',
      ],
    },
    {
      id: 'seo',
      title: 'Search Engine Optimization',
      tagline: 'Technical Authority & Sustainable Rankings',
      icon: TrendingUp,
      badge: 'Organic ROI',
      description: 'Technical SEO audits, semantic Schema structured data, Core Web Vitals optimization, and high-intent on-page content architecture.',
      idealFor: 'Businesses seeking long-term organic traffic, top Google rankings, and high-intent search visibility.',
      keyDeliverables: [
        'Comprehensive 25+ signal technical site audit',
        'Schema.org JSON-LD structured data implementation',
        'Core Web Vitals and mobile UX speed enhancement',
        'High-intent keyword silo mapping and content optimization',
        'Google Business Profile & local citation synchronization',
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
    {
      id: 'software-development',
      title: 'Software Development & ERP/POS',
      tagline: 'Custom Business Management & Automation',
      icon: Cpu,
      badge: 'Custom Architecture',
      description: 'End-to-end custom software solutions including POS, Inventory, Accounting, ERP, CRM, and institutional management systems tailored to your workflows.',
      idealFor: 'Enterprises, retail shops, wholesale distribution, schools, and clinics needing custom software systems.',
      keyDeliverables: [
        'Business Management Software & KPI Dashboards',
        'Inventory & Stock Management with Barcode/QR',
        'POS & Billing Software (Fast Checkout & Thermal Print)',
        'Accounting Management System & Automated Ledgers',
        'Custom CRM & ERP Enterprise Solutions',
        'HR & Employee Management with Biometrics & Payroll',
        'School & Hospital Management Specialized Platforms',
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
    <section id="services" className="relative z-10 py-24 bg-transparent border-b border-white/10 text-white overflow-hidden">
      {/* Cinematic Ambient Background System */}
      <CinematicBackgroundSystem variant="section-a" showParticles={true} showTrails={true} />

      {/* Ambient Floating Gradient Orbs */}
      <FloatingGradientOrbs count={2} opacity={0.15} blurAmount={95} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Intersection-Observer Scroll Reveal Section Header */}
        <ScrollRevealHeading
          badge="High-Intent Capabilities"
          badgeIcon={Sparkles}
          title="Solutions Built Around Predictable Revenue"
          highlightWords={['Predictable', 'Revenue']}
          description="Tailored digital marketing and web engineering capabilities designed to filter real buyers and scale profitable return on ad spend."
          threshold={0.2}
          showAccentLine={true}
        />

        {/* 6 Service Cards Grid (Transparent over Background Video) */}
        <motion.div 
          variants={gridContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          {services.map((service) => {
            const Icon = service.icon;
            const isFeatured = service.id === 'lead-generation';

            return (
              <motion.div
                key={service.id}
                variants={cardVariants}
                whileHover={{ y: -6, transition: { duration: 0.28, ease: 'easeOut' } }}
                className={`group relative rounded-3xl p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 h-full ${
                  isFeatured
                    ? 'bg-transparent border border-[#38A8FF]/60 hover:bg-white/[0.04] ring-1 ring-[#38A8FF]/30'
                    : 'bg-transparent border border-white/15 hover:border-[#38A8FF]/60 hover:bg-white/[0.03]'
                }`}
              >
                {/* Luminous top border accent */}
                <div className="absolute top-0 inset-x-8 h-px bg-gradient-to-r from-transparent via-[#38A8FF]/40 to-transparent group-hover:via-[#48D8FF]/70 transition-all" />

                <div>
                  {/* Card Header & 3D Styled Icon Container */}
                  <div className="flex items-center justify-between mb-6">
                    <div
                      className={`relative w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-105 ${
                        isFeatured
                          ? 'bg-white/10 text-[#48D8FF] border border-[#38A8FF]/60 shadow-[0_0_20px_rgba(56,168,255,0.3)]'
                          : 'bg-white/5 border border-white/20 text-[#38A8FF] group-hover:border-[#48D8FF]/50 group-hover:shadow-[0_0_20px_rgba(72,216,255,0.3)]'
                      }`}
                    >
                      {/* Ambient internal lighting rim */}
                      <div className="absolute inset-0 rounded-2xl bg-radial from-[#38A8FF]/20 to-transparent opacity-60 pointer-events-none" />
                      <Icon className="w-7 h-7 relative z-10 drop-shadow-[0_0_6px_rgba(56,168,255,0.5)]" />
                    </div>

                    {/* Quiet, Anti-Pill Categorical Kicker */}
                    <span className="text-xs font-mono font-semibold tracking-wider uppercase text-[#48D8FF]">
                      {service.badge}
                    </span>
                  </div>

                  {/* Title & Tagline */}
                  <h3
                    className="text-2xl font-bold text-white mb-1.5 group-hover:text-[#F5F8FF] transition-colors"
                    style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
                  >
                    {service.title}
                  </h3>

                  <div className="text-xs font-mono font-medium text-[#8DA0BC] mb-4">
                    {service.tagline}
                  </div>

                  {/* Description */}
                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6 font-normal">
                    {service.description}
                  </p>
                </div>

                {/* Card Footer Actions with Directional Arrow */}
                <div className="pt-4 border-t border-[#38A8FF]/15 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <button
                      onClick={() => setSelectedServiceModal(service)}
                      className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-slate-200 hover:text-white group/btn cursor-pointer transition-colors"
                    >
                      <span>Scope</span>
                      <ArrowRight className="w-3.5 h-3.5 transform group-hover/btn:translate-x-1 transition-transform text-[#38A8FF]" />
                    </button>
                    <Link
                      to={`/services/${service.id}`}
                      className="inline-flex items-center gap-1 text-xs text-[#38A8FF] hover:text-[#48D8FF] font-medium transition-colors"
                      title={`View full specifications for ${service.title}`}
                    >
                      <span>Guide</span>
                      <ExternalLink className="w-3 h-3" />
                    </Link>
                  </div>

                  <button
                    onClick={() => handleInquire(service.id)}
                    className={`text-xs font-semibold px-3.5 py-1.5 rounded-xl transition-all cursor-pointer ${
                      isFeatured
                        ? 'bg-[#38A8FF] hover:bg-[#2595e6] text-[#061426] font-bold shadow-md shadow-[#38A8FF]/20'
                        : 'bg-white/10 hover:bg-[#38A8FF] text-white hover:text-[#061426] border border-white/10 hover:border-[#38A8FF]'
                    }`}
                  >
                    Inquire
                  </button>
                </div>
              </motion.div>
            );
          })}

          {/* 6th Card: Custom Solution Box (Transparent over Background Video) */}
          <motion.div 
            variants={cardVariants}
            whileHover={{ y: -6, transition: { duration: 0.28, ease: 'easeOut' } }}
            className="group relative rounded-3xl p-7 sm:p-8 bg-transparent text-white flex flex-col justify-between border border-white/15 hover:border-[#38A8FF]/70 hover:bg-white/[0.04] transition-all duration-300 h-full"
          >
            {/* Luminous top border accent */}
            <div className="absolute top-0 inset-x-8 h-px bg-gradient-to-r from-transparent via-[#48D8FF]/40 to-transparent group-hover:via-[#38A8FF]/80 transition-all" />

            <div>
              <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/20 flex items-center justify-center text-[#48D8FF] mb-6 shadow-[0_0_20px_rgba(72,216,255,0.25)] group-hover:scale-105 transition-transform">
                <Sparkles className="w-7 h-7 drop-shadow-[0_0_6px_rgba(72,216,255,0.6)]" />
              </div>

              <span className="text-xs font-mono text-[#38A8FF] uppercase tracking-wider block mb-1.5 font-semibold">
                Multi-Channel Architecture
              </span>

              <h3
                className="text-2xl font-bold text-white mb-2 drop-shadow-sm"
                style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
              >
                Full-Funnel Growth System
              </h3>

              <p className="text-slate-200 text-sm sm:text-base leading-relaxed mb-6 drop-shadow-sm">
                Combine high-converting web landing pages, targeted Google search ads, and Meta retargeting into a cohesive client acquisition engine.
              </p>
            </div>

            <button
              onClick={() => handleInquire('other')}
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-xs sm:text-sm text-[#061426] bg-[#38A8FF] hover:bg-[#48D8FF] shadow-lg shadow-[#38A8FF]/25 transition-all cursor-pointer"
            >
              <span>Build Custom Growth Stack</span>
              <ArrowRight className="w-4 h-4 text-[#061426]" />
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
                <Link
                  to={`/services/${selectedServiceModal.id}`}
                  onClick={() => setSelectedServiceModal(null)}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 transition-colors text-xs sm:text-sm"
                >
                  <span>Detailed Specifications</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#0070F3]" />
                </Link>

                <button
                  onClick={() => handleInquire(selectedServiceModal.id)}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-semibold text-white bg-[#071A2F] hover:bg-[#0D2A4A] transition-colors cursor-pointer text-xs sm:text-sm"
                >
                  <span>Request {selectedServiceModal.title.split(' ')[0]}</span>
                  <ArrowRight className="w-4 h-4 text-[#2EA8FF]" />
                </button>

                <button
                  onClick={() => setSelectedServiceModal(null)}
                  className="py-3 px-4 rounded-xl font-semibold text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer text-xs sm:text-sm"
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
