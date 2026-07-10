import { Shield } from 'lucide-react';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Governance', href: '#governance' },
  { label: 'Industries', href: '#industries' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  return (
    <footer className="relative bg-black border-t border-white/5">
      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <a href="#" className="flex items-center gap-3 mb-6 group">
              <Shield className="w-8 h-8 text-accent group-hover:drop-shadow-[0_0_8px_rgba(107,163,190,0.5)] transition-all duration-300" strokeWidth={1.5} />
              <div>
                <span className="text-lg font-bold tracking-wider text-white">IRONCLAD</span>
                <span className="block text-[10px] tracking-[0.25em] text-iron-500 uppercase">
                  Recovery Group
                </span>
              </div>
            </a>
            <p className="text-iron-500 text-sm leading-relaxed max-w-xs">
              Pretoria-based specialist debt recovery partner — combining legal authority, investigative depth, and financial expertise to deliver measurable results with integrity.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-semibold tracking-[0.2em] text-iron-400 uppercase mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-iron-500 text-sm hover:text-accent hover:translate-x-1 inline-block transition-all duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-semibold tracking-[0.2em] text-iron-400 uppercase mb-6">
              Contact
            </h4>
            <div className="space-y-3 text-sm">
              <p className="text-iron-500">
                Email:{' '}
                <a
                  href="mailto:info@ironcladrecovery.co.za"
                  className="text-iron-300 hover:text-accent transition-colors duration-300"
                >
                  info@ironcladrecovery.co.za
                </a>
              </p>
              <p className="text-iron-500">
                Phone:{' '}
                <a
                  href="tel:0796257235"
                  className="text-iron-300 hover:text-accent transition-colors duration-300"
                >
                  079 625 7235
                </a>
              </p>
              <p className="text-iron-500">Location: Pretoria, South Africa</p>
              <p className="text-iron-600 text-xs mt-4">
                Registration No.: 2026/301203/07
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-iron-600 text-xs">
            © {new Date().getFullYear()} Ironclad Recovery Group (Pty) Ltd. All rights reserved.
          </p>
          <div className="flex items-center gap-1.5 text-iron-600 text-xs">
            <span>Built with</span>
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            <span>precision</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
