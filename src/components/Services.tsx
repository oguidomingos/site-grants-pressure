import { Droplets, Home, Fence, Building2, CloudRain, Pipette } from 'lucide-react';

const services = [
  {
    icon: Home,
    title: 'House Washing',
    description:
      'Gentle yet effective exterior cleaning that removes years of dirt, mildew, and grime from vinyl, brick, stucco, and more.',
  },
  {
    icon: Droplets,
    title: 'Driveway & Concrete Cleaning',
    description:
      'Restore driveways, sidewalks, patios, and garage floors to like-new condition. We remove oil stains, algae, and embedded dirt.',
  },
  {
    icon: Fence,
    title: 'Deck & Fence Restoration',
    description:
      'Bring wood and composite decks and fences back to life. We clean, brighten, and prepare surfaces for staining or sealing.',
  },
  {
    icon: Building2,
    title: 'Commercial Pressure Washing',
    description:
      'Keep your business looking professional. Storefronts, parking lots, dumpster pads, and building exteriors cleaned on schedule.',
  },
  {
    icon: CloudRain,
    title: 'Roof Cleaning',
    description:
      'Safe, low-pressure roof cleaning that eliminates black streaks, moss, and algae without damaging shingles or tiles.',
  },
  {
    icon: Pipette,
    title: 'Gutter Cleaning',
    description:
      'Thorough gutter and downspout cleaning plus exterior gutter brightening to remove oxidation and tiger striping.',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 sm:py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="inline-block text-orange-600 font-semibold text-sm tracking-wider uppercase mb-3">
            What We Do
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-wash-950 mb-4">
            Professional Pressure Washing Services
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            From residential homes to commercial properties, we deliver powerful
            cleaning results across the greater Richmond area.
          </p>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service) => (
            <div
              key={service.title}
              className="group bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200/80 hover:shadow-lg hover:border-orange-200 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center mb-5 group-hover:bg-orange-500 transition-colors duration-300">
                <service.icon className="w-6 h-6 text-orange-600 group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-bold text-wash-950 mb-3">
                {service.title}
              </h3>
              <p className="text-slate-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-slate-500 mb-4">
            Not sure what service you need? We offer free on-site assessments.
          </p>
          <a
            href="tel:+18043978733"
            className="inline-flex items-center gap-2 text-orange-600 hover:text-orange-700 font-semibold transition-colors"
          >
            Call (804) 397-8733 for a Free Estimate
            <span aria-hidden="true">&rarr;</span>
          </a>
        </div>
      </div>
    </section>
  );
}
