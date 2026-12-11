export interface TestimonialItem {
  id: string;
  quote: string;
  authorName: string;
  role: string;
  organization: string;
  serviceContext: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      'A main riser valve failed in our basement suite at 10:30 PM. Aquaflow isolated the line within 45 minutes, replaced the corroded assembly with a full-port brass ball valve, and left the utility room cleaner than they found it.',
    authorName: 'Martin Halvorsen',
    role: 'Homeowner',
    organization: 'Northgate Residence',
    serviceContext: 'Emergency Valve Replacement',
  },
  {
    id: 't2',
    quote:
      'We manage 42 commercial retail units and used to juggle three separate contractors. Since moving our quarterly drain jetting, backflow testing, and emergency coverage to Aquaflow, after-hours disruptions have dropped dramatically.',
    authorName: 'claire_bennett',
    role: 'Senior Facility Manager',
    organization: 'Crestline Property Group',
    serviceContext: 'Commercial Maintenance Contract',
  },
  {
    id: 't3',
    quote:
      'Their rough-in precision during our two-bathroom renovation saved our tile contractor days of adjustment. Every concealed valve was laser-aligned and pressure-tested before walls closed.',
    authorName: 'David & Priya Nair',
    role: 'Property Owners',
    organization: 'Oakridge Townhouse Remodel',
    serviceContext: 'Bathroom & Tankless Water Heater Fit-Out',
  },
].map((item) =>
  item.authorName === 'claire_bennett' ? {...item, authorName: 'Claire Bennett'} : item
);
