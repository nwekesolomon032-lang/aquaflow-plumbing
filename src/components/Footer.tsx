import * as React from 'react';
import {Phone, Mail, MapPin, MessageSquare} from 'lucide-react';
import {SITE_CONFIG, buildWhatsAppUrl, type PageRoute} from '@/src/config/site';

interface FooterProps {
  onNavigate: (route: PageRoute, query?: string) => void;
}

export function Footer({onNavigate}: FooterProps) {
  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, route: PageRoute, query?: string) => {
    e.preventDefault();
    onNavigate(route, query);
  };

  return (
    <footer className="bg-[#0B1F3A] text-slate-200 border-t border-[#132D52]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <p className="font-display text-lg font-bold text-white tracking-tight">
              {SITE_CONFIG.companyName}
            </p>
            <p className="mt-2 text-sm font-medium text-[#7DD3FC]">{SITE_CONFIG.tagline}</p>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              Dependable residential and commercial plumbing solutions engineered for long-term
              reliability, clear communication, and code-compliant workmanship.
            </p>
          </div>

          {/* Navigation Column */}
          <div>
            <h2 className="font-display text-sm font-semibold text-white">Navigation</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href="/"
                  onClick={(e) => handleNav(e, '/')}
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  onClick={(e) => handleNav(e, '/about')}
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="/services"
                  onClick={(e) => handleNav(e, '/services')}
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Plumbing Services
                </a>
              </li>
              <li>
                <a
                  href="/projects"
                  onClick={(e) => handleNav(e, '/projects')}
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Sample Projects
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => handleNav(e, '/contact')}
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Request a Service
                </a>
              </li>
            </ul>
          </div>

          {/* Core Services Column */}
          <div>
            <h2 className="font-display text-sm font-semibold text-white">Core Services</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href="/services?filter=urgent"
                  onClick={(e) => handleNav(e, '/services', 'filter=urgent')}
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Emergency Plumbing
                </a>
              </li>
              <li>
                <a
                  href="/services?filter=residential"
                  onClick={(e) => handleNav(e, '/services', 'filter=residential')}
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Pipe Replacement &amp; Fixtures
                </a>
              </li>
              <li>
                <a
                  href="/services?filter=urgent"
                  onClick={(e) => handleNav(e, '/services', 'filter=urgent')}
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Leak Detection &amp; Drains
                </a>
              </li>
              <li>
                <a
                  href="/services?filter=residential"
                  onClick={(e) => handleNav(e, '/services', 'filter=residential')}
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Water Heater Installations
                </a>
              </li>
              <li>
                <a
                  href="/services?filter=commercial"
                  onClick={(e) => handleNav(e, '/services', 'filter=commercial')}
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Commercial Maintenance
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h2 className="font-display text-sm font-semibold text-white">Dispatch &amp; Office</h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#38BDF8] mt-0.5" aria-hidden="true" />
                <span>
                  {SITE_CONFIG.addressLine1}
                  <br />
                  {SITE_CONFIG.addressLine2}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#38BDF8]" aria-hidden="true" />
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="hover:text-white transition-colors tabular-nums"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#38BDF8]" aria-hidden="true" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li className="pt-1">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#7DD3FC] hover:text-white transition-colors"
                >
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  Chat via WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[#1E3F6E] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.companyName}. All rights reserved.
          </p>
          <p>{SITE_CONFIG.serviceHours} · {SITE_CONFIG.emergencyHours}</p>
        </div>
      </div>
    </footer>
  );
}
