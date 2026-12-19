export const MACHINERY_CATEGORIES = [
  {
    id: 'processing',
    label: 'Processing & Recycling Machinery',
    range: '01–18',
    summary:
      'Primary dismantling, shredding, separation, thermal, cable-stripping, lighting, and material recovery units across the e-waste line.',
  },
  {
    id: 'pollution-control',
    label: 'Pollution Control Equipment',
    range: '19–25',
    summary:
      'Multi-stage dry and wet air-pollution control equipment engineered to capture particulate dust, process fumes, and exhaust gases.',
  },
  {
    id: 'effluent-treatment',
    label: 'Effluent Treatment Equipment',
    range: '26–28',
    summary:
      'Wastewater treatment, sludge dewatering, and thermal volume-reduction systems supporting responsible water management.',
  },
  {
    id: 'weighing',
    label: 'Weighing Equipment',
    range: '29–30',
    summary:
      'Vehicle-scale weighbridges and industrial platform scales for tracking incoming waste, processed streams, and recovered fractions.',
  },
];

export const MACHINERY_ITEMS = [
  // Processing & Recycling Machinery (01–18)
  {
    number: '01',
    category: 'processing',
    name: 'Dismantling Tables with Suction Hoods',
    image: '/images/machinery/01-dismantling-tables.jpg',
    alt: 'Industrial metal dismantling workbenches fitted with overhead suction hoods and extraction ducts',
    description:
      'Workstations fitted with overhead suction hoods and extraction ducts for safe manual dismantling and sorting of electronic waste.',
  },
  {
    number: '02',
    category: 'processing',
    name: 'Shredder',
    image: '/images/machinery/02-shredder.jpg',
    alt: 'Heavy-duty industrial twin-shaft e-waste shredding machine with wide feeding hopper and enclosed cutting chamber',
    description:
      'Heavy-duty enclosed cutting machine with a feeding hopper that reduces discarded electronic waste into smaller, uniform pieces.',
  },
  {
    number: '03',
    category: 'processing',
    name: 'Magnetic Separator',
    image: null,
    plannedImage: '/images/machinery/03-magnetic-separator.jpg',
    alt: 'Industrial overband magnetic separation conveyor with suspended magnetic unit and steel frame',
    description:
      'Industrial conveyor with an overhead magnetic unit that automatically separates ferrous metals such as iron and steel streams.',
  },
  {
    number: '04',
    category: 'processing',
    name: 'Density Separator',
    image: '/images/machinery/04-density-separator.jpg',
    alt: 'Industrial enclosed density separation machine with feeding hopper and airflow separation chambers',
    description:
      'Enclosed separation machine with feeding and airflow chambers that sorts shredded materials based on density differences.',
  },
  {
    number: '05',
    category: 'processing',
    name: 'Vibrating Screen',
    image: '/images/machinery/05-vibrating-screen.jpg',
    alt: 'Heavy-duty industrial vibrating screening machine with perforated stainless-steel mesh deck and isolation springs',
    description:
      'Heavy-duty vibrating machine with perforated metal decks that classifies shredded electronic waste particles according to size.',
  },
  {
    number: '06',
    category: 'processing',
    name: 'Eddy Current Separator',
    image: '/images/machinery/06-eddy-current-separator.jpg',
    alt: 'Industrial eddy current separator conveyor with rotating magnetic rotor drum and dual discharge chutes',
    description:
      'Separation conveyor with a rotating magnetic rotor that repels and separates non-ferrous metals such as aluminium from debris.',
  },
  {
    number: '07',
    category: 'processing',
    name: 'Conveyor and Sorting Conveyor',
    image: '/images/machinery/07-sorting-conveyor.jpg',
    alt: 'Industrial flat-belt sorting conveyor with metal frame, rollers, and side sorting stations',
    description:
      'Belt conveyor systems with steel frames and sorting stations that transport electronic waste between stages for manual inspection.',
  },
  {
    number: '08',
    category: 'processing',
    name: 'Compressor Cutting Machine',
    image: null,
    plannedImage: '/images/machinery/08-compressor-cutter.jpg',
    alt: 'Enclosed industrial refrigeration compressor shell cutting and dismantling machine with clamping fixture',
    description:
      'Enclosed industrial cutting machine built to safely open and dismantle discarded refrigeration compressors for material recovery.',
  },
  {
    number: '09',
    category: 'processing',
    name: 'Refrigerant Gas Recovery System',
    image: null,
    plannedImage: '/images/machinery/09-refrigerant-recovery.jpg',
    alt: 'Mobile industrial refrigerant gas recovery workstation with cylinders, hoses, gauges, and control panel',
    description:
      'Dedicated workstation with cylinders, hoses, gauges, and controls designed to safely recover refrigerant gases from discarded cooling equipment.',
  },
  {
    number: '10',
    category: 'processing',
    name: 'Compressor Oil Recovery System',
    image: '/images/machinery/10-oil-recovery.jpg',
    alt: 'Industrial compressor oil recovery skid with collection tanks, stainless piping, valves, and instruments',
    description:
      'Closed oil-draining setup with collection tanks, piping, valves, and instruments used to collect and recover compressor oil.',
  },
  {
    number: '11',
    category: 'processing',
    name: 'CRT Cutting Machine',
    image: '/images/machinery/11-crt-cutting-machine.jpg',
    alt: 'Enclosed industrial cathode-ray tube glass cutting workstation with safety shielding doors',
    description:
      'Enclosed glass-cutting workstation with safety guarding designed for controlled separation and processing of discarded cathode-ray tube displays.',
  },
  {
    number: '12',
    category: 'processing',
    name: 'Component Removing Machine (CRM)',
    image: '/images/machinery/12-component-removing-machine.jpg',
    alt: 'Industrial electronic component removing machine with enclosed heating chamber and fume extraction hood',
    description:
      'Enclosed workstation using controlled heating and fume extraction to assist in removing electronic components from discarded circuit boards.',
  },
  {
    number: '13',
    category: 'processing',
    name: 'Baling Machine / Compactor / Hydraulic Press',
    image: '/images/machinery/13-baling-machine.jpg',
    alt: 'Heavy-duty vertical industrial hydraulic baling press with compression chamber and control cabinet',
    description:
      'Heavy-duty vertical hydraulic press with a compression chamber that compacts sorted recyclable materials into dense bales.',
  },
  {
    number: '14',
    category: 'processing',
    name: 'Degaussing Machine / Data Wiping Machine / Hard Disk Drive Breakers',
    image: null,
    plannedImage: '/images/machinery/14-hdd-destruction-degausser.jpg',
    alt: 'Industrial mechanical hard disk drive breaker press paired with enclosed electromagnetic degausser unit',
    description:
      'Enclosed industrial destruction and degaussing equipment designed for secure data sanitization or physical destruction of discarded storage media drives.',
  },
  {
    number: '15',
    category: 'processing',
    name: 'Furnace / Smelting Furnace',
    image: null,
    plannedImage: '/images/machinery/15-smelting-furnace.jpg',
    alt: 'Thermally insulated industrial metal smelting furnace with safety cage enclosure and loading arrangement',
    description:
      'Thermally insulated industrial metal-processing furnace with loading controls and safety enclosure for metal melting and refining operations.',
  },
  {
    number: '16',
    category: 'processing',
    name: 'Precious Metal Recovery System',
    image: '/images/machinery/16-precious-metal-recovery.jpg',
    alt: 'Skid-mounted industrial precious metal recovery system with enclosed reaction vessels, tanks, and piping',
    description:
      'Enclosed vessel, piping, tank, and extraction system used in specialized chemical processes for recovering valuable precious metals.',
  },
  {
    number: '17',
    category: 'processing',
    name: 'Wire Stripper / Wire Cutter / Wire Peeling Machine',
    image: null,
    plannedImage: '/images/machinery/17-wire-stripper.jpg',
    alt: 'Industrial electric cable wire stripping machine with feeding rollers, cutting blades, and discharge chute',
    description:
      'Industrial cable-stripping machine with feeding rollers and rotary cutters that removes insulation to recover copper and aluminium conductors cleanly.',
  },
  {
    number: '18',
    category: 'processing',
    name: 'Tube Light / CFL Recycling Machine',
    image: '/images/machinery/18-cfl-recycling-machine.jpg',
    alt: 'Enclosed industrial fluorescent tube and CFL lamp recycling system with dust extraction and residue drums',
    description:
      'Dedicated enclosed system with feeding inlets, dust extraction, and residue drums that processes fluorescent lamps while controlling mercury dust.',
  },

  // Pollution Control Equipment (19–25)
  {
    number: '19',
    category: 'pollution-control',
    name: 'Multi Cyclone Separator',
    image: null,
    plannedImage: '/images/machinery/19-multi-cyclone-separator.jpg',
    alt: 'Industrial multi-cyclone separator with multiple vertical conical cyclone chambers on steel frame',
    description:
      'Vertical multi-chamber cyclone dust separation unit that uses centrifugal airflow to remove coarser particles from exhaust air.',
  },
  {
    number: '20',
    category: 'pollution-control',
    name: 'Bag Filter',
    image: null,
    plannedImage: '/images/machinery/20-bag-filter.jpg',
    alt: 'Industrial baghouse dust collector with multiple filter compartments and lower collection hoppers',
    description:
      'Industrial baghouse dust collector with multiple filter compartments and lower hoppers that captures fine airborne dust particles.',
  },
  {
    number: '21',
    category: 'pollution-control',
    name: 'Fume Hoods with Bag Dust Collectors',
    image: null,
    plannedImage: '/images/machinery/21-fume-hoods-bag-collector.jpg',
    alt: 'Industrial overhead extraction fume hoods connected by steel ducting to a bag dust collector',
    description:
      'Overhead extraction hoods linked through ducting to bag dust collectors to capture and retain process-generated fumes and dust.',
  },
  {
    number: '22',
    category: 'pollution-control',
    name: 'Alkali Scrubber',
    image: null,
    plannedImage: '/images/machinery/22-alkali-scrubber.jpg',
    alt: 'Industrial vertical wet alkali scrubber tower with liquid circulation piping, pumps, and control box',
    description:
      'Vertical wet scrubber tower with circulation pipes, pumps, and controls that treats exhaust gases using alkaline solution.',
  },
  {
    number: '23',
    category: 'pollution-control',
    name: 'Activated Carbon Filters',
    image: null,
    plannedImage: '/images/machinery/23-activated-carbon-filters.jpg',
    alt: 'Pair of industrial cylindrical activated carbon filtration vessels with flanged duct connections',
    description:
      'Enclosed filtration vessels filled with activated carbon and duct connections to adsorb selected gaseous pollutants and odours.',
  },
  {
    number: '24',
    category: 'pollution-control',
    name: 'UV Light Oxygen Catalyst',
    image: null,
    plannedImage: '/images/machinery/24-uv-oxygen-catalyst.jpg',
    alt: 'Enclosed industrial UV light oxygen catalyst air treatment chamber with ventilation duct collars',
    description:
      'Enclosed industrial air treatment unit combining ultraviolet chambers and ventilation connections to oxidize and treat exhaust streams.',
  },
  {
    number: '25',
    category: 'pollution-control',
    name: 'Wet Electrostatic Precipitator',
    image: null,
    plannedImage: '/images/machinery/25-wet-esp.jpg',
    alt: 'Industrial wet electrostatic precipitator with vertical treatment chambers, wash piping, and electrical cabinet',
    description:
      'Vertical wet electrostatic treatment chamber with piping and electrical controls that removes fine particulate matter and aerosols.',
  },

  // Effluent Treatment Equipment (26–28)
  {
    number: '26',
    category: 'effluent-treatment',
    name: 'Effluent Treatment Plant (ETP)',
    image: null,
    plannedImage: '/images/machinery/26-etp-plant.jpg',
    alt: 'Skid-mounted industrial effluent treatment plant with tanks, filtration columns, pumps, and piping',
    description:
      'Integrated wastewater facility with tanks, pumps, piping, filtration units, and controls to treat effluent before reuse or discharge.',
  },
  {
    number: '27',
    category: 'effluent-treatment',
    name: 'Sludge Drying Bed',
    image: null,
    plannedImage: '/images/machinery/27-sludge-drying-bed.jpg',
    alt: 'Industrial concrete sludge drying bed with drainage bed layers and collection basin',
    description:
      'Concrete-based drying bed with drainage layers and collection area supporting controlled moisture removal from treatment sludge.',
  },
  {
    number: '28',
    category: 'effluent-treatment',
    name: 'Evaporator',
    image: '/images/machinery/28-evaporator.jpg',
    alt: 'Industrial stainless-steel wastewater evaporator system with vapor vessels, heat exchanger, and pumps',
    description:
      'Stainless-steel evaporation system with heat exchangers, pumps, and control instruments that reduces industrial wastewater volume through evaporation.',
  },

  // Weighing Equipment (29–30)
  {
    number: '29',
    category: 'weighing',
    name: 'Weighing Bridge',
    image: null,
    plannedImage: '/images/machinery/29-weighing-bridge.jpg',
    alt: 'Industrial steel truck weighbridge platform with access ramps and digital indicator terminal',
    description:
      'Heavy-duty platform scale installed at the facility entrance with a digital indicator to weigh incoming and outgoing vehicles.',
  },
  {
    number: '30',
    category: 'weighing',
    name: 'Weighing Machines / Equipment',
    image: null,
    plannedImage: '/images/machinery/30-weighing-machines.jpg',
    alt: 'Industrial digital floor platform scale paired with stainless-steel precision bench scale',
    description:
      'Industrial digital platform scales and precision balances used to measure incoming waste, processed streams, and recyclable fractions.',
  },
];
