import * as React from 'react';
import {ChevronDown} from 'lucide-react';
import {cn} from '@/src/lib/utils';

export interface AccordionItemData {
  id: string;
  question: string;
  answer: string;
}

interface AccordionProps {
  items: AccordionItemData[];
  defaultOpenId?: string;
}

export function Accordion({items, defaultOpenId}: AccordionProps) {
  const [openId, setOpenId] = React.useState<string | null>(defaultOpenId ?? items[0]?.id ?? null);

  return (
    <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className="py-1">
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : item.id)}
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${item.id}`}
              className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[#0369A1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0369A1] cursor-pointer"
            >
              <span className="font-display text-base sm:text-lg font-semibold text-[#0B1F3A]">
                {item.question}
              </span>
              <ChevronDown
                className={cn(
                  'h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200',
                  isOpen && 'rotate-180 text-[#0369A1]'
                )}
                aria-hidden="true"
              />
            </button>
            <div
              id={`faq-panel-${item.id}`}
              hidden={!isOpen}
              className="pb-5 pr-8 text-sm sm:text-base leading-relaxed text-slate-600"
            >
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
