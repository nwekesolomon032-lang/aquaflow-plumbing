import * as React from 'react';
import {ArrowRight, CheckCircle2} from 'lucide-react';
import type {PortfolioProject} from '@/src/data/projects';
import {Dialog} from '@/src/components/ui/dialog';
import {Button} from '@/src/components/ui/button';
import {SafeImage} from '@/src/components/ui/SafeImage';
import {TechnicalSchematic} from '@/src/components/TechnicalSchematic';

interface ProjectDetailModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onRequestService: (serviceName: string) => void;
}

export function ProjectDetailModal({
  project,
  onClose,
  onRequestService,
}: ProjectDetailModalProps) {
  const [activeMediaTab, setActiveMediaTab] = React.useState<'photo' | 'schematic'>('photo');

  React.useEffect(() => {
    setActiveMediaTab('photo');
  }, [project?.id]);

  if (!project) return null;

  return (
    <Dialog open={Boolean(project)} onOpenChange={(open) => !open && onClose()} title={project.title}>
      <div className="p-6 sm:p-8 lg:p-10 space-y-8">
        {/* Header Metadata */}
        <div className="pr-10 space-y-2">
          <p className="text-xs font-medium text-[#0369A1]">
            {project.category} <span aria-hidden="true">·</span> {project.locationLabel}{' '}
            <span aria-hidden="true">·</span> {project.timeframe}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1F3A]">
            {project.title}
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-slate-600">{project.overview}</p>
        </div>

        {/* Interactive Gallery Switcher */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-1 rounded-md bg-[#F7F7F5] p-1 border border-slate-200">
              <button
                type="button"
                onClick={() => setActiveMediaTab('photo')}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  activeMediaTab === 'photo'
                    ? 'bg-white text-[#0B1F3A] shadow-xs'
                    : 'text-slate-600 hover:text-[#0B1F3A]'
                }`}
              >
                Site Photography
              </button>
              <button
                type="button"
                onClick={() => setActiveMediaTab('schematic')}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  activeMediaTab === 'schematic'
                    ? 'bg-white text-[#0B1F3A] shadow-xs'
                    : 'text-slate-600 hover:text-[#0B1F3A]'
                }`}
              >
                System Schematic
              </button>
            </div>
            <span className="text-xs text-slate-500">
              {activeMediaTab === 'photo' ? 'Completed site installation' : project.secondaryLabel}
            </span>
          </div>

          <div className="aspect-[16/9] w-full overflow-hidden rounded-lg border border-slate-200 bg-[#0B1F3A]">
            {activeMediaTab === 'photo' ? (
              <SafeImage
                src={project.primaryImage}
                alt={project.primaryImageAlt}
                fallbackTitle={project.title}
              />
            ) : (
              <TechnicalSchematic
                kind={project.secondarySchematic}
                title={project.secondaryLabel}
                className="h-full w-full"
              />
            )}
          </div>
        </div>

        {/* Challenge & Professional Solution */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2">
          <div className="space-y-2">
            <h3 className="font-display text-base font-bold text-[#0B1F3A]">Customer Challenge</h3>
            <p className="text-sm leading-relaxed text-slate-600">{project.challenge}</p>
          </div>
          <div className="space-y-2">
            <h3 className="font-display text-base font-bold text-[#0B1F3A]">
              Professional Solution
            </h3>
            <p className="text-sm leading-relaxed text-slate-600">{project.professionalSolution}</p>
          </div>
        </div>

        {/* Work Completed & Results */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-slate-200 pt-6">
          <div className="space-y-3">
            <h3 className="font-display text-base font-bold text-[#0B1F3A]">Work Completed</h3>
            <ul className="space-y-2.5 text-sm text-slate-700">
              {project.workCompleted.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="font-mono text-xs font-medium text-[#0369A1] mt-0.5 tabular-nums">
                    {String(idx + 1).padStart(2, '0')}.
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="font-display text-base font-bold text-[#0B1F3A]">
              Results &amp; Outcomes
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-700">
              {project.results.map((outcome, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-[#0369A1] mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer Action */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-200 pt-6">
          <p className="text-xs text-slate-500">
            Sample portfolio project demonstrating Aquaflow technical scope and commissioning standards.
          </p>
          <Button
            variant="aqua"
            onClick={() => {
              onClose();
              onRequestService(project.serviceMatch);
            }}
          >
            Request Similar Service
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </Dialog>
  );
}
