import * as React from 'react';
import {ArrowRight, CheckCircle2} from 'lucide-react';
import type {PageRoute} from '@/src/config/site';
import {
  PORTFOLIO_PROJECTS,
  PROJECT_CATEGORIES,
  type PortfolioProject,
  type ProjectCategory,
} from '@/src/data/projects';
import {Button} from '@/src/components/ui/button';
import {SafeImage} from '@/src/components/ui/SafeImage';
import {ProjectDetailModal} from '@/src/components/ProjectDetailModal';

interface ProjectsPageProps {
  onNavigate: (route: PageRoute, query?: string) => void;
}

export function ProjectsPage({onNavigate}: ProjectsPageProps) {
  const [selectedCategory, setSelectedCategory] = React.useState<ProjectCategory>('All');
  const [activeProject, setActiveProject] = React.useState<PortfolioProject | null>(null);

  const visibleProjects = React.useMemo(() => {
    if (selectedCategory === 'All') return PORTFOLIO_PROJECTS;
    return PORTFOLIO_PROJECTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div>
      {/* Header & Category Filter */}
      <section className="bg-white border-b border-slate-200 py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#0369A1]">
              Sample Portfolio &amp; Technical Case Studies
            </p>
            <h1
              className="mt-3 font-display font-bold tracking-tight text-[#0B1F3A] leading-[1.12]"
              style={{fontSize: 'clamp(2rem, 3.6vw, 3rem)'}}
            >
              Representative Plumbing Projects &amp; System Installations
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              These sample portfolio case studies illustrate how Aquaflow scopes, engineers, and
              commissions residential, commercial, and preventative maintenance assignments. Select
              any project to inspect full technical details, challenges, and system schematics.
            </p>
          </div>

          {/* 6 Category Filters + All */}
          <div className="mt-10 pt-6 border-t border-slate-200">
            <div
              role="group"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center gap-2"
            >
              {PROJECT_CATEGORIES.map((category) => {
                const isSelected = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    aria-pressed={isSelected}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isSelected
                        ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                        : 'bg-[#F7F7F5] text-slate-700 border-slate-200 hover:bg-white hover:border-slate-300 hover:text-[#0B1F3A]'
                    }`}
                  >
                    {category === 'All' ? 'All Categories' : category}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Project Grid */}
      <section className="bg-[#F7F7F5] py-14 sm:py-16 border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleProjects.map((project) => (
              <article
                key={project.id}
                className="flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white transition-colors hover:border-slate-300"
              >
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className="aspect-[4/3] w-full overflow-hidden bg-[#0B1F3A] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0369A1]"
                  aria-label={`Inspect project details for ${project.title}`}
                >
                  <SafeImage
                    src={project.primaryImage}
                    alt={project.primaryImageAlt}
                    fallbackTitle={project.title}
                    className="transition-transform duration-300 hover:scale-[1.02]"
                  />
                </button>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-xs font-medium text-[#0369A1]">
                      {project.category} <span aria-hidden="true">·</span> {project.timeframe}
                    </p>
                    <h2 className="mt-2 font-display text-xl font-bold text-[#0B1F3A]">
                      {project.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {project.overview}
                    </p>

                    <div className="mt-4 pt-4 border-t border-slate-100">
                      <p className="text-xs font-semibold text-[#0B1F3A]">Key Outcome</p>
                      <p className="mt-1 flex items-start gap-2 text-xs text-slate-600">
                        <CheckCircle2
                          className="h-3.5 w-3.5 shrink-0 text-[#0369A1] mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{project.results[0]}</span>
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs text-slate-500">Sample Case Study</span>
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0369A1] hover:text-[#0B1F3A] cursor-pointer whitespace-nowrap shrink-0"
                    >
                      View Case Study
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio CTA */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-bold text-[#0B1F3A]">
              Planning a Renovation, Repipe, or Commercial Upgrade?
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Share your project scope or site photos with our estimating team for a structured
              proposal.
            </p>
          </div>
          <Button
            variant="aqua"
            size="lg"
            onClick={() =>
              onNavigate(
                '/contact',
                `service=${encodeURIComponent('Project Consultation & Site Survey')}`
              )
            }
          >
            Request Project Consultation
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </section>

      <ProjectDetailModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onRequestService={(serviceName) =>
          onNavigate('/contact', `service=${encodeURIComponent(serviceName)}`)
        }
      />
    </div>
  );
}
