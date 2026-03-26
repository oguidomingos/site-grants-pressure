import { Droplets } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-wash-900 text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo / branding */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-orange-500 rounded-lg flex items-center justify-center">
              <Droplets className="w-5 h-5 text-wash-950" />
            </div>
            <div>
              <span className="block text-base font-bold tracking-tight">
                Grants Pressure Washing LLC
              </span>
              <span className="block text-xs text-slate-400">
                Richmond, VA &middot; (804) 397-8733
              </span>
            </div>
          </div>

          {/* Nav links */}
          <nav className="flex items-center gap-6">
            <a
              href="#services"
              className="text-sm text-slate-400 hover:text-orange-400 transition-colors"
            >
              Services
            </a>
            <a
              href="#about"
              className="text-sm text-slate-400 hover:text-orange-400 transition-colors"
            >
              About
            </a>
            <a
              href="#reviews"
              className="text-sm text-slate-400 hover:text-orange-400 transition-colors"
            >
              Reviews
            </a>
            <a
              href="#contact"
              className="text-sm text-slate-400 hover:text-orange-400 transition-colors"
            >
              Contact
            </a>
          </nav>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 mt-8 pt-8">
          <p className="text-center text-sm text-slate-500">
            &copy; {currentYear} Grants Pressure Washing LLC. All rights
            reserved. Serving Richmond, Henrico, Chesterfield &amp; surrounding
            areas.
          </p>
        </div>
      </div>
    </footer>
  );
}
