import { useInView } from '../hooks/useInView';
import { Search, Briefcase, Scale } from 'lucide-react';

const leaders = [
  {
    name: 'Nana De Lange',
    title: 'Director: Investigations & Tracing',
    description: 'A seasoned professional with over 25 years of distinguished experience in law enforcement, investigations, and skip-tracing operations. Her deep understanding of intelligence gathering and field-based enquiry drives Ironclad\'s investigative capability and ensures no debtor remains untraceable.',
    image: '/images/nana-delange.jpg',
    icon: Search,
  },
  {
    name: 'Njabulo Matebula',
    title: 'Director: Credit & Portfolio Management',
    description: 'A strategic leader with more than 20 years of senior management experience across the microfinance and credit sectors. His expertise in portfolio risk assessment, arrears management, and recoveries strategy provides clients with data-driven solutions that maximise recovery rates.',
    image: '/images/njabulo-matebula.jpg',
    icon: Briefcase,
  },
  {
    name: 'Adv. Kwazikwenkosi Dladla',
    title: 'Director: Legal & Compliance',
    description: 'An admitted Advocate of the High Court of South Africa with comprehensive experience in legal recovery proceedings, regulatory compliance, and corporate governance. His legal oversight ensures that every action taken by Ironclad is lawful, defensible, and aligned with industry best practice.',
    image: '/images/kwazi-dladla.jpg',
    icon: Scale,
  },
];

export default function Leadership() {
  const { ref, isInView } = useInView(0.1);

  return (
    <section id="leadership" className="relative py-24 sm:py-32 bg-black overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />

      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -right-32 w-96 h-96 bg-accent/5 rounded-full blur-[100px] animate-float-slow" />
        <div className="absolute bottom-1/4 -left-32 w-96 h-96 bg-accent/5 rounded-full blur-[100px] animate-float-reverse" />
        {/* Rotating ring */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-accent/5 rounded-full animate-rotate-slow" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-accent/3 rounded-full animate-rotate-slow" style={{ animationDirection: 'reverse', animationDuration: '30s' }} />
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
            Who We Are
          </span>
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-white mb-6">
            Leadership Team
          </h2>
          <div className="flex items-center justify-center gap-2 mb-8">
            <div className="w-8 h-px bg-accent/30" />
            <div className="w-2 h-2 rounded-full bg-accent/50" />
            <div className="w-16 h-px bg-accent" />
            <div className="w-2 h-2 rounded-full bg-accent/50" />
            <div className="w-8 h-px bg-accent/30" />
          </div>
          <p className="max-w-2xl mx-auto text-iron-300 text-lg">
            Ironclad is led by three specialist directors whose combined expertise spans law enforcement, financial services, and legal practice — a multi-disciplinary foundation that gives our clients a decisive advantage.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {leaders.map((leader, i) => (
            <LeaderCard key={leader.name} leader={leader} Icon={leader.icon} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function LeaderCard({
  leader,
  Icon,
  index,
}: {
  leader: { name: string; title: string; description: string; image: string };
  Icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  index: number;
}) {
  const { ref, isInView } = useInView(0.1);

  return (
    <div
      ref={ref}
      className={`group relative transition-all duration-700 ${
        isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
      }`}
      style={{ transitionDelay: `${index * 200}ms` }}
    >
      {/* Glow */}
      <div className="absolute -inset-1 rounded-2xl bg-gradient-to-b from-accent/20 via-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700 blur-sm" />

      <div className="relative bg-iron-950/80 border border-white/5 rounded-2xl overflow-hidden hover:border-accent/30 transition-all duration-500 group-hover:shadow-[0_0_50px_rgba(107,163,190,0.1)]">
        {/* Image */}
        <div className="relative h-72 overflow-hidden">
          <img
            src={leader.image}
            alt={leader.name}
            className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-iron-950 via-iron-950/20 to-transparent" />
          <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/5 transition-all duration-500" />

          {/* Icon badge */}
          <div className="absolute top-4 right-4 w-11 h-11 rounded-lg bg-black/60 backdrop-blur-md border border-white/10 flex items-center justify-center group-hover:border-accent/30 group-hover:bg-accent/10 transition-all duration-500">
            <Icon className="w-5 h-5 text-accent group-hover:scale-110 transition-transform duration-300" />
          </div>

          {/* Bottom shimmer line */}
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-accent/50 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700" />
        </div>

        {/* Info */}
        <div className="p-6 sm:p-8">
          <h3 className="text-xl font-serif font-bold text-white mb-1 group-hover:text-accent-light transition-colors duration-300">
            {leader.name}
          </h3>
          <p className="text-accent text-sm font-medium mb-4">
            {leader.title}
          </p>
          <div className="w-8 h-px bg-accent/30 mb-4 group-hover:w-16 transition-all duration-500" />
          <p className="text-iron-400 text-sm leading-relaxed">
            {leader.description}
          </p>
        </div>
      </div>
    </div>
  );
}
