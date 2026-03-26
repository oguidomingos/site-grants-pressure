import { Droplets, Star, Shield, Phone, Award, CheckCircle } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative bg-wash-950 text-white overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      {/* Orange accent glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-orange-500/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36">
        <div className="max-w-4xl mx-auto text-center">
          {/* Top badge */}
          <div className="inline-flex items-center gap-2 bg-orange-500/15 border border-orange-500/25 text-orange-400 px-4 py-2 rounded-full text-sm font-medium mb-8">
            <Droplets className="w-4 h-4" />
            Professional Pressure Washing Since 2004
          </div>

          {/* Heading */}
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1] mb-6">
            Richmond's Premier{' '}
            <span className="text-orange-400">Pressure Washing</span>{' '}
            Experts
          </h1>

          <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed">
            From driveways to commercial buildings, we deliver powerful results
            that restore your property's beauty. Trusted by Richmond homeowners
            and businesses for over two decades.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
            <a
              href="tel:+18043978733"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-xl text-lg font-bold transition-colors shadow-lg shadow-orange-500/25"
            >
              <Phone className="w-5 h-5" />
              (804) 397-8733
            </a>
            <a
              href="#services"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 border border-white/20 text-white px-8 py-4 rounded-xl text-lg font-semibold transition-colors"
            >
              View Our Services
            </a>
          </div>

          {/* Badge cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto mb-10">
            <div className="bg-white/5 border border-white/10 rounded-xl px-5 py-4 flex flex-col items-center gap-2">
              <Award className="w-7 h-7 text-orange-400" />
              <span className="text-sm font-semibold">20+ Years Experience</span>
              <span className="text-xs text-slate-400">Serving Richmond Since 2004</span>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl px-5 py-4 flex flex-col items-center gap-2">
              <Star className="w-7 h-7 text-orange-400" />
              <span className="text-sm font-semibold">5.0 HomeAdvisor/Angi</span>
              <span className="text-xs text-slate-400">Top-Rated Professional</span>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl px-5 py-4 flex flex-col items-center gap-2">
              <Shield className="w-7 h-7 text-orange-400" />
              <span className="text-sm font-semibold">SWaM Certified</span>
              <span className="text-xs text-slate-400">Small, Women, &amp; Minority Owned</span>
            </div>
          </div>

          {/* Trust indicators */}
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-slate-400">
            <span className="flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4 text-orange-500" />
              A+ BBB Rating
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4 text-orange-500" />
              Licensed &amp; Insured
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4 text-orange-500" />
              Free Estimates
            </span>
          </div>
        </div>
      </div>

      {/* Bottom fade to white */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-slate-50 to-transparent" />
    </section>
  );
}
