import { ChevronDown, Shield } from 'lucide-react';
import { useMouseParallax } from '../hooks/useMouseParallax';
import ParticleField from './ParticleField';
import { useEffect, useState } from 'react';

export default function Hero() {
  const mouse = useMouseParallax(0.02);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setTimeout(() => setLoaded(true), 100);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with parallax */}
      <div
        className="absolute inset-0 scale-110 transition-transform duration-100"
        style={{ transform: `translate(${mouse.x * -0.5}px, ${mouse.y * -0.5}px) scale(1.1)` }}
      >
        <img src="/images/hero-bg.jpg" alt="" className="w-full h-full object-cover" />
      </div>

      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/50 to-black" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40" />

      {/* Animated orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-accent/10 rounded-full blur-[80px] animate-float-slow" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-accent/8 rounded-full blur-[100px] animate-float-reverse" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent/5 rounded-full blur-[120px] animate-glow-pulse" />
      </div>

      {/* Particle canvas */}
      <ParticleField />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(107,163,190,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(107,163,190,0.2) 1px, transparent 1px)`,
          backgroundSize: '80px 80px',
        }}
      />

      {/* Content */}
      <div
        className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center"
        style={{ transform: `translate(${mouse.x}px, ${mouse.y}px)` }}
      >
        {/* Badge */}
        <div className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-accent/20 bg-accent/5 backdrop-blur-sm mb-8 transition-all duration-1000 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <div className="relative">
            <Shield className="w-4 h-4 text-accent" />
            <div className="absolute inset-0 animate-ping">
              <Shield className="w-4 h-4 text-accent opacity-30" />
            </div>
          </div>
          <span className="text-xs font-medium tracking-widest text-accent uppercase">
            Precision Recovery &amp; Credit Solutions
          </span>
        </div>

        {/* Main Heading */}
        <h1 className={`text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-serif font-bold text-white leading-[1.05] mb-6 transition-all duration-1000 delay-200 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="block drop-shadow-[0_0_40px_rgba(107,163,190,0.15)]">Ironclad</span>
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-accent-light via-accent to-accent-dark animate-gradient-shift">
            Recovery Group
          </span>
        </h1>

        {/* Subtitle */}
        <p className={`max-w-2xl mx-auto text-lg sm:text-xl text-iron-300 leading-relaxed mb-4 transition-all duration-1000 delay-400 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          Where legal precision meets investigative excellence. We recover what's owed — ethically, strategically, and with measurable results. Headquartered in Pretoria, serving all of South Africa.
        </p>

        {/* Registration */}
        <p className={`text-xs tracking-widest text-iron-500 uppercase mb-10 transition-all duration-1000 delay-500 ${loaded ? 'opacity-100' : 'opacity-0'}`}>
          Registration No.: 2026/301203/07
        </p>

        {/* CTA Buttons */}
        <div className={`flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-1000 delay-600 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <a
            href="#services"
            className="group relative px-8 py-4 bg-accent text-black font-semibold text-sm tracking-wide rounded-lg overflow-hidden w-full sm:w-auto transition-all duration-500 hover:shadow-[0_0_30px_rgba(107,163,190,0.4)] hover:scale-105"
          >
            <span className="relative z-10">Explore Our Services</span>
            <div className="absolute inset-0 bg-gradient-to-r from-accent-light to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </a>
          <a
            href="#about"
            className="group px-8 py-4 border border-white/20 text-white font-semibold text-sm tracking-wide rounded-lg hover:bg-white/10 hover:border-accent/40 hover:shadow-[0_0_20px_rgba(107,163,190,0.15)] transition-all duration-500 w-full sm:w-auto hover:scale-105"
          >
            Discover Our Approach
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#about"
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-iron-500 hover:text-accent transition-all duration-500 group ${loaded ? 'opacity-100' : 'opacity-0'}`}
      >
        <span className="text-[10px] tracking-[0.3em] uppercase group-hover:tracking-[0.5em] transition-all duration-300">Scroll</span>
        <div className="relative">
          <ChevronDown className="w-5 h-5 animate-bounce" />
        </div>
      </a>

      {/* Side decorative lines with pulse */}
      <div className="absolute left-8 top-1/2 -translate-y-1/2 hidden xl:flex flex-col items-center gap-4">
        <div className="w-px h-20 bg-gradient-to-b from-transparent to-accent/30" />
        <div className="relative">
          <div className="w-2 h-2 rounded-full bg-accent/70" />
          <div className="absolute inset-0 w-2 h-2 rounded-full bg-accent animate-ping" />
        </div>
        <div className="w-px h-20 bg-gradient-to-b from-accent/30 to-transparent" />
      </div>
      <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden xl:flex flex-col items-center gap-4">
        <div className="w-px h-20 bg-gradient-to-b from-transparent to-accent/30" />
        <div className="relative">
          <div className="w-2 h-2 rounded-full bg-accent/70" />
          <div className="absolute inset-0 w-2 h-2 rounded-full bg-accent animate-ping opacity-50" style={{ animationDelay: '1s' }} />
        </div>
        <div className="w-px h-20 bg-gradient-to-b from-accent/30 to-transparent" />
      </div>
    </section>
  );
}
