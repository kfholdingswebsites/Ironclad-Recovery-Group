import { useInView } from '../hooks/useInView';
import { useCountUp } from '../hooks/useCountUp';
import { Target, Eye, Gem, Award, Users, Scale, Sparkles, Search, Briefcase } from 'lucide-react';

const expertiseAreas = [
  {
    icon: Search,
    title: 'Investigations & Tracing',
    description: 'Over 25 years of distinguished experience in law enforcement, intelligence gathering, and skip-tracing operations. Our investigative capability ensures that no debtor remains untraceable and every lead is pursued with precision.',
  },
  {
    icon: Briefcase,
    title: 'Credit & Portfolio Management',
    description: 'More than 20 years of senior leadership across the microfinance and credit sectors, specialising in portfolio risk assessment, arrears management, and data-driven recovery strategies that maximise collection rates.',
  },
  {
    icon: Scale,
    title: 'Legal & Compliance',
    description: 'Deep expertise from an admitted Advocate of the High Court of South Africa, covering legal recovery proceedings, regulatory compliance, and corporate governance — ensuring every action is lawful, defensible, and aligned with industry best practice.',
  },
];

const coreValues = [
  { icon: Gem, label: 'Integrity' },
  { icon: Award, label: 'Professionalism' },
  { icon: Users, label: 'Accountability' },
  { icon: Eye, label: 'Transparency' },
  { icon: Sparkles, label: 'Excellence' },
  { icon: Scale, label: 'Ethical Leadership' },
];

const stats = [
  { value: 65, suffix: '+', label: 'Years Combined Leadership' },
  { value: 100, suffix: '%', label: 'Regulatory Compliance' },
  { value: 3, suffix: '', label: 'Specialist Directors' },
  { value: 6, suffix: '+', label: 'Industries Served' },
];

export default function About() {
  const { ref: sectionRef, isInView } = useInView(0.1);
  const { ref: missionRef, isInView: missionVisible } = useInView(0.1);
  const { ref: expertiseRef, isInView: expertiseVisible } = useInView(0.1);
  const { ref: valuesRef, isInView: valuesVisible } = useInView(0.1);
  const { ref: statsRef, isInView: statsVisible } = useInView(0.1);

  return (
    <section id="about" className="relative py-24 sm:py-32 bg-iron-950 overflow-hidden">
      {/* Top edge */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />

      {/* Floating background orbs */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-accent/5 rounded-full blur-[100px] animate-float-slow" />
      <div className="absolute bottom-20 left-10 w-56 h-56 bg-accent/5 rounded-full blur-[80px] animate-float-reverse" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div
          ref={sectionRef}
          className={`max-w-3xl mx-auto text-center mb-20 transition-all duration-1000 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          <span className="inline-block text-xs font-semibold tracking-[0.3em] text-accent uppercase mb-4">
            About Us
          </span>
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-white mb-6">
            Who We Are
          </h2>
          <div className="flex items-center justify-center gap-2 mb-8">
            <div className="w-8 h-px bg-accent/30" />
            <div className="w-2 h-2 rounded-full bg-accent/50" />
            <div className="w-16 h-px bg-accent" />
            <div className="w-2 h-2 rounded-full bg-accent/50" />
            <div className="w-8 h-px bg-accent/30" />
          </div>
          <p className="text-iron-300 text-lg leading-relaxed">
            Ironclad Recovery Group (Pty) Ltd is a specialist debt recovery and credit solutions firm headquartered in Pretoria, South Africa, purpose-built to navigate the complexities of modern debt collection with precision and integrity.
          </p>
          <p className="text-iron-400 mt-4 leading-relaxed">
            We bring together a rare convergence of legal authority, investigative depth, and financial industry acumen — enabling us to deliver recovery outcomes that are not only efficient, but fully compliant with South Africa's regulatory landscape.
          </p>
          <p className="text-iron-400 mt-4 leading-relaxed">
            Founded on the principles of discipline, accountability, and client-centric service, we offer end-to-end recovery solutions designed to protect our clients' interests while preserving the dignity of all parties involved.
          </p>
        </div>

        {/* Stats Bar */}
        <div
          ref={statsRef}
          className={`grid grid-cols-2 md:grid-cols-4 gap-6 mb-24 transition-all duration-1000 ${
            statsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          {stats.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i} visible={statsVisible} />
          ))}
        </div>

        {/* Mission & Vision */}
        <div
          ref={missionRef}
          className="grid md:grid-cols-2 gap-8 mb-24"
        >
          {/* Mission */}
          <div className={`relative group transition-all duration-1000 ${missionVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}>
            <div className="absolute -inset-px bg-gradient-to-b from-accent/30 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-all duration-700" />
            <div className="relative bg-black/40 border border-white/5 rounded-2xl p-8 sm:p-10 h-full hover:border-accent/30 transition-all duration-500 group-hover:shadow-[0_0_40px_rgba(107,163,190,0.08)]">
              <div className="flex items-center gap-4 mb-6">
                <div className="relative w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center overflow-hidden">
                  <Target className="w-7 h-7 text-accent relative z-10 group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-accent/20 scale-0 group-hover:scale-100 transition-transform duration-700 rounded-xl" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-white">Mission</h3>
              </div>
              <p className="text-iron-300 leading-relaxed">
                To set the benchmark for ethical debt recovery in South Africa by delivering structured, results-driven solutions that uphold the highest standards of professional conduct, corporate governance, and legal compliance — every time.
              </p>
            </div>
          </div>

          {/* Vision */}
          <div className={`relative group transition-all duration-1000 delay-200 ${missionVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}>
            <div className="absolute -inset-px bg-gradient-to-b from-accent/30 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-all duration-700" />
            <div className="relative bg-black/40 border border-white/5 rounded-2xl p-8 sm:p-10 h-full hover:border-accent/30 transition-all duration-500 group-hover:shadow-[0_0_40px_rgba(107,163,190,0.08)]">
              <div className="flex items-center gap-4 mb-6">
                <div className="relative w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center overflow-hidden">
                  <Eye className="w-7 h-7 text-accent relative z-10 group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-accent/20 scale-0 group-hover:scale-100 transition-transform duration-700 rounded-xl" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-white">Vision</h3>
              </div>
              <p className="text-iron-300 leading-relaxed">
                To be recognised as South Africa's most trusted and effective recovery partner — an organisation where investigative rigour, legal authority, and strategic portfolio management converge to produce measurable, sustainable outcomes for every client we serve.
              </p>
            </div>
          </div>
        </div>

        {/* Our Expertise */}
        <div
          ref={expertiseRef}
          className={`mb-24 transition-all duration-1000 ${
            expertiseVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          <div className="text-center mb-12">
            <span className="inline-block text-xs font-semibold tracking-[0.3em] text-accent uppercase mb-4">
              Director-Level Expertise
            </span>
            <h3 className="text-3xl sm:text-4xl font-serif font-bold text-white mb-4">
              The Capability Behind Ironclad
            </h3>
            <p className="max-w-2xl mx-auto text-iron-400 leading-relaxed">
              Our leadership brings together three distinct disciplines — each critical to effective debt recovery — under one roof.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {expertiseAreas.map((area, i) => {
              const Icon = area.icon;
              return (
                <div
                  key={area.title}
                  className={`group relative transition-all duration-700 ${
                    expertiseVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                  }`}
                  style={{ transitionDelay: `${i * 150}ms` }}
                >
                  <div className="absolute -inset-px bg-gradient-to-b from-accent/20 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-all duration-700 blur-sm" />
                  <div className="relative bg-black/40 border border-white/5 rounded-2xl p-8 h-full hover:border-accent/30 transition-all duration-500 group-hover:shadow-[0_0_40px_rgba(107,163,190,0.08)] hover:-translate-y-1">
                    <div className="relative w-14 h-14 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center mb-6 overflow-hidden">
                      <Icon className="w-6 h-6 text-accent relative z-10 group-hover:scale-110 transition-transform duration-500" />
                      <div className="absolute inset-0 bg-accent/15 scale-0 group-hover:scale-100 transition-transform duration-700 rounded-xl" />
                    </div>
                    <h4 className="text-lg font-bold text-white mb-3 group-hover:text-accent-light transition-colors duration-300">
                      {area.title}
                    </h4>
                    <div className="w-8 h-px bg-accent/30 mb-4 group-hover:w-14 transition-all duration-500" />
                    <p className="text-iron-400 text-sm leading-relaxed">
                      {area.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Core Values */}
        <div ref={valuesRef}>
          <div className={`text-center mb-12 transition-all duration-1000 ${valuesVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <span className="inline-block text-xs font-semibold tracking-[0.3em] text-accent uppercase mb-4">
              Our Foundation
            </span>
            <h3 className="text-3xl sm:text-4xl font-serif font-bold text-white">
              The Principles That Guide Us
            </h3>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {coreValues.map((value, i) => {
              const Icon = value.icon;
              return (
                <div
                  key={value.label}
                  className={`group relative transition-all duration-700 ${valuesVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-90'}`}
                  style={{ transitionDelay: `${i * 100}ms` }}
                >
                  <div className="bg-black/30 border border-white/5 rounded-xl p-6 text-center hover:border-accent/30 hover:bg-accent/5 transition-all duration-500 h-full hover:shadow-[0_0_25px_rgba(107,163,190,0.1)] hover:-translate-y-2 cursor-default">
                    <div className="relative w-14 h-14 rounded-xl bg-white/5 flex items-center justify-center mx-auto mb-4 group-hover:bg-accent/15 transition-all duration-500">
                      <Icon className="w-6 h-6 text-iron-400 group-hover:text-accent transition-all duration-300 group-hover:scale-110" />
                      <div className="absolute inset-0 rounded-xl border border-accent/0 group-hover:border-accent/20 transition-all duration-500" />
                    </div>
                    <span className="text-sm font-medium text-iron-300 group-hover:text-white transition-colors duration-300">
                      {value.label}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function StatCard({ stat, index, visible }: { stat: { value: number; suffix: string; label: string }; index: number; visible: boolean }) {
  const count = useCountUp(stat.value, 2000, visible);

  return (
    <div
      className={`relative group text-center p-6 bg-black/30 border border-white/5 rounded-xl hover:border-accent/20 transition-all duration-700 hover:shadow-[0_0_25px_rgba(107,163,190,0.08)] hover:-translate-y-1 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      <div className="text-4xl sm:text-5xl font-serif font-bold text-accent mb-2">
        {count}{stat.suffix}
      </div>
      <div className="text-xs sm:text-sm text-iron-400 font-medium">{stat.label}</div>
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-accent/50 group-hover:w-1/2 transition-all duration-500" />
    </div>
  );
}
