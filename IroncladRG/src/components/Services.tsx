import { useInView } from '../hooks/useInView';
import { FileText, Search, Scale, BarChart3, ChevronRight } from 'lucide-react';
import { useState } from 'react';

const services = [
  {
    icon: FileText,
    title: 'Debt Recovery',
    subtitle: 'Pre-Legal & Post-Legal Collections',
    items: [
      'Proactive intervention on early-stage arrears to minimise default risk',
      'Structured payment negotiations tailored to debtor circumstances',
      'Professional debtor engagement through multi-channel communication',
      'Targeted recovery of high-value and complex accounts',
      'Ongoing portfolio monitoring with real-time performance tracking',
    ],
    note: 'Minimum portfolio value for short-term loan recoveries: R100,000',
    color: 'from-blue-500/20 to-cyan-500/10',
  },
  {
    icon: Search,
    title: 'Tracing & Investigations',
    subtitle: 'Intelligence-Led Location Services',
    items: [
      'Advanced skip tracing using multiple data sources and field intelligence',
      'Residential and postal address verification',
      'Employment status and income verification',
      'Discreet field visits and on-site debtor assessments',
      'Investigative support for fraud detection and asset identification',
    ],
    color: 'from-teal-500/20 to-emerald-500/10',
  },
  {
    icon: Scale,
    title: 'Legal Recovery & Enforcement',
    subtitle: 'Court Proceedings & Judicial Orders',
    items: [
      'Formal letters of demand drafted in accordance with statutory requirements',
      'Issuing of summons, default judgments, and defended actions',
      'Enforcement of court orders including writs of execution',
      'Garnishee orders and Emoluments Attachment Orders (EAOs)',
      'Continuous legal monitoring and regulatory compliance oversight',
    ],
    note: 'All legal proceedings are directed and overseen by the Legal & Compliance Director, an admitted Advocate of the High Court.',
    color: 'from-indigo-500/20 to-violet-500/10',
  },
  {
    icon: BarChart3,
    title: 'Portfolio & Bulk Collections',
    subtitle: 'Strategic Recoveries Management',
    items: [
      'Portfolio segmentation and risk-based recovery strategies',
      'End-to-end recoveries management across multiple asset classes',
      'Detailed reporting, analytics, and performance dashboards',
      'Bespoke collection solutions designed for lenders, credit providers, and SMEs',
    ],
    color: 'from-sky-500/20 to-blue-500/10',
  },
];

export default function Services() {
  const { ref, isInView } = useInView(0.1);

  return (
    <section id="services" className="relative py-24 sm:py-32 bg-iron-950 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />

      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden">
        <img src="/images/services-bg.jpg" alt="" className="w-full h-full object-cover opacity-[0.03]" />
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-1/3 left-1/4 w-64 h-64 bg-accent/5 rounded-full blur-[100px] animate-float-slow" />
          <div className="absolute bottom-1/3 right-1/4 w-72 h-72 bg-accent/5 rounded-full blur-[100px] animate-float-reverse" />
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          ref={ref}
          className={`text-center mb-20 transition-all duration-1000 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          <span className="inline-block text-xs font-semibold tracking-[0.3em] text-accent uppercase mb-4">
            What We Do
          </span>
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-white mb-6">
            Our Services
          </h2>
          <div className="flex items-center justify-center gap-2 mb-8">
            <div className="w-8 h-px bg-accent/30" />
            <div className="w-2 h-2 rounded-full bg-accent/50" />
            <div className="w-16 h-px bg-accent" />
            <div className="w-2 h-2 rounded-full bg-accent/50" />
            <div className="w-8 h-px bg-accent/30" />
          </div>
          <p className="max-w-2xl mx-auto text-iron-300 text-lg">
            A full spectrum of recovery capabilities — from early-stage intervention and intelligence-led tracing to formal legal enforcement — delivered with precision at every stage.
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({
  service,
  index,
}: {
  service: {
    icon: React.ComponentType<{ className?: string }>;
    title: string;
    subtitle: string;
    items: string[];
    note?: string;
    color: string;
  };
  index: number;
}) {
  const { ref, isInView } = useInView(0.1);
  const Icon = service.icon;
  const [hoveredItem, setHoveredItem] = useState<number | null>(null);

  return (
    <div
      ref={ref}
      className={`group relative transition-all duration-700 ${
        isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      {/* Gradient glow */}
      <div className={`absolute -inset-1 rounded-2xl bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-100 transition-all duration-700 blur-sm`} />

      <div className="relative bg-black/50 backdrop-blur-sm border border-white/5 rounded-2xl p-8 sm:p-10 h-full hover:border-accent/30 transition-all duration-500 group-hover:shadow-[0_0_50px_rgba(107,163,190,0.08)]">
        {/* Header */}
        <div className="flex items-start gap-4 mb-6">
          <div className="relative w-14 h-14 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center flex-shrink-0 overflow-hidden">
            <Icon className="w-6 h-6 text-accent relative z-10 group-hover:scale-110 transition-transform duration-500" />
            <div className="absolute inset-0 bg-accent/15 scale-0 group-hover:scale-100 transition-transform duration-700 rounded-xl" />
          </div>
          <div>
            <h3 className="text-xl font-serif font-bold text-white group-hover:text-accent-light transition-colors duration-300">
              {service.title}
            </h3>
            <p className="text-iron-400 text-sm mt-1">{service.subtitle}</p>
          </div>
        </div>

        {/* Animated divider */}
        <div className="relative w-full h-px bg-white/5 mb-6">
          <div className="absolute left-0 top-0 h-full w-0 bg-accent/40 group-hover:w-full transition-all duration-1000" />
        </div>

        {/* Items with stagger */}
        <ul className="space-y-3 mb-6">
          {service.items.map((item, i) => (
            <li
              key={item}
              className="flex items-start gap-3 text-iron-300 text-sm cursor-default transition-all duration-300 hover:translate-x-2"
              onMouseEnter={() => setHoveredItem(i)}
              onMouseLeave={() => setHoveredItem(null)}
            >
              <ChevronRight className={`w-4 h-4 mt-0.5 flex-shrink-0 transition-all duration-300 ${hoveredItem === i ? 'text-accent translate-x-1' : 'text-accent/40'}`} />
              <span className={`transition-colors duration-300 ${hoveredItem === i ? 'text-white' : ''}`}>{item}</span>
            </li>
          ))}
        </ul>

        {/* Note */}
        {service.note && (
          <div className="bg-accent/5 border border-accent/10 rounded-lg px-4 py-3 group-hover:border-accent/20 transition-all duration-500">
            <p className="text-xs text-accent/80 italic">{service.note}</p>
          </div>
        )}

        {/* Corner accent */}
        <div className="absolute top-0 right-0 w-20 h-20 overflow-hidden rounded-tr-2xl">
          <div className="absolute top-0 right-0 w-px h-0 bg-accent/30 group-hover:h-16 transition-all duration-700" />
          <div className="absolute top-0 right-0 h-px w-0 bg-accent/30 group-hover:w-16 transition-all duration-700 delay-200" />
        </div>
      </div>
    </div>
  );
}
