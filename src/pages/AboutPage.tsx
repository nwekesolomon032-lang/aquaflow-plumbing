import {
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  HardHat,
  Building2,
  Home,
  Phone,
  MessageSquare,
  Briefcase,
  Award,
} from 'lucide-react';
import {SITE_CONFIG, buildWhatsAppUrl, type PageRoute} from '@/src/config/site';
import {Button} from '@/src/components/ui/button';
import {SafeImage} from '@/src/components/ui/SafeImage';

interface AboutPageProps {
  onNavigate: (route: PageRoute, query?: string) => void;
}

export function AboutPage({onNavigate}: AboutPageProps) {
  return (
    <div>
      {/* 1. Company Background & Credibility Intro */}
      <section className="bg-white border-b border-slate-200 py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-semibold text-[#0369A1]">
                About {SITE_CONFIG.companyName}
              </p>
              <h1
                className="mt-3 font-display font-bold tracking-tight text-[#0B1F3A] leading-[1.12]"
                style={{fontSize: 'clamp(2rem, 3.6vw, 3rem)'}}
              >
                {SITE_CONFIG.tagline}
              </h1>
              <p className="mt-5 text-base leading-relaxed text-slate-600">
                Aquaflow Plumbing &amp; Maintenance was established to raise the standard of
                everyday plumbing trade work—combining licensed mechanical competence with punctual
                scheduling, transparent written pricing, and lasting craftsmanship.
              </p>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Whether responding to a burst residential riser at midnight or modernizing
                multi-story commercial booster plants, our crews approach every assignment with
                non-invasive diagnostics and commercial-grade components built to outlast our
                warranty.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button variant="aqua" size="lg" onClick={() => onNavigate('/contact')}>
                  Book a Service Visit
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex h-12 items-center gap-2 rounded-md border border-slate-300 bg-white px-5 text-sm font-semibold text-[#0B1F3A] hover:bg-[#F7F7F5] transition-colors whitespace-nowrap shrink-0 tabular-nums"
                >
                  <Phone className="h-4 w-4 text-[#0369A1]" aria-hidden="true" />
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-72 sm:h-96 lg:h-full min-h-[360px] w-full overflow-hidden rounded-lg border border-slate-200 bg-[#0B1F3A]">
                <SafeImage
                  src="/src/assets/images/about_team_engineering_1797003414171.jpg"
                  alt="Two licensed Aquaflow plumbing engineers reviewing piping blueprints and pressure gauges on site"
                  fallbackTitle="Aquaflow Engineering Team"
                  className="h-full w-full object-cover object-[center_20%]"
                />
              </div>
            </div>
          </div>

          {/* Quantified Track Record Strip */}
          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 border border-slate-200 rounded-lg bg-[#F7F7F5] divide-y lg:divide-y-0 divide-x divide-slate-200">
            <div className="p-6">
              <p className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A] tabular-nums">
                12+ Years
              </p>
              <p className="mt-1 text-xs sm:text-sm text-slate-600">
                Licensed residential &amp; commercial trade experience
              </p>
            </div>
            <div className="p-6">
              <p className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A] tabular-nums">
                4,800+
              </p>
              <p className="mt-1 text-xs sm:text-sm text-slate-600">
                Completed repairs, installations, and maintenance inspections
              </p>
            </div>
            <div className="p-6">
              <p className="font-display text-2xl sm:text-3xl font-bold text-[#0369A1] tabular-nums">
                &lt; 60 Min
              </p>
              <p className="mt-1 text-xs sm:text-sm text-slate-600">
                Target emergency dispatch arrival within metro districts
              </p>
            </div>
            <div className="p-6">
              <p className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A] tabular-nums">
                12 Months
              </p>
              <p className="mt-1 text-xs sm:text-sm text-slate-600">
                Written workmanship warranty on all repairs and fit-outs
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Who We Serve & Client Solutions */}
      <section className="bg-[#F7F7F5] border-b border-slate-200 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#0369A1]">Who We Serve</p>
            <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
              Tailored Plumbing Support for Every Property Type
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
              Different clients face different plumbing risks. We tailor dispatch speed,
              documentation, and scheduling around how you operate your property.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-6">
              <div>
                <div className="flex items-center gap-2.5 text-[#0369A1]">
                  <Home className="h-5 w-5" aria-hidden="true" />
                  <span className="text-xs font-semibold">Homeowners &amp; Estates</span>
                </div>
                <h3 className="mt-3 font-display text-xl font-bold text-[#0B1F3A]">
                  Residential Care &amp; Renovations
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Fast leak repairs, water heater upgrades, clogged drains, and precision bathroom
                  or kitchen rough-ins—delivered with boot covers, clean drop cloths, and upfront
                  flat-rate pricing.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => onNavigate('/contact', `service=${encodeURIComponent('Bathroom Plumbing')}`)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0369A1] hover:text-[#0B1F3A] cursor-pointer"
                >
                  Request Residential Visit
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-6">
              <div>
                <div className="flex items-center gap-2.5 text-[#0369A1]">
                  <Briefcase className="h-5 w-5" aria-hidden="true" />
                  <span className="text-xs font-semibold">Property &amp; Real Estate Managers</span>
                </div>
                <h3 className="mt-3 font-display text-xl font-bold text-[#0B1F3A]">
                  Portfolio Dispatch &amp; Turnovers
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Direct tenant coordination, pre-sale CCTV sewer inspections, itemized digital
                  work orders, and rapid make-ready plumbing repairs across single rentals and
                  multi-unit buildings.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => onNavigate('/contact', `service=${encodeURIComponent('Plumbing Maintenance')}`)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0369A1] hover:text-[#0B1F3A] cursor-pointer"
                >
                  Set Up Property Account
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-6">
              <div>
                <div className="flex items-center gap-2.5 text-[#0369A1]">
                  <Building2 className="h-5 w-5" aria-hidden="true" />
                  <span className="text-xs font-semibold">Commercial &amp; Facility Directors</span>
                </div>
                <h3 className="mt-3 font-display text-xl font-bold text-[#0B1F3A]">
                  Mechanical &amp; Preventative Upkeep
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Booster pump stations, RPZ backflow testing, grease-stack hydro-jetting, and
                  after-hours riser shutdowns engineered to keep commercial tenants open and
                  compliant.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => onNavigate('/contact', `service=${encodeURIComponent('Commercial Plumbing')}`)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0369A1] hover:text-[#0B1F3A] cursor-pointer"
                >
                  Request Commercial Proposal
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Professional Approach */}
      <section className="bg-white border-b border-slate-200 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#0369A1]">Our Professional Approach</p>
            <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
              Methodical Execution From Inspection to Handover
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
              Every service call follows a structured engineering workflow designed to eliminate
              guesswork and prevent recurring faults.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-lg border border-slate-200 bg-[#F7F7F5] p-6">
              <p className="font-mono text-xs font-medium text-[#0369A1]">01. DIAGNOSIS</p>
              <h3 className="mt-2 font-display text-lg font-bold text-[#0B1F3A]">
                Non-Invasive Assessment
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                We measure static and dynamic system pressure, inspect drain lines via CCTV when
                needed, and locate concealed leaks acoustically before recommending any structural
                access.
              </p>
            </div>

            <div className="rounded-lg border border-slate-200 bg-[#F7F7F5] p-6">
              <p className="font-mono text-xs font-medium text-[#0369A1]">02. EXECUTION</p>
              <h3 className="mt-2 font-display text-lg font-bold text-[#0B1F3A]">
                Code-Compliant Installation
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                Repairs and rough-ins use heavy-pattern brass valves, Type L copper, or certified
                PEX-A assemblies installed with proper pipe gradients, dielectric isolation, and
                clean bracketing.
              </p>
            </div>

            <div className="rounded-lg border border-slate-200 bg-[#F7F7F5] p-6">
              <p className="font-mono text-xs font-medium text-[#0369A1]">03. VERIFICATION</p>
              <h3 className="mt-2 font-display text-lg font-bold text-[#0B1F3A]">
                Pressure Test &amp; Handover
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                Before closing a job, we hydrostatic-test every joint, label new isolation valves,
                clear the workspace, and walk the client or site supervisor through the completed
                system.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Commitment to Quality & Customer Service Philosophy */}
      <section className="bg-[#F7F7F5] border-b border-slate-200 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-lg border border-slate-200 bg-[#0B1F3A]">
                <SafeImage
                  src="/src/assets/images/service_commercial_plant_1797003414208.jpg"
                  alt="Commercial mechanical plant room demonstrating Aquaflow piping alignment and labeling standards"
                  fallbackTitle="Commercial Workmanship"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div>
                <p className="text-xs font-semibold text-[#0369A1]">
                  Quality &amp; Customer Service Philosophy
                </p>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1F3A]">
                  Respect for Your Property, Budget, and Schedule
                </h2>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
                  Technical skill means little if a contractor arrives late, leaves drywall dust on
                  furnishings, or surprises property owners with unclear billing. Our service
                  guarantee rests on four commitments:
                </p>
              </div>

              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#0369A1] mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-display text-sm font-bold text-[#0B1F3A]">
                      Transparent Written Scopes
                    </p>
                    <p className="text-sm text-slate-600">
                      Every non-emergency repair or replacement receives a clear breakdown of labor,
                      components, and warranty terms before any work begins.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#0369A1] mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-display text-sm font-bold text-[#0B1F3A]">
                      Protected Living &amp; Working Spaces
                    </p>
                    <p className="text-sm text-slate-600">
                      Technicians wear protective boot covers, deploy drop cloths, and isolate wet
                      work zones so tenants and families stay undisturbed.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#0369A1] mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-display text-sm font-bold text-[#0B1F3A]">
                      Honest Repair-vs-Replace Guidance
                    </p>
                    <p className="text-sm text-slate-600">
                      We distinguish transparently between targeted repairs that safely extend
                      equipment life and replacements that stop chronic failures.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#0369A1] mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-display text-sm font-bold text-[#0B1F3A]">
                      Direct Accountability After Handover
                    </p>
                    <p className="text-sm text-slate-600">
                      If anything connected to our workmanship requires adjustment during your
                      12-month coverage period, we prioritize returning to resolve it.
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Safety, Workmanship Standards & Guarantee */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rounded-lg border border-slate-200 bg-[#F7F7F5] p-7 space-y-4">
              <div className="flex items-center gap-2.5 text-[#0369A1]">
                <HardHat className="h-5 w-5" aria-hidden="true" />
                <span className="text-xs font-semibold">Safety &amp; Code Compliance</span>
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0B1F3A]">
                Rigorous Field Safety Standards
              </h2>
              <p className="text-sm leading-relaxed text-slate-600">
                Water heaters, pressurized gas lines, backflow assemblies, and confined mechanical
                rooms demand disciplined safety procedures. Our teams enforce lockout/tagout
                isolation, lead-free potable solder compliance, thermal scald-limit testing, and
                full commercial general liability coverage on every job site.
              </p>
              <div className="pt-2 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-slate-700">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-[#0369A1]" aria-hidden="true" />
                  Licensed Master &amp; Journeyman Plumbers
                </span>
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-[#0369A1]" aria-hidden="true" />
                  RPZ Backflow Certified
                </span>
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 bg-[#F7F7F5] p-7 space-y-4">
              <div className="flex items-center gap-2.5 text-[#0369A1]">
                <Award className="h-5 w-5" aria-hidden="true" />
                <span className="text-xs font-semibold">Buyer Peace of Mind</span>
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0B1F3A]">
                Protected From Estimate to Completion
              </h2>
              <p className="text-sm leading-relaxed text-slate-600">
                Every customer receives documented pressure-test confirmation, manufacturer
                warranty registration details for installed equipment, and straightforward
                invoice records ready for homeowners, insurers, or HOA boards.
              </p>
              <div className="pt-2 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-slate-700">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#0369A1]" aria-hidden="true" />
                  12-Month Workmanship Warranty
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#0369A1]" aria-hidden="true" />
                  Full Liability Coverage
                </span>
              </div>
            </div>
          </div>

          {/* Conversion CTA Strip */}
          <div className="rounded-lg bg-[#0B1F3A] text-white p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#7DD3FC]">Ready to Book?</p>
              <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-white">
                Schedule a Licensed Aquaflow Plumber Today
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-300">
                Book online with optional issue photos, call our dispatch desk directly, or message
                us on WhatsApp for rapid scheduling.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <Button variant="aqua" size="lg" onClick={() => onNavigate('/contact')}>
                Request a Service
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-md border border-[#38BDF8]/40 bg-[#132D52] px-5 text-sm font-semibold text-white hover:bg-[#1E3F6E] transition-colors whitespace-nowrap shrink-0"
              >
                <MessageSquare className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
