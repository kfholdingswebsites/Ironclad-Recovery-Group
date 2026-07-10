import { useInView } from '../hooks/useInView';
import { Landmark, CreditCard, Building2, Scale, ShoppingBag, Home } from 'lucide-react';

const industries = [
  { icon: Landmark, label: 'Microfinance' },
  { icon: CreditCard, label: 'Credit Providers' },
  { icon: Building2, label: 'SMEs' },
  { icon: Scale, label: 'Legal Firms' },
  { icon: ShoppingBag, label: 'Retail & Services' },
  { icon: Home, label: 'Asset & Property Management' },
];

export default function Industries() {
  const { ref, isInView } = useInView(0.1);

  return (
    <section id="industries" className="relative py-24 sm:py-32 bg-iron-950 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />

      {/* Background animation */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-accent/5 rounded-full blur-[120px] animate-glow-pulse" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`text-center mb-16 transition-all duration-1000 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          <span className="inline-block text-xs font-semibold tracking-[0.3em] text-accent uppercase mb-4">
            Sector Expertise
          </span>
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-white mb-6">
            Industries We Serve
          </h2>
          <div className="flex items-center justify-center gap-2">
            <div className="w-8 h-px bg-accent/30" />
            <div className="w-2 h-2 rounded-full bg-accent/50" />
            <div className="w-16 h-px bg-accent" />
            <div className="w-2 h-2 rounded-full bg-accent/50" />
            <div className="w-8 h-px bg-accent/30" />
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {industries.map((ind, i) => {
            const Icon = ind.icon;
            return <IndustryCard key={ind.label} Icon={Icon} label={ind.label} index={i} />;
          })}
        </div>
      </div>
    </section>
  );
}

function IndustryCard({
  Icon,
  label,
  index,
}: {
  Icon: React.ComponentType<{ className?: string }>;
  label: string;
  index: number;
}) {
  const { ref, isInView } = useInView(0.05);

  return (
    <div
      ref={ref}
      className={`group transition-all duration-700 ${
        isInView ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-10 scale-90'
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="relative bg-black/40 border border-white/5 rounded-2xl p-6 sm:p-8 text-center hover:border-accent/30 hover:bg-accent/5 transition-all duration-500 h-full cursor-default hover:-translate-y-3 hover:shadow-[0_20px_50px_rgba(107,163,190,0.1)]">
        {/* Hover ring */}
        <div className="relative w-18 h-18 mx-auto mb-5">
          <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mx-auto group-hover:bg-accent/15 transition-all duration-500 group-hover:rounded-xl">
            <Icon className="w-7 h-7 text-iron-400 group-hover:text-accent transition-all duration-300 group-hover:scale-110" />
          </div>
          {/* Pulse ring on hover */}
          <div className="absolute inset-0 w-16 h-16 mx-auto rounded-2xl border border-accent/0 group-hover:border-accent/20 group-hover:scale-125 transition-all duration-700 opacity-0 group-hover:opacity-100" />
        </div>
        <p className="text-sm font-medium text-iron-300 group-hover:text-white transition-colors duration-300 leading-snug">
          {label}
        </p>

        {/* Bottom accent bar */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-accent/50 rounded-full group-hover:w-1/2 transition-all duration-500" />
      </div>
    </div>
  );
}
