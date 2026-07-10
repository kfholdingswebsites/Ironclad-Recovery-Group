import { useInView } from '../hooks/useInView';
import { Users, ShieldCheck, Scale, Heart, FileCheck, Award } from 'lucide-react';

const reasons = [
  {
    icon: Users,
    title: 'Multi-Disciplinary Leadership',
    description: 'Our board unites expertise in law enforcement, financial services, and legal practice — creating a recovery capability that few firms can match.',
  },
  {
    icon: ShieldCheck,
    title: 'Governance You Can Trust',
    description: 'A formally adopted Company Constitution, transparent financial controls, and structured board oversight ensure accountability at every level.',
  },
  {
    icon: Scale,
    title: 'Integrated Legal & Investigative Power',
    description: 'From High Court proceedings to advanced skip tracing, our in-house capabilities eliminate the delays and costs of outsourcing critical functions.',
  },
  {
    icon: Heart,
    title: 'Ethical by Design',
    description: 'Compliance is not an afterthought. Every recovery action is conducted within a strict ethical framework that protects our clients and respects debtor rights.',
  },
  {
    icon: FileCheck,
    title: 'Transparent, Data-Driven Reporting',
    description: 'Real-time dashboards, detailed portfolio analytics, and structured progress reports keep you fully informed and in control of every recovery mandate.',
  },
  {
    icon: Award,
    title: 'Uncompromising Professionalism',
    description: 'Built on integrity, discipline, and a relentless commitment to client outcomes, Ironclad operates to the standards that institutional clients demand.',
  },
];

export default function WhyChoose() {
  const { ref, isInView } = useInView(0.1);

  return (
    <section className="relative py-24 sm:py-32 bg-black overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />

      {/* Animated background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-accent/5 rounded-full blur-[150px] animate-glow-pulse" />
        {/* Concentric rotating rings */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-accent/5 rounded-full animate-rotate-slow opacity-50" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-accent/3 rounded-full animate-rotate-slow opacity-30" style={{ animationDirection: 'reverse', animationDuration: '35s' }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`text-center mb-20 transition-all duration-1000 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          <span className="inline-block text-xs font-semibold tracking-[0.3em] text-accent uppercase mb-4">
            The Ironclad Difference
          </span>
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-white mb-6">
            Why Leading Firms Choose Us
          </h2>
          <div className="flex items-center justify-center gap-2">
            <div className="w-8 h-px bg-accent/30" />
            <div className="w-2 h-2 rounded-full bg-accent/50" />
            <div className="w-16 h-px bg-accent" />
            <div className="w-2 h-2 rounded-full bg-accent/50" />
            <div className="w-8 h-px bg-accent/30" />
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, i) => (
            <ReasonCard key={reason.title} reason={reason} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ReasonCard({
  reason,
  index,
}: {
  reason: {
    icon: React.ComponentType<{ className?: string }>;
    title: string;
    description: string;
  };
  index: number;
}) {
  const { ref, isInView } = useInView(0.1);
  const Icon = reason.icon;

  return (
    <div
      ref={ref}
      className={`group transition-all duration-700 ${
        isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-14'
      }`}
      style={{ transitionDelay: `${index * 120}ms` }}
    >
      <div className="relative bg-iron-950/60 border border-white/5 rounded-2xl p-8 h-full hover:border-accent/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(107,163,190,0.08)] cursor-default overflow-hidden">
        {/* Number watermark */}
        <span className="absolute top-4 right-6 text-6xl font-serif font-bold text-white/[0.03] group-hover:text-accent/[0.08] transition-all duration-700 group-hover:scale-110">
          {String(index + 1).padStart(2, '0')}
        </span>

        {/* Top shimmer */}
        <div className="absolute top-0 left-0 right-0 h-px overflow-hidden">
          <div className="w-full h-full bg-gradient-to-r from-transparent via-accent/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
        </div>

        <div className="relative w-14 h-14 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center mb-6 overflow-hidden">
          <Icon className="w-6 h-6 text-accent relative z-10 group-hover:scale-110 transition-transform duration-500" />
          <div className="absolute inset-0 bg-accent/15 scale-0 group-hover:scale-100 transition-transform duration-700 rounded-xl" />
        </div>

        <h3 className="text-lg font-bold text-white mb-3 group-hover:text-accent-light transition-colors duration-300">
          {reason.title}
        </h3>
        <p className="text-iron-400 text-sm leading-relaxed">
          {reason.description}
        </p>

        {/* Bottom bar */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-accent/40 group-hover:w-2/3 transition-all duration-700 rounded-full" />
      </div>
    </div>
  );
}
