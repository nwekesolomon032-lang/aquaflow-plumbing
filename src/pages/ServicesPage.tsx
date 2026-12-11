import * as React from 'react';
import {ArrowRight, CheckCircle2, Search} from 'lucide-react';
import type {PageRoute} from '@/src/config/site';
import {SERVICES_LIST, type ServiceFilterGroup} from '@/src/data/services';
import {Button} from '@/src/components/ui/button';
import {Input} from '@/src/components/ui/input';
import {SafeImage} from '@/src/components/ui/SafeImage';
import {TechnicalSchematic} from '@/src/components/TechnicalSchematic';

interface ServicesPageProps {
  onNavigate: (route: PageRoute, query?: string) => void;
  initialFilter?: ServiceFilterGroup;
}

const FILTER_OPTIONS: {value: ServiceFilterGroup; label: string}[] = [
  {value: 'all', label: 'All Services'},
  {value: 'urgent', label: 'Urgent & Diagnostics'},
  {value: 'residential', label: 'Residential'},
  {value: 'commercial', label: 'Commercial & Maintenance'},
];

export function ServicesPage({onNavigate, initialFilter = 'all'}: ServicesPageProps) {
  const [activeFilter, setActiveFilter] = React.useState<ServiceFilterGroup>(initialFilter);
  const [searchQuery, setSearchQuery] = React.useState('');

  React.useEffect(() => {
    setActiveFilter(initialFilter);
  }, [initialFilter]);

  const filteredServices = React.useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SERVICES_LIST.filter((service) => {
      const matchesGroup = activeFilter === 'all' || service.filterGroup === activeFilter;
      const matchesQuery =
        !q ||
        service.title.toLowerCase().includes(q) ||
        service.shortSummary.toLowerCase().includes(q) ||
        service.description.toLowerCase().includes(q);
      return matchesGroup && matchesQuery;
    });
  }, [activeFilter, searchQuery]);

  return (
    <div>
      {/* Page Header & Filter Bar */}
      <section className="bg-white border-b border-slate-200 py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#0369A1]">Plumbing &amp; Maintenance Scope</p>
            <h1
              className="mt-3 font-display font-bold tracking-tight text-[#0B1F3A] leading-[1.12]"
              style={{fontSize: 'clamp(2rem, 3.6vw, 3rem)'}}
            >
              Specialized Residential &amp; Commercial Plumbing Services
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Every service is executed by licensed technicians using commercial-grade brass,
              copper, and PEX assemblies—backed by transparent scope approvals and pressure-tested
              commissioning.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div className="mt-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-6 border-t border-slate-200">
            <div
              role="group"
              aria-label="Filter plumbing services"
              className="flex flex-wrap items-center gap-1.5 rounded-md bg-[#F7F7F5] p-1.5 border border-slate-200"
            >
              {FILTER_OPTIONS.map((option) => {
                const active = activeFilter === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setActiveFilter(option.value)}
                    aria-pressed={active}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#0B1F3A] text-white'
                        : 'text-slate-600 hover:text-[#0B1F3A] hover:bg-white/70'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <Input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search services..."
                aria-label="Search plumbing services"
                className="pl-9"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="bg-[#F7F7F5] py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
          {filteredServices.length === 0 ? (
            <div className="rounded-lg border border-slate-200 bg-white p-10 text-center space-y-4">
              <p className="font-display text-lg font-bold text-[#0B1F3A]">
                No matching services found
              </p>
              <p className="text-sm text-slate-600">
                Try clearing your search term or switching back to all services.
              </p>
              <Button
                variant="outline"
                onClick={() => {
                  setActiveFilter('all');
                  setSearchQuery('');
                }}
              >
                Reset Filters
              </Button>
            </div>
          ) : (
            filteredServices.map((service, idx) => {
              const mediaFirst = idx % 2 === 1;
              return (
                <article
                  key={service.id}
                  id={service.id}
                  className="overflow-hidden rounded-lg border border-slate-200 bg-white"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                    {/* Visual Column */}
                    <div
                      className={`lg:col-span-5 ${
                        mediaFirst ? 'lg:order-2' : 'lg:order-1'
                      } min-h-[260px] bg-[#0B1F3A]`}
                    >
                      {service.image ? (
                        <SafeImage
                          src={service.image}
                          alt={service.imageAlt || service.title}
                          fallbackTitle={service.title}
                        />
                      ) : (
                        <TechnicalSchematic
                          kind={service.schematic || 'pipe-manifold'}
                          title={service.title}
                          className="h-full w-full min-h-[260px]"
                        />
                      )}
                    </div>

                    {/* Details Column */}
                    <div
                      className={`lg:col-span-7 ${
                        mediaFirst ? 'lg:order-1' : 'lg:order-2'
                      } p-6 sm:p-8 lg:p-10 flex flex-col justify-between`}
                    >
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                          <span className="font-semibold text-[#0369A1]">
                            {service.categoryLabel}
                          </span>
                          <span className="tabular-nums">{service.responseStandard}</span>
                        </div>

                        <h2 className="mt-2.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1F3A]">
                          {service.number}. {service.title}
                        </h2>

                        <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
                          {service.description}
                        </p>

                        <div className="mt-6">
                          <h3 className="font-display text-xs font-bold tracking-wide text-[#0B1F3A]">
                            Customer Benefits
                          </h3>
                          <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-700">
                            {service.benefits.map((benefit, bIdx) => (
                              <li key={bIdx} className="flex items-start gap-2">
                                <CheckCircle2
                                  className="h-4 w-4 shrink-0 text-[#0369A1] mt-0.5"
                                  aria-hidden="true"
                                />
                                <span>{benefit}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                        <span className="text-xs text-slate-500">
                          Residential &amp; Commercial Scheduling Available
                        </span>
                        <Button
                          variant="aqua"
                          onClick={() =>
                            onNavigate('/contact', `service=${encodeURIComponent(service.title)}`)
                          }
                        >
                          Request {service.title}
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </section>
    </div>
  );
}
