export const MACHINERY_CATEGORIES_V2 = [
  {
    id: 'dismantling-mechanical',
    shortLabel: 'Dismantling & Mechanical',
    label: 'A. E-Waste Dismantling & Mechanical Processing',
    range: '01–08',
    summary:
      'Doorstep collection, calibrated weighment, manual suction-hood dismantling, feeding conveyors, shredding, and ferrous/non-ferrous separation.',
  },
  {
    id: 'specialized-processing',
    shortLabel: 'Specialized Processing',
    label: 'B. Specialized E-Waste Processing Equipment',
    range: '09–15',
    summary:
      'Refrigerant gas and compressor oil recovery, CRT display cutting, hydraulic baling, HDD destruction, wire stripping, and CFL recycling systems.',
  },
  {
    id: 'pollution-control',
    shortLabel: 'Air Pollution Control',
    label: 'C. Environmental Protection & Air Pollution Control Infrastructure',
    range: '16–18',
    summary:
      'Multi-stage cyclone dust separation, bag-filter particulate filtration, and GPCB-compliant exhaust emission stacks with monitoring ports.',
  },
];

export const MACHINERY_ITEMS_V2 = [
  // A. E-Waste Dismantling & Mechanical Processing (01–08)
  {
    number: '01',
    category: 'dismantling-mechanical',
    name: 'Doorstep Collection & Calibrated Weighment',
    image: '/images/machinery-v2/01-doorstep-collection-weighment.jpg',
    alt: 'ECOSAVE RECYCLERS truck and crew performing doorstep e-waste pickup and digital weighment on an industrial platform scale',
    description:
      'We collect electronic waste from industries, IT offices, and PIBOs within 24–48 hours with calibrated digital weighment and four-copy Form-6 manifests.',
    purpose:
      'Compliant doorstep collection, calibrated digital weighment, and chain-of-custody documentation for industrial and corporate e-waste consignments.',
    workingProcess: [
      'Doorstep pickup scheduled from industries, IT offices, and PIBOs within 24–48 hours.',
      'Consignments are weighed on calibrated electronic weighing scales or weighbridge.',
      'Every movement is documented with a four-copy Form-6 E-Waste Manifest.',
    ],
    recoveryNote: 'Ensures verifiable weights and statutory audit readiness from pickup to plant inward.',
    recoveryLabel: 'Compliance & Documentation',
  },
  {
    number: '02',
    category: 'dismantling-mechanical',
    name: 'Dismantling Tables with Suction Hoods',
    image: '/images/machinery-v2/02-dismantling-tables-suction-hoods.jpg',
    alt: 'Manual e-waste dismantling table with overhead green suction hoods, PPE station, and segregated bins for PCBs, cables, plastics, and metals',
    description:
      'Safe manual dismantling workstations fitted with overhead suction hoods connected to the plant dust collection and air pollution control system.',
    purpose: 'Safe manual dismantling of electrical and electronic equipment.',
    workingProcess: [
      'Incoming electronic equipment is placed on dismantling tables.',
      'Equipment is opened using suitable dismantling tools.',
      'PCBs, cables, metal parts, plastic housings, and other components are separated.',
      'Dust and fumes generated during the process are captured through suction hoods.',
    ],
    recoveryNote: 'Separate collection of electronic components, ferrous metals, non-ferrous metals, cables, and plastics.',
    recoveryLabel: 'Material Recovery',
    environmentNote: 'Suction hoods are connected to the designated dust collection and air pollution control system.',
  },
  {
    number: '03',
    category: 'dismantling-mechanical',
    name: 'Industrial Conveyor Belt System',
    image: '/images/machinery-v2/02b-industrial-conveyor-belt-system.jpg',
    alt: 'Orange and blue inclined motor-driven industrial conveyor belt system with control buttons and discharge chute',
    description:
      'Safe and systematic transportation of segregated e-waste materials to the industrial shredder and between screening and separation stages.',
    purpose: 'Safe and systematic transportation of segregated e-waste materials to the Industrial Shredder and other processing machines.',
    workingProcess: [
      'Segregated electronic waste is placed on the conveyor belt.',
      'The motor-driven belt continuously transports materials towards the shredder feeding section.',
      'Materials are transferred in a controlled and organized manner.',
      'Conveyor systems also help move processed materials between different screening and separation stages.',
    ],
    recoveryNote: 'Ensures smooth material feeding, reduces manual handling, and maintains a continuous workflow during e-waste recycling operations.',
    recoveryLabel: 'Material Processing',
    benefits: [
      'Efficient material transportation.',
      'Controlled feeding into the shredder.',
      'Reduced manual material handling.',
      'Improved processing workflow and operational efficiency.',
    ],
  },
  {
    number: '04',
    category: 'dismantling-mechanical',
    name: 'Industrial E-Waste Shredder',
    image: '/images/machinery-v2/03-industrial-ewaste-shredder.jpg',
    alt: 'Blue industrial e-waste shredder with overhead green suction hood, orange feeding conveyor, and discharge chute',
    description:
      'Size reduction of suitable dismantled electronic waste using rotating cutting blades to prepare mixed material for downstream separation.',
    purpose: 'Size reduction of suitable dismantled electronic waste.',
    workingProcess: [
      'Suitable segregated material is fed into the shredder.',
      'Rotating cutting blades break the material into smaller pieces.',
      'Shredded material is transferred for further screening and separation.',
    ],
    recoveryNote: 'Prepares mixed material for subsequent metal and non-metal separation.',
    recoveryLabel: 'Material Recovery',
  },
  {
    number: '05',
    category: 'dismantling-mechanical',
    name: 'Magnetic Separator',
    image: '/images/machinery-v2/04-magnetic-separator.jpg',
    alt: 'Orange and blue magnetic separator conveyor with overhead magnetic unit extracting ferrous metals',
    description:
      'Automated magnetic separation unit that attracts and extracts iron and steel particles from shredded e-waste fractions.',
    purpose: 'Separation of ferrous metals.',
    workingProcess: [
      'Shredded material passes through a magnetic separation unit.',
      'Magnetic force attracts iron and steel particles.',
      'Ferrous materials are separated from non-magnetic fractions.',
    ],
    recoveryNote: 'Iron and steel fractions for further authorized material recovery.',
    recoveryLabel: 'Material Recovery',
  },
  {
    number: '06',
    category: 'dismantling-mechanical',
    name: 'Density Separator',
    image: '/images/machinery-v2/05-density-separator.jpg',
    alt: 'Orange and blue industrial density separator unit with airflow ducting for separating metal-rich and non-metallic fractions',
    description:
      'Airflow-assisted separation unit that sorts pre-processed shredded material into lighter non-metallic and heavier metal-rich fractions.',
    purpose: 'Separation of materials based on density differences.',
    workingProcess: [
      'Pre-processed material enters the separation chamber.',
      'Controlled airflow or the applicable density-separation mechanism separates different material fractions.',
      'Lighter and heavier fractions are collected separately.',
    ],
    recoveryNote: 'Supports separation of metal-rich and non-metallic material fractions.',
    recoveryLabel: 'Material Recovery',
  },
  {
    number: '07',
    category: 'dismantling-mechanical',
    name: 'Eddy Current Separator',
    image: '/images/machinery-v2/06-eddy-current-separator.jpg',
    alt: 'Orange and blue eddy current separator using a rotating magnetic field to separate aluminium and non-ferrous metals',
    description:
      'Rotating magnetic field separator that induces electrical currents to repel aluminium and other conductive non-ferrous metals.',
    purpose: 'Separation of non-ferrous metals.',
    workingProcess: [
      'Pre-separated material passes through the eddy current unit.',
      'A rotating magnetic field induces electrical currents in conductive metals.',
      'These currents generate repulsive forces that separate suitable non-ferrous metals from other material fractions.',
    ],
    recoveryNote: 'Aluminium and other suitable non-ferrous metal fractions.',
    recoveryLabel: 'Material Recovery',
  },
  {
    number: '08',
    category: 'dismantling-mechanical',
    name: 'Compressor Cutting Machine',
    image: '/images/machinery-v2/07-compressor-cutting-machine.jpg',
    alt: 'Enclosed industrial compressor cutting machine connected with yellow ducting to a blue blower and green bag filter',
    description:
      'Controlled cutting and dismantling enclosure for eligible refrigeration compressors after refrigerant and oil recovery.',
    purpose: 'Controlled cutting and dismantling of eligible refrigeration compressors.',
    workingProcess: [
      'Suitable compressors are inspected and prepared.',
      'Refrigerant and oil handling requirements are addressed before opening.',
      'The compressor casing is cut using the designated cutting equipment.',
      'Internal metal and other components are separated.',
    ],
    recoveryNote: 'Steel casing, copper winding, and other recoverable components.',
    recoveryLabel: 'Material Recovery',
    environmentNote:
      'Refrigerant and compressor oil must be managed through the applicable recovery and safe-handling arrangements. Sealed compressors are never opened without completing required precautions.',
  },

  // B. Specialized E-Waste Processing Equipment (09–15)
  {
    number: '09',
    category: 'specialized-processing',
    name: 'Refrigerant Gas Recovery System',
    image: '/images/machinery-v2/08-refrigerant-gas-recovery.jpg',
    alt: 'RG3 portable closed refrigerant gas recovery machine with pressure gauges and inlet/outlet ports',
    description:
      'Closed-loop RG3 portable refrigerant recovery machine used to safely extract refrigerant gases before compressor dismantling.',
    purpose: 'Safe recovery of refrigerant gases from eligible refrigeration equipment.',
    workingProcess: [
      'Refrigerant is recovered using a dedicated closed recovery system before compressor dismantling, preventing uncontrolled release into the atmosphere.',
    ],
    environmentNote: 'Supports safe refrigerant handling and prevents avoidable atmospheric emissions.',
    metaBadge: 'RG3 Portable · OTC Tools',
  },
  {
    number: '10',
    category: 'specialized-processing',
    name: 'Compressor Oil Recovery System',
    image: '/images/machinery-v2/09-compressor-oil-recovery.jpg',
    alt: 'Green enclosed drum compressor oil recovery station with mounted compressor drain frame and control mechanism',
    description:
      'Dedicated collection and draining setup for safely recovering used oil from eligible refrigeration compressors into sealed drums.',
    purpose: 'Collection and recovery of used compressor oil.',
    workingProcess: [
      'Oil is collected separately from eligible refrigeration compressors and stored in suitable containers for authorized management.',
    ],
    environmentNote: 'Prevents oil leakage and improper disposal.',
  },
  {
    number: '11',
    category: 'specialized-processing',
    name: 'CRT Cutting Machine with Control Mechanism',
    image: '/images/machinery-v2/10-crt-cutting-machine.png',
    alt: 'Enclosed light-blue CRT monitor cutting machine with safety viewing window, start/stop controls, and overhead yellow extraction ducting',
    description:
      'Enclosed CRT glass-cutting cabinet with safety controls and connected extraction ducting for controlled display separation.',
    purpose: 'Controlled processing and separation of CRT display units.',
    workingProcess: [
      'CRT units are processed through controlled cutting arrangements to separate the glass and other components.',
    ],
    environmentNote: 'Dust and glass particles require appropriate containment and filtration.',
  },
  {
    number: '12',
    category: 'specialized-processing',
    name: 'Baling Machine / Compactor / Hydraulic Press',
    image: '/images/machinery-v2/11-baling-machine-hydraulic-press.jpg',
    alt: 'Vertical olive-green hydraulic baling machine compacting sorted recyclable electronic scrap into dense bales',
    description:
      'Vertical hydraulic press that compresses eligible segregated recyclable materials into dense bales for safe storage and transport.',
    purpose: 'Compaction of suitable segregated recyclable materials.',
    workingProcess: [
      'Eligible materials are compressed into compact bales for easier storage, handling, and transportation.',
    ],
    recoveryNote: 'Reduces material volume and improves storage efficiency.',
    recoveryLabel: 'Benefit',
  },
  {
    number: '13',
    category: 'specialized-processing',
    name: 'Data Wiping Machine / HDD Breaker',
    image: '/images/machinery-v2/12-hdd-breaker-data-wiping.jpg',
    alt: 'Green mechanical Hard Disk Drive Breaker press with transparent safety enclosure and control switch panel',
    description:
      'Dedicated data sanitization and physical hard-drive destruction equipment for secure disposal of obsolete IT storage media.',
    purpose: 'Secure treatment of data-bearing storage devices.',
    workingProcess: [
      'Depending on the selected system, storage media can be treated by approved data wiping, degaussing, or physical destruction methods.',
    ],
    recoveryNote: 'Supports secure disposal of obsolete IT storage equipment.',
    recoveryLabel: 'Benefit',
  },
  {
    number: '14',
    category: 'specialized-processing',
    name: 'Cable / Wire Stripper, Cutter & Peeling Machine',
    image: '/images/machinery-v2/13-wire-stripper-machine.jpg',
    alt: 'Industrial multi-port wire stripper machine positioned beneath an overhead green suction hood',
    description:
      'Multi-port cable stripping unit positioned under fume extraction to separate copper and aluminium conductors from insulation.',
    purpose: 'Separation of metal conductors from cable insulation.',
    workingProcess: [
      'Suitable cables are fed through a cutting or stripping mechanism to separate the metallic conductor from the outer insulation.',
    ],
    recoveryNote: 'Copper/aluminium conductors and separated insulation.',
    recoveryLabel: 'Material Recovery',
  },
  {
    number: '15',
    category: 'specialized-processing',
    name: 'Tube Light / CFL Recycling Machine',
    image: '/images/machinery-v2/14-cfl-recycling-machine.jpg',
    alt: 'Green drum-mounted CFL recycling machine with angled feed tube and yellow dust extraction duct leading to a blower',
    description:
      'Enclosed fluorescent lamp and CFL processing unit connected to dust and vapour extraction for safe mercury-lamp handling.',
    purpose: 'Controlled processing of discarded fluorescent lamps and CFLs.',
    workingProcess: [
      'Lamps are processed through suitable enclosed arrangements to separate glass, metal, and other components.',
    ],
    environmentNote: 'Special precautions are required for mercury-containing components, dust, and vapour collection.',
  },

  // C. Environmental Protection & Air Pollution Control Infrastructure (16–18)
  {
    number: '16',
    category: 'pollution-control',
    name: 'Multi-Cyclone Dust Separator',
    image: '/images/machinery-v2/15-multi-cyclone-separator.jpg',
    alt: 'Blue baghouse and green multi-cyclone dust separator system connected by overhead yellow ducting and centrifugal blower',
    description:
      'Primary centrifugal dust separation units that capture coarse particulate matter from process exhaust air before downstream filtration.',
    metaBadge: 'Installed: 3 Units',
    purpose: 'Primary separation of coarse dust particles from process exhaust air.',
    workingProcess: [
      'Dust-containing air enters the cyclone chamber.',
      'Circular airflow generates centrifugal force.',
      'Heavier dust particles move towards the chamber walls.',
      'Separated dust falls into the collection section.',
      'Partially cleaned air moves to the next filtration stage.',
    ],
    environmentNote: 'Reduces coarse dust loading on downstream filtration equipment and supports effective air pollution control.',
  },
  {
    number: '17',
    category: 'pollution-control',
    name: 'Industrial Cyclone Separator with Bag Filter System',
    image: '/images/machinery-v2/16-cyclone-bag-filter.jpg',
    alt: 'Green industrial cyclone separator linked to a vertical bag filter collection chamber with yellow exhaust ducts and collection bags',
    description:
      'Fine particulate filtration system combining cyclone pre-separation with filter bags to capture airborne dust from recycling operations.',
    metaBadge: 'Installed: 4 Units',
    purpose: 'Filtration of fine particulate matter from process exhaust air.',
    workingProcess: [
      'Air containing dust passes through filter bags.',
      'Dust particles are retained on the filter media.',
      'Filtered air passes through the outlet.',
      'Collected dust is removed through the designated cleaning and collection arrangement.',
    ],
    environmentNote: 'Helps control fine dust and particulate emissions from recycling processes.',
  },
  {
    number: '18',
    category: 'pollution-control',
    name: 'Industrial Exhaust Chimneys / Process Emission Stacks',
    image: '/images/machinery-v2/17-exhaust-emission-stacks.jpg',
    alt: 'Dual stainless-steel industrial exhaust chimneys with monitoring platform, safety ladder, and emission sampling ports',
    description:
      'Four GPCB-referenced emission stacks discharging treated exhaust air after APCM filtration, within the 120 mg/Nm³ PM limit.',
    metaBadge: 'PM Limit: 120 mg/Nm³',
    purpose: 'Controlled discharge of process exhaust air after treatment through designated Air Pollution Control Measures (APCM).',
    workingProcess: [
      'Dust and process emissions generated during e-waste processing are collected through dedicated suction hoods and ducting.',
      'Collected exhaust air passes through the respective pollution control systems, including Multi-Cyclone Separators, Bag Filters, and Carbon Filters, as specified for each process.',
      'After the applicable treatment, exhaust air is discharged through designated emission stacks.',
      'The stacks provide designated points for environmental emission monitoring and testing.',
    ],
    stackTable: [
      { id: '002', process: 'Dismantling, Shredding & Separation', height: '12 Metres' },
      { id: '003', process: 'CRT Cutting & CFL Recycling', height: '7 Metres' },
      { id: '004', process: 'Wire Stripping', height: '12 Metres' },
      { id: '005', process: 'Compressor Cutting', height: '7 Metres' },
    ],
    environmentNote:
      'As per GPCB CCA, the permissible Particulate Matter (PM) emission limit for the listed process stacks is 120 mg/Nm³.',
  },
];
