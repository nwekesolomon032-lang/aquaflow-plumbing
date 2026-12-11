export type ServiceFilterGroup = 'all' | 'urgent' | 'residential' | 'commercial';

export type SchematicKind =
  | 'emergency-isolation'
  | 'pipe-manifold'
  | 'drain-jetting'
  | 'leak-acoustic'
  | 'maintenance-audit';

export interface PlumbingService {
  id: string;
  number: string;
  title: string;
  categoryLabel: string;
  filterGroup: Exclude<ServiceFilterGroup, 'all'>;
  shortSummary: string;
  description: string;
  benefits: string[];
  responseStandard: string;
  image?: string;
  imageAlt?: string;
  schematic?: SchematicKind;
}

export const SERVICES_LIST: PlumbingService[] = [
  {
    id: 'emergency-plumbing',
    number: '01',
    title: 'Emergency Plumbing',
    categoryLabel: 'Urgent Response · Residential & Commercial',
    filterGroup: 'urgent',
    shortSummary:
      'Rapid burst-pipe isolation, active leak containment, and urgent drainage restoration dispatched 24/7.',
    description:
      'Water damage escalates within minutes. Our on-call master plumbers arrive in stocked service vehicles equipped to isolate main risers, replace failed pressure valves, clear severe sewage backups, and restore safe water supply without makeshift temporary patches.',
    benefits: [
      'Priority dispatch with under 60-minute target arrival in metro service zones',
      'Full pressure-tested repairs completed on the first visit whenever parts allow',
      'Upfront scope explanation before non-critical restoration work begins',
      'Moisture-aware containment to protect cabinetry, flooring, and electrical panels',
    ],
    responseStandard: '24/7 Dispatch · Target < 60 Min',
    image: '/src/assets/images/service_emergency_repair_1797004612057.jpg',
    imageAlt: 'Uniformed Aquaflow technician turning a heavy brass main shutoff valve during an emergency callout',
  },
  {
    id: 'pipe-repairs-replacement',
    number: '02',
    title: 'Pipe Repairs and Replacement',
    categoryLabel: 'Infrastructure · Copper, PEX & Brass',
    filterGroup: 'residential',
    shortSummary:
      'Targeted pipe repair and full whole-building repiping for corroded galvanized, pinhole-prone copper, or failing polybutylene lines.',
    description:
      'Recurring drops in water pressure, rust-colored fixtures, or pinhole leaks signal aging distribution piping. We execute surgical section repairs as well as staged whole-home and multi-unit repiping using Type L copper or commercial-grade PEX-A manifolds with minimal wall disruption.',
    benefits: [
      'Eliminates recurring pinhole leaks, low flow rates, and discolored water',
      'Clean wall access planning with labeled shutoff manifolds per wet zone',
      'Hydrostatic pressure verification across every new joint before wall closure',
      'Compliant dielectric isolation between dissimilar metals to stop galvanic corrosion',
    ],
    responseStandard: 'Same-Week Scheduling · 12-Month Workmanship Warranty',
    image: '/src/assets/images/service_pipe_replacement_1797004612537.jpg',
    imageAlt: 'Newly installed Type L copper water supply piping and PEX-A manifold lines with brass ball valves',
    schematic: 'pipe-manifold',
  },
  {
    id: 'bathroom-plumbing',
    number: '03',
    title: 'Bathroom Plumbing',
    categoryLabel: 'Fixtures & Renovations · Residential & Hospitality',
    filterGroup: 'residential',
    shortSummary:
      'Complete rough-in pipework, concealed thermostatic valves, wall-hung toilets, and waterproofing-ready drainage for modern bathrooms.',
    description:
      'Modern bathrooms rely on hidden precision behind finished stone and tile. We work alongside homeowners, architects, and builders to rough-in concealed mixer bodies, linear shower drains, pressure-balanced valves, and freestanding tubs with exact depth tolerances.',
    benefits: [
      'Precision rough-in alignment for wall-mounted taps and concealed cisterns',
      'Thermostatic scald protection and balanced pressure across dual shower outlets',
      'Quiet, properly vented waste gradients that prevent gurgling and odors',
      'Leak-tested pan membranes and fixture trim-out without scratching finished surfaces',
    ],
    responseStandard: 'Consultation & Site Survey Available',
    image: '/src/assets/images/service_bathroom_fixtures_1797003413409.jpg',
    imageAlt: 'Newly finished modern bathroom with brushed nickel thermostatic shower controls and floating oak vanity',
  },
  {
    id: 'kitchen-plumbing',
    number: '04',
    title: 'Kitchen Plumbing',
    categoryLabel: 'Residential Fit-Outs · Culinary & Filtration',
    filterGroup: 'residential',
    shortSummary:
      'Undermount sink drainage, dishwasher and ice-maker supply lines, pot fillers, grease traps, and under-counter water filtration.',
    description:
      'From residential kitchen remodels to heavy-use prep sinks, we install organized under-cabinet manifolds with quarter-turn isolation valves, multi-stage drinking water filtration, garbage disposals, and compliant air-gap drainage that keep cabinetry dry and accessible.',
    benefits: [
      'Clean under-sink layout maximizing usable cabinet storage space',
      'Individual quarter-turn shutoff valves for faucet, dishwasher, and ice line',
      'Multi-stage carbon and sediment filtration integrated directly to dedicated taps',
      'Proper P-trap geometry and slope to prevent slow sink drainage and grease buildup',
    ],
    responseStandard: '1-Day Standard Retrofit Installation',
    image: '/src/assets/images/project_kitchen_pipework_1797003415557.jpg',
    imageAlt: 'Modern kitchen cabinet showing precision copper manifold and three-stage water filtration system',
  },
  {
    id: 'drain-cleaning-unblocking',
    number: '05',
    title: 'Drain Cleaning and Unblocking',
    categoryLabel: 'Diagnostics & Flow Restoration',
    filterGroup: 'urgent',
    shortSummary:
      'High-pressure hydro-jetting, mechanical rooter clearing, and HD CCTV sewer camera inspections to resolve stubborn blockages.',
    description:
      'Chemical drain cleaners corrode traps and rarely clear the root cause. We diagnose slow or backed-up lines using fiber-optic CCTV cameras, then scour grease scale, mineral buildup, and root intrusions cleanly back to the municipal main using calibrated hydro-jetting.',
    benefits: [
      'Recorded CCTV sewer inspection pinpointing cracks, bellies, or root entry',
      '360-degree hydro-jetting clears full pipe diameter rather than punching a temporary hole',
      'Safe for residential cast iron, PVC, clay, and commercial grease stacks',
      'Actionable condition report for property buyers, managers, and insurance claims',
    ],
    responseStandard: 'Same-Day Drain Clearing · Video Report Included',
    schematic: 'drain-jetting',
  },
  {
    id: 'water-heater-installation',
    number: '06',
    title: 'Water Heater Installation',
    categoryLabel: 'Hot Water Systems · Tankless, Storage & Heat Pump',
    filterGroup: 'residential',
    shortSummary:
      'Sizing, replacement, and commissioning of high-efficiency tankless condensing units, commercial storage tanks, and recirculation loops.',
    description:
      'We calculate peak simultaneous hot water demand before recommending a unit—never undersizing or overselling. Installations include seismic strapping, thermal expansion tanks, drip pans with drain routing, scale-prevention filtration, and combustion/venting verification.',
    benefits: [
      'Accurate BTU and flow-rate sizing so simultaneous showers never run cold',
      'Clean copper and brass isolation valving with dedicated flush ports for servicing',
      'Code-compliant pressure relief discharge, expansion tank, and condensate neutralization',
      'Safe removal and responsible recycling of decommissioned old tanks',
    ],
    responseStandard: 'Same-Day Replacement on Standard Models',
    image: '/src/assets/images/service_water_heater_system_1797003415012.jpg',
    imageAlt: 'High-efficiency tankless water heater installed with neat copper risers, brass valves, and expansion tank',
  },
  {
    id: 'leak-detection',
    number: '07',
    title: 'Leak Detection',
    categoryLabel: 'Non-Invasive Diagnostics',
    filterGroup: 'urgent',
    shortSummary:
      'Acoustic, thermal imaging, and tracer-gas pinpointing of hidden slab, wall, and underground main leaks without destructive exploratory demolition.',
    description:
      'Unexplained spikes in utility bills, warm floor tiles, or musty drywall indicate hidden water loss. Our technicians combine digital acoustic listening, infrared thermography, and pressure-decay testing to pinpoint leaks within centimeters before cutting a single access point.',
    benefits: [
      'Non-destructive testing protects finished hardwood, tile, and concrete slabs',
      'Pinpoints pressurized hot/cold lines, radiant floor loops, and main service feeds',
      'Detailed photographic and thermal diagnostic summary for property documentation',
      'Immediate repair pathway provided as soon as the source is isolated',
    ],
    responseStandard: 'Non-Invasive Pinpoint Accuracy',
    image: '/src/assets/images/service_leak_detection_1797004612272.jpg',
    imageAlt: 'Plumbing diagnostic specialist using an infrared thermal camera and acoustic leak sensor on an interior wall',
    schematic: 'leak-acoustic',
  },
  {
    id: 'commercial-plumbing',
    number: '08',
    title: 'Commercial Plumbing',
    categoryLabel: 'Multi-Unit, Hospitality, Retail & Industrial',
    filterGroup: 'commercial',
    shortSummary:
      'Booster pump stations, backflow prevention testing, grease interceptors, restroom banks, and multi-story riser upgrades.',
    description:
      'Commercial properties require minimal downtime, strict health-code adherence, and clear coordination with facility teams. Aquaflow handles domestic water booster skids, RPZ backflow certifications, commercial kitchen waste systems, and off-hours tenant fit-outs.',
    benefits: [
      'Scheduled after-hours or phased shutoffs to avoid disrupting tenants and patrons',
      'Certified backflow prevention testing and municipal compliance filings',
      'Heavy-duty brass, stainless steel, and copper installations rated for continuous duty',
      'Direct communication with property managers, engineers, and site supervisors',
    ],
    responseStandard: 'Dedicated Commercial Account Desk',
    image: '/src/assets/images/service_commercial_plant_1797003414208.jpg',
    imageAlt: 'Commercial mechanical room with twin stainless booster pumps and insulated copper risers',
  },
  {
    id: 'plumbing-maintenance',
    number: '09',
    title: 'Plumbing Maintenance',
    categoryLabel: 'Preventative Contracts · Facilities & Estates',
    filterGroup: 'commercial',
    shortSummary:
      'Scheduled multi-point inspections, valve exercising, water heater descaling, drain jetting, and asset condition logs.',
    description:
      'Reactive emergency callouts cost far more than planned maintenance. Our tailored annual and quarterly maintenance programs keep HOA buildings, office complexes, restaurants, and large residences operating reliably with predictable annual budgeting.',
    benefits: [
      'Planned quarterly or semi-annual inspections of valves, PRVs, pumps, and heaters',
      'Prevents catastrophic water damage through early seal, hose, and anode replacement',
      'Digital maintenance logs documenting asset condition for compliance and insurance',
      'Priority emergency response SLA included for contracted commercial properties',
    ],
    responseStandard: 'Quarterly & Annual Service Agreements',
    schematic: 'maintenance-audit',
  },
];
