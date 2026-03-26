import { Award, Star, Shield, Droplets } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Image placeholder / visual */}
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-wash-900 to-wash-950 flex items-center justify-center overflow-hidden shadow-2xl">
              <div className="text-center px-8">
                <div className="w-20 h-20 bg-orange-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Droplets className="w-10 h-10 text-orange-400" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-display font-bold text-white mb-2">
                  Dexter A. Grant
                </h3>
                <p className="text-orange-400 font-medium">Owner &amp; Operator</p>
                <p className="text-slate-400 text-sm mt-2">
                  Serving Richmond, VA &amp; Surrounding Areas
                </p>
              </div>
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-4 -right-4 sm:-bottom-6 sm:-right-6 bg-orange-500 text-white rounded-xl px-5 py-3 shadow-lg shadow-orange-500/30">
              <span className="text-2xl font-bold">20+</span>
              <span className="text-sm ml-1.5 font-medium">Years</span>
            </div>
          </div>

          {/* Right: Text content */}
          <div>
            <span className="inline-block text-orange-600 font-semibold text-sm tracking-wider uppercase mb-3">
              About Us
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-wash-950 mb-6">
              Power Washing Done Right, Every Time
            </h2>
            <div className="space-y-4 text-slate-600 leading-relaxed mb-8">
              <p>
                With over 20 years of experience, Dexter A. Grant has built
                Grants Pressure Washing LLC into one of Richmond's most trusted
                exterior cleaning companies. What started as a commitment to
                quality and honest service has grown into a business known
                throughout the metro area for exceptional results.
              </p>
              <p>
                We use professional-grade equipment and environmentally conscious
                cleaning solutions to deliver outstanding results on every job —
                from a single-family home to a multi-building commercial
                property. Every project receives our full attention and
                craftsmanship.
              </p>
              <p>
                Our 5.0 rating on HomeAdvisor and Angi, A+ BBB accreditation,
                and SWaM certification reflect our dedication to doing things
                the right way. We treat every customer's property as if it were
                our own.
              </p>
            </div>

            {/* Badge cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-center">
                <Star className="w-6 h-6 text-orange-500 mx-auto mb-2" />
                <span className="block text-lg font-bold text-wash-950">
                  5.0 Rating
                </span>
                <span className="text-xs text-slate-500">
                  HomeAdvisor &amp; Angi
                </span>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-center">
                <Award className="w-6 h-6 text-orange-500 mx-auto mb-2" />
                <span className="block text-lg font-bold text-wash-950">
                  A+ BBB
                </span>
                <span className="text-xs text-slate-500">
                  Accredited Business
                </span>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-center">
                <Shield className="w-6 h-6 text-orange-500 mx-auto mb-2" />
                <span className="block text-lg font-bold text-wash-950">
                  SWaM
                </span>
                <span className="text-xs text-slate-500">
                  Certified Business
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
