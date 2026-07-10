import { useInView } from '../hooks/useInView';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { useState } from 'react';

export default function Contact() {
  const { ref, isInView } = useInView(0.1);
  const { ref: formRef, isInView: formVisible } = useInView(0.1);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32 bg-iron-950 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />

      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-[120px] animate-float-slow" />
        <div className="absolute top-1/3 left-0 w-64 h-64 bg-accent/5 rounded-full blur-[100px] animate-float-reverse" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`text-center mb-20 transition-all duration-1000 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          <span className="inline-block text-xs font-semibold tracking-[0.3em] text-accent uppercase mb-4">
            Let's Talk
          </span>
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-white mb-6">
            Get In Touch
          </h2>
          <div className="flex items-center justify-center gap-2">
            <div className="w-8 h-px bg-accent/30" />
            <div className="w-2 h-2 rounded-full bg-accent/50" />
            <div className="w-16 h-px bg-accent" />
            <div className="w-2 h-2 rounded-full bg-accent/50" />
            <div className="w-8 h-px bg-accent/30" />
          </div>
        </div>

        <div
          ref={formRef}
          className="grid lg:grid-cols-5 gap-12"
        >
          {/* Contact Info */}
          <div className={`lg:col-span-2 space-y-8 transition-all duration-1000 ${formVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}>
            <div>
              <h3 className="text-2xl font-serif font-bold text-white mb-2">
                Ironclad Recovery Group
              </h3>
              <p className="text-iron-400 text-sm">(PTY) LTD</p>
              <p className="text-iron-500 text-xs mt-1">Registration No.: 2026/301203/07</p>
            </div>

            <div className="space-y-5">
              <a
                href="mailto:info@ironcladrecovery.co.za"
                className="group flex items-center gap-4 p-5 bg-black/30 border border-white/5 rounded-xl hover:border-accent/30 hover:bg-accent/5 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(107,163,190,0.08)]"
              >
                <div className="relative w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0 overflow-hidden">
                  <Mail className="w-5 h-5 text-accent relative z-10 group-hover:scale-110 transition-transform duration-300" />
                  <div className="absolute inset-0 bg-accent/15 scale-0 group-hover:scale-100 transition-transform duration-500 rounded-lg" />
                </div>
                <div>
                  <p className="text-xs text-iron-500 uppercase tracking-wider mb-1">Email</p>
                  <p className="text-iron-200 text-sm group-hover:text-white transition-colors duration-300">
                    info@ironcladrecovery.co.za
                  </p>
                </div>
              </a>

              <a
                href="tel:0796257235"
                className="group flex items-center gap-4 p-5 bg-black/30 border border-white/5 rounded-xl hover:border-accent/30 hover:bg-accent/5 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(107,163,190,0.08)]"
              >
                <div className="relative w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0 overflow-hidden">
                  <Phone className="w-5 h-5 text-accent relative z-10 group-hover:scale-110 transition-transform duration-300" />
                  <div className="absolute inset-0 bg-accent/15 scale-0 group-hover:scale-100 transition-transform duration-500 rounded-lg" />
                </div>
                <div>
                  <p className="text-xs text-iron-500 uppercase tracking-wider mb-1">Phone</p>
                  <p className="text-iron-200 text-sm group-hover:text-white transition-colors duration-300">
                    079 625 7235
                  </p>
                </div>
              </a>

              <div className="group flex items-center gap-4 p-5 bg-black/30 border border-white/5 rounded-xl hover:border-accent/30 hover:bg-accent/5 transition-all duration-500 cursor-default">
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="text-xs text-iron-500 uppercase tracking-wider mb-1">Location</p>
                  <p className="text-iron-200 text-sm">Pretoria, South Africa</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className={`lg:col-span-3 transition-all duration-1000 delay-300 ${formVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}>
            <div className="relative bg-black/40 border border-white/5 rounded-2xl p-8 sm:p-10 hover:border-accent/10 transition-all duration-500">
              {/* Corner accents */}
              <div className="absolute top-0 left-0 w-16 h-16 overflow-hidden rounded-tl-2xl">
                <div className="absolute top-0 left-0 w-px h-8 bg-accent/20" />
                <div className="absolute top-0 left-0 h-px w-8 bg-accent/20" />
              </div>
              <div className="absolute bottom-0 right-0 w-16 h-16 overflow-hidden rounded-br-2xl">
                <div className="absolute bottom-0 right-0 w-px h-8 bg-accent/20" />
                <div className="absolute bottom-0 right-0 h-px w-8 bg-accent/20" />
              </div>

              <h3 className="text-xl font-serif font-bold text-white mb-2">
                Start a Conversation
              </h3>
              <p className="text-iron-400 text-sm mb-8">
                Whether you need a recovery partner, a portfolio assessment, or simply want to explore how we can help — we're ready to listen.
              </p>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  window.location.href = `mailto:info@ironcladrecovery.co.za?subject=Enquiry from ${formData.name}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\n\n${formData.message}`)}`;
                }}
                className="space-y-5"
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="relative">
                    <label className={`block text-xs uppercase tracking-wider mb-2 transition-colors duration-300 ${focusedField === 'name' ? 'text-accent' : 'text-iron-500'}`}>
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('name')}
                      onBlur={() => setFocusedField(null)}
                      className="w-full bg-iron-950/50 border border-white/10 rounded-lg px-4 py-3.5 text-sm text-white placeholder:text-iron-600 focus:outline-none focus:border-accent/50 focus:shadow-[0_0_15px_rgba(107,163,190,0.1)] transition-all duration-300"
                      placeholder="Your name"
                      required
                    />
                  </div>
                  <div className="relative">
                    <label className={`block text-xs uppercase tracking-wider mb-2 transition-colors duration-300 ${focusedField === 'email' ? 'text-accent' : 'text-iron-500'}`}>
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('email')}
                      onBlur={() => setFocusedField(null)}
                      className="w-full bg-iron-950/50 border border-white/10 rounded-lg px-4 py-3.5 text-sm text-white placeholder:text-iron-600 focus:outline-none focus:border-accent/50 focus:shadow-[0_0_15px_rgba(107,163,190,0.1)] transition-all duration-300"
                      placeholder="your@email.com"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className={`block text-xs uppercase tracking-wider mb-2 transition-colors duration-300 ${focusedField === 'phone' ? 'text-accent' : 'text-iron-500'}`}>
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('phone')}
                    onBlur={() => setFocusedField(null)}
                    className="w-full bg-iron-950/50 border border-white/10 rounded-lg px-4 py-3.5 text-sm text-white placeholder:text-iron-600 focus:outline-none focus:border-accent/50 focus:shadow-[0_0_15px_rgba(107,163,190,0.1)] transition-all duration-300"
                    placeholder="Your phone number"
                  />
                </div>

                <div>
                  <label className={`block text-xs uppercase tracking-wider mb-2 transition-colors duration-300 ${focusedField === 'message' ? 'text-accent' : 'text-iron-500'}`}>
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('message')}
                    onBlur={() => setFocusedField(null)}
                    rows={5}
                    className="w-full bg-iron-950/50 border border-white/10 rounded-lg px-4 py-3.5 text-sm text-white placeholder:text-iron-600 focus:outline-none focus:border-accent/50 focus:shadow-[0_0_15px_rgba(107,163,190,0.1)] transition-all duration-300 resize-none"
                    placeholder="How can we help you?"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="group relative flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 bg-accent text-black font-semibold text-sm tracking-wide rounded-lg overflow-hidden transition-all duration-500 hover:shadow-[0_0_30px_rgba(107,163,190,0.3)] hover:scale-105"
                >
                  <span className="relative z-10">Send Message</span>
                  <Send className="w-4 h-4 relative z-10 group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform duration-300" />
                  <div className="absolute inset-0 bg-gradient-to-r from-accent-light to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
