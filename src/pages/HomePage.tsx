import * as React from 'react';
import {
  ArrowRight,
  Phone,
  ShieldCheck,
  Clock,
  CheckCircle2,
  MessageSquare,
  FileCheck2,
  Wrench,
} from 'lucide-react';
import {SITE_CONFIG, buildWhatsAppUrl, type PageRoute} from '@/src/config/site';
import {SERVICES_LIST} from '@/src/data/services';
import {PORTFOLIO_PROJECTS, type PortfolioProject} from '@/src/data/projects';
import {TESTIMONIALS} from '@/src/data/testimonials';
import {HOME_FAQS} from '@/src/data/faqs';
import {Button} from '@/src/components/ui/button';
import {Accordion} from '@/src/components/ui/accordion';
import {SafeImage} from '@/src/components/ui/SafeImage';
import {ProjectDetailModal} from '@/src/components/ProjectDetailModal';

interface HomePageProps {
  onNavigate: (route: PageRoute, query?: string) => void;
}

export function HomePage({onNavigate}: HomePageProps) {
  const [selectedProject, setSelectedProject] = React.useState<PortfolioProject | null>(null);

  const featuredServices = [
    SERVICES_LIST[0], // Emergency Plumbing
    SERVICES_LIST[1], // Pipe Repairs & Replacement
    SERVICES_LIST[2], // Bathroom Plumbing
    SERVICES_LIST[5], // Water Heater Installation
    SERVICES_LIST[6], // Leak Detection
    SERVICES_LIST[7], // Commercial Plumbing
  ];

  const featuredProjects = PORTFOLIO_PROJECTS.slice(0, 3);

  return (
    <div>
      {/* 1. HERO SECTION — Full-Width Clear Visual with Directional Text Scrim & Wave Edge */}
      <section className="relative w-full overflow-hidden bg-[#071426]">
        {/* Full-Width Unmuted Photograph */}
        <div className="absolute inset-0">
          <SafeImage
            src="/src/assets/images/hero_plumber_modern_1797003412878.jpg"
            alt="Licensed master plumber from Aquaflow Plumbing calibrating a modern copper and brass manifold"
            fallbackTitle="Aquaflow Master Plumbing"
            className="h-full w-full object-cover object-[72%_20%] lg:object-[center_18%]"
          />
          {/* Focused Left-Side Gradient Scrim to Keep Plumber & Room Clear */}
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#071426]/85 via-[#0B1F3A]/45 via-50% to-transparent"
            aria-hidden="true"
          />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-20 pb-28 sm:pt-24 sm:pb-32 lg:pt-28 lg:pb-36 min-h-[560px] sm:min-h-[620px] lg:min-h-[660px] flex items-center">
          <div className="max-w-xl">
            <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#7DD3FC] drop-shadow-xs">
              {SITE_CONFIG.companyName} <span aria-hidden="true">·</span> {SITE_CONFIG.tagline}
            </p>

            <h1
              className="mt-4 font-display font-bold tracking-tight text-white leading-[1.08] drop-shadow-sm"
              style={{fontSize: 'clamp(2.25rem, 4.2vw, 3.65rem)'}}
            >
              Plumbing Problems? We Deliver Solutions That Last.
            </h1>

            <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-100 max-w-lg drop-shadow-xs">
              From emergency repairs to complete plumbing installations, our experienced team
              delivers dependable plumbing solutions for homes and businesses.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button variant="aqua" size="lg" onClick={() => onNavigate('/contact')}>
                Request a Service
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => onNavigate('/services')}
                className="border-white/50 bg-[#0B1F3A]/55 text-white hover:bg-[#0B1F3A]/80 hover:border-white/75 backdrop-blur-[3px]"
              >
                Explore Our Services
              </Button>
            </div>

            <div className="mt-8 pt-5 border-t border-white/25 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-100">
              <span>Residential &amp; Commercial Specialists</span>
              <span aria-hidden="true">·</span>
              <span>{SITE_CONFIG.emergencyHours}</span>
            </div>
          </div>
        </div>

        {/* Wavy Bottom Transition Divider */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 overflow-hidden leading-none"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 1440 96"
            preserveAspectRatio="none"
            className="block h-12 sm:h-16 lg:h-20 w-full"
          >
            <path
              d="M0,48 C240,96 480,96 720,56 C960,16 1200,16 1440,56 L1440,96 L0,96 Z"
              fill="#FFFFFF"
            />
          </svg>
        </div>
      </section>

      {/* Trust Indicators Strip (Full-Width Row Below Hero) */}
      <section className="bg-white border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-4 pb-10 sm:pt-6 sm:pb-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-slate-200 rounded-lg bg-[#F7F7F5] divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
            <div className="p-5 sm:p-6">
              <div className="flex items-center gap-2.5 text-[#0369A1]">
                <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="text-xs font-semibold">Rapid Dispatch</span>
              </div>
              <p className="mt-2 font-display text-lg font-bold text-[#0B1F3A] tabular-nums">
                24/7 Emergency Cover
              </p>
              <p className="mt-1 text-xs text-slate-600">
                Target under 60-minute arrival across metro zones
              </p>
            </div>

            <div className="p-5 sm:p-6">
              <div className="flex items-center gap-2.5 text-[#0369A1]">
                <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="text-xs font-semibold">Licensed &amp; Insured</span>
              </div>
              <p className="mt-2 font-display text-lg font-bold text-[#0B1F3A]">
                Certified Technicians
              </p>
              <p className="mt-1 text-xs text-slate-600">
                Code-compliant residential and commercial specialists
              </p>
            </div>

            <div className="p-5 sm:p-6">
              <div className="flex items-center gap-2.5 text-[#0369A1]">
                <FileCheck2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="text-xs font-semibold">Clear Estimates</span>
              </div>
              <p className="mt-2 font-display text-lg font-bold text-[#0B1F3A]">
                Upfront Fixed Scope
              </p>
              <p className="mt-1 text-xs text-slate-600">
                Written scope approval before non-emergency repairs start
              </p>
            </div>

            <div className="p-5 sm:p-6">
              <div className="flex items-center gap-2.5 text-[#0369A1]">
                <Wrench className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="text-xs font-semibold">Workmanship Guarantee</span>
              </div>
              <p className="mt-2 font-display text-lg font-bold text-[#0B1F3A] tabular-nums">
                12-Month Warranty
              </p>
              <p className="mt-1 text-xs text-slate-600">
                Hydrostatic pressure-tested joints and clean handover
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. OVERVIEW OF PLUMBING SERVICES */}
      <section className="bg-[#F7F7F5] py-16 sm:py-20 border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#0369A1]">Core Capabilities</p>
              <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
                Complete Plumbing &amp; Maintenance Coverage
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
                Whether resolving an urgent leak at home or managing mechanical risers across a
                commercial portfolio, every crew brings stocked parts and diagnostic tooling.
              </p>
            </div>
            <Button variant="outline" onClick={() => onNavigate('/services')}>
              View All 9 Services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredServices.map((service) => (
              <article
                key={service.id}
                className="flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white transition-colors hover:border-slate-300"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#0B1F3A]">
                  <SafeImage
                    src={service.image || ''}
                    alt={service.imageAlt || service.title}
                    fallbackTitle={service.title}
                    className="h-full w-full object-cover object-[center_20%] transition-transform duration-300 hover:scale-[1.02]"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-3 text-xs text-slate-500">
                      <span className="font-mono font-medium text-[#0369A1]">{service.number}.</span>
                      <span className="truncate">{service.categoryLabel}</span>
                    </div>
                    <h3 className="mt-2.5 font-display text-xl font-bold text-[#0B1F3A]">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {service.shortSummary}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                    <span className="text-xs font-medium text-slate-500">
                      {service.responseStandard}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate('/contact', `service=${encodeURIComponent(service.title)}`)
                      }
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0369A1] hover:text-[#0B1F3A] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Book Service
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 2B. ABOUT AQUAFLOW SHOWCASE */}
      <section className="bg-white py-16 sm:py-20 border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6">
              <div className="h-72 sm:h-96 lg:h-full min-h-[360px] w-full overflow-hidden rounded-lg border border-slate-200 bg-[#0B1F3A]">
                <SafeImage
                  src="/src/assets/images/about_team_engineering_1797003414171.jpg"
                  alt="Licensed Aquaflow plumbing engineers reviewing mechanical piping blueprints and pressure gauges"
                  fallbackTitle="Aquaflow Engineering Team"
                  className="h-full w-full object-cover object-[center_20%]"
                />
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <div>
                <p className="text-xs font-semibold text-[#0369A1]">
                  About {SITE_CONFIG.companyName}
                </p>
                <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
                  Established Plumbing Craftsmanship Built for Long-Term Reliability
                </h2>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600">
                  We built Aquaflow around a simple standard: arrive on time, diagnose the true
                  root cause, quote clearly in writing, and leave every property dry, safe, and
                  spotless. Our licensed master plumbers serve homeowners, property managers,
                  commercial buildings, and facility teams across every plumbing discipline.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-4 border-y border-slate-200 py-5">
                <div>
                  <p className="font-display text-2xl font-bold text-[#0B1F3A] tabular-nums">12+</p>
                  <p className="mt-0.5 text-xs text-slate-600">Years Field Experience</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-[#0B1F3A] tabular-nums">
                    4,800+
                  </p>
                  <p className="mt-0.5 text-xs text-slate-600">Completed Projects</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-[#0369A1] tabular-nums">
                    12 Mo
                  </p>
                  <p className="mt-0.5 text-xs text-slate-600">Workmanship Warranty</p>
                </div>
              </div>

              <ul className="space-y-2.5 text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0369A1] mt-0.5" aria-hidden="true" />
                  <span>Licensed, insured, and background-checked residential &amp; commercial technicians</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0369A1] mt-0.5" aria-hidden="true" />
                  <span>Written fixed-scope estimates before any non-emergency repair begins</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0369A1] mt-0.5" aria-hidden="true" />
                  <span>Dedicated residential booking and commercial maintenance accounts</span>
                </li>
              </ul>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Button variant="aqua" size="lg" onClick={() => onNavigate('/contact')}>
                  Book a Licensed Plumber
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button variant="outline" size="lg" onClick={() => onNavigate('/about')}>
                  Full Company Profile
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. WHY CUSTOMERS CHOOSE AQUAFLOW */}
      <section className="bg-[#F7F7F5] py-16 sm:py-20 border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-semibold text-[#0369A1]">Why Property Owners Choose Us</p>
              <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
                Built on Punctuality, Clean Workmanship, and Verified Fixes
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                Homeowners, facility directors, and real estate managers rely on Aquaflow because we
                treat building infrastructure with care—protecting finished interiors and eliminating
                repeat callbacks.
              </p>

              <div className="pt-2">
                <Button variant="primary" onClick={() => onNavigate('/about')}>
                  Read About Our Standards
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="rounded-lg border border-slate-200 bg-white p-6">
                <p className="font-mono text-xs font-medium text-[#0369A1]">01. DIAGNOSTIC RIGOR</p>
                <h3 className="mt-2 font-display text-lg font-bold text-[#0B1F3A]">
                  Root-Cause Inspection First
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Acoustic sensors, thermal cameras, and fiber-optic sewer scopes pinpoint issues
                  before invasive cutting begins.
                </p>
              </div>

              <div className="rounded-lg border border-slate-200 bg-white p-6">
                <p className="font-mono text-xs font-medium text-[#0369A1]">02. COMMERCIAL GRADE</p>
                <h3 className="mt-2 font-display text-lg font-bold text-[#0B1F3A]">
                  Long-Life Valves &amp; Piping
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  We install heavy-pattern brass ball valves, Type L copper, and certified PEX-A
                  assemblies instead of brittle builder-grade parts.
                </p>
              </div>

              <div className="rounded-lg border border-slate-200 bg-white p-6">
                <p className="font-mono text-xs font-medium text-[#0369A1]">03. SITE PROTECTION</p>
                <h3 className="mt-2 font-display text-lg font-bold text-[#0B1F3A]">
                  Spotless Interior Handover
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Floor runners, dust containment, and full pressure testing ensure every room is
                  left clean, dry, and verified.
                </p>
              </div>

              <div className="rounded-lg border border-slate-200 bg-white p-6">
                <p className="font-mono text-xs font-medium text-[#0369A1]">04. ACCOUNTABILITY</p>
                <h3 className="mt-2 font-display text-lg font-bold text-[#0B1F3A]">
                  Direct Dispatch Communication
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Confirmed arrival windows, itemized documentation for property managers, and live
                  telephone or WhatsApp access.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FEATURED PLUMBING PROJECTS */}
      <section className="bg-white py-16 sm:py-20 border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#0369A1]">Sample Portfolio Case Studies</p>
              <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
                Featured Residential &amp; Commercial Projects
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
                Explore representative demonstration projects detailing real plumbing challenges,
                engineering solutions, and measured operational outcomes.
              </p>
            </div>
            <Button variant="outline" onClick={() => onNavigate('/projects')}>
              View Full Portfolio
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredProjects.map((project) => (
              <article
                key={project.id}
                className="flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-[#F7F7F5] transition-colors hover:border-slate-300"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#0B1F3A]">
                  <SafeImage
                    src={project.primaryImage}
                    alt={project.primaryImageAlt}
                    fallbackTitle={project.title}
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-xs font-medium text-[#0369A1]">
                      {project.category} <span aria-hidden="true">·</span> {project.timeframe}
                    </p>
                    <h3 className="mt-2 font-display text-lg font-bold text-[#0B1F3A]">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {project.overview}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs text-slate-500">Sample Case Study</span>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0369A1] hover:text-[#0B1F3A] cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Inspect Details
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. EMERGENCY PLUMBING CTA */}
      <section className="bg-[#0B1F3A] text-white py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#7DD3FC]">
                24/7 Urgent Dispatch <span aria-hidden="true">·</span> Burst Pipes, Active Leaks &amp;
                Sewer Backups
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Need an Emergency Plumber On Site Today?
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-300">
                Speak directly with our duty dispatcher for immediate valve-isolation guidance while
                our nearest technician is en route.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <Button
                variant="aqua"
                size="lg"
                onClick={() =>
                  onNavigate('/contact', `service=${encodeURIComponent('Emergency Plumbing')}`)
                }
              >
                Request Emergency Dispatch
              </Button>
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex h-12 items-center gap-2 rounded-md border border-[#38BDF8]/40 bg-[#132D52] px-5 text-sm font-semibold text-white hover:bg-[#1E3F6E] transition-colors whitespace-nowrap shrink-0 tabular-nums"
              >
                <Phone className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                {SITE_CONFIG.emergencyPhoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CUSTOMER TESTIMONIALS */}
      <section className="bg-white py-16 sm:py-20 border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#0369A1]">Client Feedback</p>
            <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
              Trusted by Homeowners and Facility Managers
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((item) => (
              <figure
                key={item.id}
                className="flex flex-col justify-between rounded-lg border border-slate-200 bg-[#F7F7F5] p-6"
              >
                <blockquote className="text-sm leading-relaxed text-slate-700">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 pt-4 border-t border-slate-200">
                  <p className="font-display text-sm font-bold text-[#0B1F3A]">
                    {item.authorName}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-600">
                    {item.role} <span aria-hidden="true">·</span> {item.organization}
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#0369A1]">{item.serviceContext}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FREQUENTLY ASKED QUESTIONS */}
      <section className="bg-[#F7F7F5] py-16 sm:py-20 border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            <div className="lg:col-span-4 space-y-4">
              <p className="text-xs font-semibold text-[#0369A1]">Common Questions</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1F3A]">
                Frequently Asked Questions
              </h2>
              <p className="text-sm leading-relaxed text-slate-600">
                Clear answers about response times, upfront pricing, trade licensing, and
                commercial maintenance agreements.
              </p>
              <div className="pt-2">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0369A1] hover:text-[#0B1F3A] transition-colors"
                >
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  Ask us directly on WhatsApp
                </a>
              </div>
            </div>

            <div className="lg:col-span-8">
              <Accordion items={HOME_FAQS} defaultOpenId="faq-1" />
            </div>
          </div>
        </div>
      </section>

      {/* 8. FINAL BOOKING CTA */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-lg border border-slate-200 bg-[#F7F7F5] p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold text-[#0369A1]">Schedule Your Appointment</p>
              <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
                Ready for Dependable Plumbing Work Done Right?
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                Submit a service request with photos of your plumbing issue or book a site survey
                for upcoming residential or commercial works.
              </p>
              <ul className="pt-2 flex flex-wrap gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-700">
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#0369A1]" aria-hidden="true" />
                  Upfront written estimates
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#0369A1]" aria-hidden="true" />
                  Residential &amp; commercial coverage
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#0369A1]" aria-hidden="true" />
                  12-month workmanship warranty
                </li>
              </ul>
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
                className="inline-flex h-12 items-center gap-2 rounded-md border border-slate-300 bg-white px-5 text-sm font-semibold text-[#0B1F3A] hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
              >
                <MessageSquare className="h-4 w-4 text-[#0369A1]" aria-hidden="true" />
                WhatsApp Inquiry
              </a>
            </div>
          </div>
        </div>
      </section>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onRequestService={(serviceName) =>
          onNavigate('/contact', `service=${encodeURIComponent(serviceName)}`)
        }
      />
    </div>
  );
}
