import type {SchematicKind} from './services';

export type ProjectCategory =
  | 'All'
  | 'Residential Plumbing'
  | 'Commercial Plumbing'
  | 'Bathroom Installations'
  | 'Pipe Replacement'
  | 'Water System Installations'
  | 'Plumbing Maintenance';

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Residential Plumbing',
  'Commercial Plumbing',
  'Bathroom Installations',
  'Pipe Replacement',
  'Water System Installations',
  'Plumbing Maintenance',
];

export interface PortfolioProject {
  id: string;
  slug: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  locationLabel: string;
  timeframe: string;
  overview: string;
  challenge: string;
  workCompleted: string[];
  professionalSolution: string;
  results: string[];
  primaryImage: string;
  primaryImageAlt: string;
  secondarySchematic: SchematicKind;
  secondaryLabel: string;
  serviceMatch: string;
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'proj-01',
    slug: 'kitchen-filtration-manifold-fitout',
    title: 'Multi-Stage Kitchen Supply & Filtration Manifold Upgrade',
    category: 'Residential Plumbing',
    locationLabel: 'Sample Residential Portfolio · Townhouse Renovation',
    timeframe: 'Completed in 2 Days',
    overview:
      'Full under-counter supply reconfiguration and three-stage potable filtration manifold engineered for a renovated four-story family residence.',
    challenge:
      'The homeowner experienced fluctuating sink pressure, crowded flexible hoses beneath the island, and persistent sediment taste from aging street service lines.',
    workCompleted: [
      'Removed tangled braided supply tees and corroded compression stops',
      'Fabricated wall-mounted copper and brass manifold with pressure gauge and isolation ball valves',
      'Installed 3-stage sediment and catalytic carbon filtration rack with dedicated flow meter',
      'Connected dual-bowl undermount drainage with high-loop dishwasher discharge',
    ],
    professionalSolution:
      'By mounting a stainless steel backplate inside the sink base cabinet and hard-piping rigid Type L copper up to the isolation valves, we eliminated flex-line stress points and left every filter cartridge accessible for five-minute annual swaps.',
    results: [
      'Maintained steady 58 PSI balanced flow across main tap and pot filler',
      'Zero under-sink clutter with full cabinet drawer clearance preserved',
      'Passed 100 PSI static pressure hold test with zero weeping joints',
    ],
    primaryImage: '/src/assets/images/project_kitchen_pipework_1797003415557.jpg',
    primaryImageAlt: 'Precision under-sink copper plumbing manifold and three-stage water filtration installation',
    secondarySchematic: 'pipe-manifold',
    secondaryLabel: 'Zoned Supply & Isolation Schematic',
    serviceMatch: 'Kitchen Plumbing',
  },
  {
    id: 'proj-02',
    slug: 'commercial-booster-plant-upgrade',
    title: 'Twin Stainless Booster Pump & Riser Plant Modernization',
    category: 'Commercial Plumbing',
    locationLabel: 'Sample Commercial Portfolio · 6-Story Office Building',
    timeframe: 'Weekend Phased Shutoff (36 Hours)',
    overview:
      'Replacement of a failing single-pump domestic cold water booster with a duty/standby variable-frequency stainless pump skid and insulated copper headers.',
    challenge:
      'Upper-floor tenants reported sudden pressure drops during peak morning occupancy, while single-point pump failure risked shutting down building restrooms.',
    workCompleted: [
      'Isolated main building supply overnight during scheduled tenant downtime window',
      'Anchored dual variable-speed stainless steel pumps on vibration-isolated concrete plinth',
      'Installed flanged isolation butterfly valves, check valves, and calibrated analog gauges',
      'Labeled and insulated vertical DHW supply and return risers across the mechanical room',
    ],
    professionalSolution:
      'Our commercial crew pre-fabricated the stainless header assembly off-site so final tie-in required minimal water shutdown. Redundant duty/standby staging allows either pump to be serviced while maintaining full building pressure.',
    results: [
      'Consistent 65 PSI delivered to top-floor fixtures throughout peak hours',
      'Zero unplanned tenant downtime during installation weekend',
      'Projected 28% pump energy reduction via variable-frequency pressure modulation',
    ],
    primaryImage: '/src/assets/images/service_commercial_plant_1797003414208.jpg',
    primaryImageAlt: 'Commercial mechanical plant room with twin stainless booster pumps and labeled insulated copper risers',
    secondarySchematic: 'maintenance-audit',
    secondaryLabel: 'Booster Pressure & Valve Tagging Schedule',
    serviceMatch: 'Commercial Plumbing',
  },
  {
    id: 'proj-03',
    slug: 'architectural-master-suite-bathroom',
    title: 'Primary Suite Concealed Valve & Walk-In Wet Room Plumbing',
    category: 'Bathroom Installations',
    locationLabel: 'Sample Residential Portfolio · Contemporary Home',
    timeframe: 'Rough-In (3 Days) + Trim-Out (1 Day)',
    overview:
      'Architectural bathroom rough-in and brushed nickel fixture commissioning featuring a curbless linear shower drain and wall-mounted basin mixer.',
    challenge:
      'Large-format limestone slabs allowed zero tolerance for valve depth errors or uneven drain slopes, and existing joist bays limited standard trap placement.',
    workCompleted: [
      'Laser-leveled concealed thermostatic mixer body to exact finished-tile depth',
      'Installed stainless linear channel drain tied into vented 2-inch waste line',
      'Pressure-tested concealed hot and cold loops behind wallboard prior to waterproofing',
      'Commissioned ceiling-fed rain head, hand shower, and wall-mounted vessel tap',
    ],
    professionalSolution:
      'Coordinating directly with the tiler and site carpenter during framing allowed us to recess blocking flush with structural studs and verify flow balance across both shower outlets before a single stone slab was set.',
    results: [
      'Flush escutcheon plates with zero caulk gaps against limestone tile',
      'Rapid 14 GPM linear drainage clearance eliminating standing shower water',
      'Instant temperature stability across simultaneous basin and shower operation',
    ],
    primaryImage: '/src/assets/images/service_bathroom_fixtures_1797003413409.jpg',
    primaryImageAlt: 'Luxury modern bathroom with concealed brushed nickel thermostatic valve and linear shower drain',
    secondarySchematic: 'leak-acoustic',
    secondaryLabel: 'Concealed Rough-In Pressure Verification Log',
    serviceMatch: 'Bathroom Plumbing',
  },
  {
    id: 'proj-04',
    slug: 'whole-property-manifold-repipe',
    title: 'Zoned Copper-to-PEX-A Whole-Property Repipe & Manifold',
    category: 'Pipe Replacement',
    locationLabel: 'Sample Residential Portfolio · Multi-Bath Residence',
    timeframe: 'Completed in 4 Days',
    overview:
      'Complete replacement of corroded galvanized steel distribution lines with a color-coded home-run PEX-A manifold and brass zone valves.',
    challenge:
      'Four decades of internal pipe tuberculation had cut flow rates in half, triggered frequent rust staining, and caused two concealed ceiling leaks.',
    workCompleted: [
      'Mapped all 14 hot and cold fixture branches across three levels',
      'Installed central brass home-run manifold with individual zone shutoffs and flow meters',
      'Decommissioned legacy galvanized risers while preserving finished plaster wherever possible',
      'Flushed all aerators, calibrated pressure reducing valve, and labeled every circuit',
    ],
    professionalSolution:
      'Using flexible PEX-A home-run lines fed from a central mechanical-room brass manifold reduced hidden behind-wall fittings by more than 75% while giving the homeowner single-point shutoff control for every room.',
    results: [
      'Restored full-volume flow simultaneously across three bathrooms',
      'Eliminated iron sediment discoloration immediately upon commissioning',
      'Reduced future maintenance complexity with labeled zone isolation valves',
    ],
    primaryImage: '/src/assets/images/hero_plumber_modern_1797003412878.jpg',
    primaryImageAlt: 'Master plumber calibrating a home-run brass and PEX water distribution manifold',
    secondarySchematic: 'pipe-manifold',
    secondaryLabel: 'Home-Run Manifold Distribution Architecture',
    serviceMatch: 'Pipe Repairs and Replacement',
  },
  {
    id: 'proj-05',
    slug: 'condensing-tankless-hot-water-plant',
    title: 'High-Efficiency Condensing Tankless Hot Water Installation',
    category: 'Water System Installations',
    locationLabel: 'Sample Residential Portfolio · Utility Room Upgrade',
    timeframe: 'Completed in 1 Day',
    overview:
      'Conversion from an aging 50-gallon atmospheric tank to a wall-hung condensing tankless system with expansion tank and condensate neutralizer.',
    challenge:
      'A growing household routinely ran out of hot water every morning while paying high standby gas losses from a deteriorating basement tank.',
    workCompleted: [
      'Upgraded gas supply sediment trap and pressure gauge to match burner load',
      'Sweated Type L copper supply/return headers with red/blue service isolation valves',
      'Mounted thermal expansion tank, dual temperature gauges, and PVC concentric exhaust',
      'Integrated inline condensate neutralizer routed cleanly to utility wall drain',
    ],
    professionalSolution:
      'We mounted the unit on a dedicated service wall with generous clearance for annual descaling, added integrated flush ports, and balanced recirculation timing so hot water reaches upstairs baths in seconds.',
    results: [
      'Continuous 9.8 GPM hot water capacity for three simultaneous fixtures',
      'Freed 12 sq ft of utility floor space by wall-mounting the system',
      'Up to 32% lower seasonal water-heating fuel consumption',
    ],
    primaryImage: '/src/assets/images/service_water_heater_system_1797003415012.jpg',
    primaryImageAlt: 'Wall-mounted condensing tankless water heater with labeled copper piping and expansion tank',
    secondarySchematic: 'pipe-manifold',
    secondaryLabel: 'DHW Circulation & Expansion Loop Diagram',
    serviceMatch: 'Water Heater Installation',
  },
  {
    id: 'proj-06',
    slug: 'multi-site-preventative-maintenance-program',
    title: 'Annual Preventative Plumbing & Drain Audit Program',
    category: 'Plumbing Maintenance',
    locationLabel: 'Sample Commercial Portfolio · 3-Building Property Group',
    timeframe: 'Ongoing Quarterly Contract',
    overview:
      'Structured preventative inspection, backflow certification, hydro-jet drain maintenance, and valve-exercising program across three mixed-use properties.',
    challenge:
      'Property management faced unpredictable emergency callout invoices from grease-choked floor drains, seized isolation valves, and neglected pressure regulators.',
    workCompleted: [
      'Cataloged 64 critical isolation valves, PRVs, and backflow preventers across all buildings',
      'Established semi-annual kitchen stack hydro-jetting and CCTV verification',
      'Performed quarterly thermal checks on commercial water heaters and circulation pumps',
      'Delivered standardized asset health reports after every scheduled site visit',
    ],
    professionalSolution:
      'Replacing reactive emergency dispatch with scheduled off-peak inspections turned erratic capital surprises into predictable quarterly maintenance cycles and caught two weeping riser valves before tenant ceilings were affected.',
    results: [
      '84% reduction in emergency after-hours plumbing callouts over 12 months',
      '100% on-time municipal backflow compliance filings',
      'Zero water-damage insurance claims across all three managed buildings',
    ],
    primaryImage: '/src/assets/images/about_team_engineering_1797003414171.jpg',
    primaryImageAlt: 'Two Aquaflow plumbing engineers reviewing mechanical schematics and pressure gauges on site',
    secondarySchematic: 'drain-jetting',
    secondaryLabel: 'Preventative Stack Cleaning & Inspection Matrix',
    serviceMatch: 'Plumbing Maintenance',
  },
];
