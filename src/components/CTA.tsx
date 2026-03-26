import { Phone, Mail, MapPin, Clock } from 'lucide-react';

export default function CTA() {
  return (
    <section id="contact" className="py-20 sm:py-28 bg-wash-950 text-white relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-orange-500/8 rounded-full blur-3xl translate-y-1/2 translate-x-1/2" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center mb-14">
          <span className="inline-block text-orange-400 font-semibold text-sm tracking-wider uppercase mb-3">
            Get In Touch
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Ready for a{' '}
            <span className="text-orange-400">Cleaner Property?</span>
          </h2>
          <p className="text-lg text-slate-300 leading-relaxed">
            Contact us today for a free, no-obligation estimate. We serve
            Richmond, Henrico, Chesterfield, and the surrounding areas.
          </p>
        </div>

        {/* Contact cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto mb-12">
          <a
            href="tel:+18043978733"
            className="group bg-white/5 hover:bg-orange-500 border border-white/10 hover:border-orange-500 rounded-xl p-6 text-center transition-all duration-300"
          >
            <Phone className="w-8 h-8 text-orange-400 group-hover:text-white mx-auto mb-3 transition-colors" />
            <span className="block text-sm font-semibold mb-1 group-hover:text-white transition-colors">Phone</span>
            <span className="text-sm text-slate-400 group-hover:text-orange-100 transition-colors">
              (804) 397-8733
            </span>
          </a>

          <a
            href="mailto:info@grantspressurewashing.com"
            className="group bg-white/5 hover:bg-orange-500 border border-white/10 hover:border-orange-500 rounded-xl p-6 text-center transition-all duration-300"
          >
            <Mail className="w-8 h-8 text-orange-400 group-hover:text-white mx-auto mb-3 transition-colors" />
            <span className="block text-sm font-semibold mb-1 group-hover:text-white transition-colors">Email</span>
            <span className="text-sm text-slate-400 group-hover:text-orange-100 transition-colors">
              Get In Touch
            </span>
          </a>

          <div className="bg-white/5 border border-white/10 rounded-xl p-6 text-center">
            <MapPin className="w-8 h-8 text-orange-400 mx-auto mb-3" />
            <span className="block text-sm font-semibold mb-1">Location</span>
            <span className="text-sm text-slate-400">Richmond, VA</span>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-xl p-6 text-center">
            <Clock className="w-8 h-8 text-orange-400 mx-auto mb-3" />
            <span className="block text-sm font-semibold mb-1">Hours</span>
            <span className="text-sm text-slate-400">Mon–Sat: 7am–6pm</span>
          </div>
        </div>

        {/* Big CTA button */}
        <div className="text-center">
          <a
            href="tel:+18043978733"
            className="inline-flex items-center gap-3 bg-orange-500 hover:bg-orange-600 text-white px-10 py-5 rounded-xl text-xl font-bold transition-colors shadow-lg shadow-orange-500/25"
          >
            <Phone className="w-6 h-6" />
            Call (804) 397-8733
          </a>
          <p className="text-sm text-slate-500 mt-4">
            Free estimates &middot; No obligation &middot; Same-day response
          </p>
        </div>
      </div>
    </section>
  );
}
