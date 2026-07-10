import { useInView } from '../hooks/useInView';
import { ShieldCheck, Lock, BarChart2, CheckCircle } from 'lucide-react';

const governanceItems = [
  { icon: ShieldCheck, text: 'Ethical operations governed by a formal code of conduct and company constitution' },
  { icon: Lock, text: 'Transparent financial controls with full audit trails and director accountability' },
  { icon: BarChart2, text: 'Robust internal governance structures with clearly defined roles and oversight' },
];

export default function Governance() {
  const { ref, isInView } = useInView(0.1);
  const { ref: listRef, isInView: listVisible } = useInView(0.1);

  return (
    <section id="governance" className="relative py-24 sm:py-32 bg-black overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />

      {/* Animated rings */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/2 w-[500px] h-[500px] border border-accent/5 rounded-full animate-rotate-slow" />
        <div className="absolute bottom-0 left-0 -translate-x-1/3 translate-y-1/3 w-[400px] h-[400px] border border-accent/5 rounded-full animate-rotate-slow" style={{ animationDirection: 'reverse' }} />
        <div className="absolute top-20 right-20 w-48 h-48 bg-accent/5 rounded-full blur-[80px] animate-float-slow" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left – Text */}
          <div
            ref={ref}
            className={`transition-all duration-1000 ${
              isInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
            }`}
          >
            <span className="inline-block text-xs font-semibold tracking-[0.3em] text-accent uppercase mb-4">
              Our Standards
            </span>
            <h2 className="text-4xl sm:text-5xl font-serif font-bold text-white mb-6">
              Governance &<br />Compliance
            </h2>
            <div className="flex items-center gap-2 mb-8">
              <div className="w-16 h-px bg-accent" />
              <div className="w-2 h-2 rounded-full bg-accent/50" />
              <div className="w-8 h-px bg-accent/30" />
            </div>
            <p className="text-iron-300 text-lg leading-relaxed mb-6">
              Ironclad Recovery Group is governed by a formally adopted Company Constitution that establishes the standards, controls, and accountability frameworks under which all operations are conducted.
            </p>
            <p className="text-iron-400 leading-relaxed">
              These governance mechanisms are not aspirational — they are embedded into our daily operations, ensuring that every client engagement is handled with the rigour, fairness, and transparency that our reputation demands.
            </p>

            {/* Animated shield graphic */}
            <div className="mt-10 flex items-center gap-4">
              <div className="relative">
                <div className="w-16 h-16 rounded-full border-2 border-accent/30 flex items-center justify-center">
                  <ShieldCheck className="w-7 h-7 text-accent" />
                </div>
                <div className="absolute inset-0 w-16 h-16 rounded-full border-2 border-accent/20 animate-ping" style={{ animationDuration: '3s' }} />
              </div>
              <div>
                <p className="text-white font-semibold text-sm">Constitutionally Governed</p>
                <p className="text-iron-500 text-xs">Formal oversight at every level</p>
              </div>
            </div>
          </div>

          {/* Right – Items */}
          <div
            ref={listRef}
            className={`transition-all duration-1000 delay-300 ${
              listVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            }`}
          >
            <div className="grid gap-5">
              {governanceItems.map((item, i) => {
                const Icon = item.icon;
                return (
                  <div
                    key={i}
                    className={`group flex items-start gap-4 bg-iron-950/50 border border-white/5 rounded-xl p-6 hover:border-accent/30 hover:bg-accent/5 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_10px_40px_rgba(107,163,190,0.08)] cursor-default`}
                    style={{ transitionDelay: `${i * 100}ms` }}
                  >
                    <div className="relative w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0 overflow-hidden">
                      <Icon className="w-5 h-5 text-accent relative z-10 group-hover:scale-110 transition-transform duration-500" />
                      <div className="absolute inset-0 bg-accent/15 scale-0 group-hover:scale-100 transition-transform duration-700 rounded-lg" />
                    </div>
                    <div className="flex items-center gap-3 pt-3">
                      <CheckCircle className="w-4 h-4 text-accent/40 flex-shrink-0 hidden sm:block group-hover:text-accent transition-colors duration-500" />
                      <span className="text-iron-300 text-sm group-hover:text-white transition-colors duration-300">
                        {item.text}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
