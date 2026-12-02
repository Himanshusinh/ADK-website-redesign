// All site content. Product hierarchy: category → sub-category → series/model.
import { seriesExtras } from './series';

export type Table = { title: string; head?: string[]; rows: string[][] };
export type Compare = { title: string; note: string; head: string[]; rows: string[] };
export type Part = { name: string; img: string };

/** Anything with its own page: a category, a sub-category or a single machine. */
export type Node = {
  slug: string;
  name: string;
  title?: string;
  img: string;
  imgs?: string[];
  desc?: string[];
  highlights?: [string, string][];
  /** model/power variants listed as chips (no page of their own) */
  models?: string[];
  lists?: { title: string; items: string[] }[];
  components?: string[];
  tables?: Table[];
  compare?: Compare;
  apps?: string[];
  /** inquiry-only items (spares & consumables) */
  parts?: Part[];
  contact?: { email: string; phone: string };
  /** technical sheet not published yet */
  sheetOnRequest?: boolean;
  /** transparent render of the machine — switches the page to the dark cinematic hero */
  cutout?: string;
  /** full-bleed photo behind the dark hero (used when there is no cutout) */
  heroImg?: string;
  /** 'contain' shows the whole photo without crop/vignette (studio product shots) */
  heroFit?: 'cover' | 'contain';
  /** looping clip shown in place of `heroImg` (which becomes its poster) */
  heroVideo?: string;
  /** feature panels shown under the hero: close-up image + short explanation */
  features?: {
    title: string;
    text?: string;
    img: string;
    /** clip instead of the still; `img` is its poster */
    video?: string;
    /** two clips side by side (e.g. a before/after comparison) */
    videos?: [string, string];
    points?: string[];
    /** figures shown under the text, e.g. [['1.5', 'G', 'Acceleration']] */
    stats?: [value: string, unit: string, label: string][];
    /** 'split' puts the picture beside the text (alternating sides); default is full width */
    layout?: 'split';
    /** image width ÷ height, default 2.35 */
    ratio?: number;
  }[];
  /** tabbed feature carousel: pick a tab, its picture cross-fades in */
  switcher?: { title: string; text: string; img: string }[];
  /** headline figure cut out of a photo, revealed on scroll */
  reveal?: { value: string; label: string; img: string };
  /** cut-part photos; inherited by every product below the node that sets it */
  samples?: string[];
  children?: Node[];
};

export type ItemInfo = { name: string; img: string; href: string | null };

export const company = {
  name: 'ADK Engineering PVT LTD',
  phone: '+91 63526 44186',
  whatsapp: '919227085416',
  email: 'inquiry1@adkeng.com',
  office: ['A - 503, Empire Business Hub,', 'Science City Road,', 'Ahmedabad, Gujarat 380060'],
  factory: [
    'Plot No. – 2 Lane Number -3,',
    'opp. Olad Kalptaru Peper Mill primacies,',
    'opp. Arvind forest gate, Karoli,',
    'Khatraj, Kalol-382722',
  ],
  branches: ['Nagpur', 'Pune', 'Nashik', 'Kolhapur', 'Bhopal', 'Jaipur', 'Surat', 'Mumbai', 'Indore'],
  goal: 'Our goal is to offer broad capabilities, competitive pricing, exceptional quality and outstanding service to each and every customer.',
  logo: '/brand/adk-logo.png',
  catalogue: '/pdf/ADK-CATALOGUE.pdf',
  socials: [
    // public company page — the /admin/dashboard/ URL only works for page admins
    { name: 'LinkedIn', href: 'https://www.linkedin.com/company/85646806/' },
    { name: 'Instagram', href: 'https://www.instagram.com/adk_eng/' },
    { name: 'YouTube', href: 'https://www.youtube.com/@ADKEngineeringSolutions2015' },
    { name: 'X', href: 'https://x.com/adk_engineering' },
  ],
  departments: [
    { title: 'For Inquiry', phones: ['+91 63526 44186'], email: 'inquiry1@adkeng.com' },
    { title: 'For Service', phones: ['+91 95100 41629', '+91 79845 92853'], email: 'service@adkeng.com' },
    { title: 'For Spares', phones: ['+91 92130 14914'], email: 'spares.adk@gmail.com' },
    { title: 'For Consumables', phones: ['+91 63526 43947'], email: 'consumables.adk@gmail.com' },
  ],
} as const;

/** Google Maps embeds shown on the contact page. */
export const maps = [
  {
    kicker: 'Head Office',
    address: 'A - 503, Empire Business Hub, Science City Road, Ahmedabad, Gujarat 380060',
    src: `https://www.google.com/maps?q=${encodeURIComponent('A - 503, Empire Business Hub, Science City Road, Ahmedabad, Gujarat 380060')}&output=embed`,
    link: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('A - 503, Empire Business Hub, Science City Road, Ahmedabad, Gujarat 380060')}`,
  },
  {
    kicker: 'Factory',
    address: 'Plot No. – 2 Lane Number -3, opp. Olad Kalptaru Peper Mill primacies, opp. Arvind forest gate, Karoli, Khatraj, Kalol-382722',
    src: `https://www.google.com/maps?q=${encodeURIComponent('Plot No. 2 Lane Number -3, opp. Arvind forest gate, Karoli, Khatraj, Kalol-382722')}&output=embed`,
    link: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Plot No. 2 Lane Number -3, opp. Arvind forest gate, Karoli, Khatraj, Kalol-382722')}`,
  },
];

export const stats = [
  { value: 16, suffix: '+', label: 'Years Of Experience' },
  { value: 750, suffix: '+', label: 'Happy Customer' },
  { value: 50, suffix: '+', label: 'Team' },
];

/** bump when a photo is replaced under the same filename — busts optimizer/CDN caches */
export const IMG_V = '?v=3';

export const industries = [
  { name: 'Aerospace', img: `/home/industries/aerospace.webp${IMG_V}` },
  { name: 'Agriculture Industry', img: `/home/industries/agriculture-industry.webp${IMG_V}` },
  { name: 'Architecture', img: `/home/industries/architecture.webp${IMG_V}` },
  { name: 'Automobile', img: `/home/industries/automobile.webp${IMG_V}` },
  { name: 'Sheet Metal Work', img: `/home/industries/sheet-metal-work.webp${IMG_V}` },
  { name: 'Steel Furniture', img: `/home/industries/steel-furniture.webp${IMG_V}` },
];

/* ---------- images ---------- */
const IMG = {
  sheetLaser: '/products/thumbs/cnc-fiber-laser-cutting-machines/industrial-pioneer-series/industrial-pioneer-series.webp',
  largeLaser: '/products/thumbs/cnc-fiber-laser-cutting-machines/futuristic-laser-series/futuristic-laser-series.webp',
  exchangeLaser: '/products/thumbs/cnc-fiber-laser-cutting-machines/dual-position-exchange-table/dual-position-exchange-table.webp',
  tubeLaser: '/products/thumbs/cnc-fiber-laser-cutting-machines/professional-tube-cutting-machine/01.webp',
  robotLaser: '/products/thumbs/newly-launched-products/cnc-fiber-laser-cutting-machine-robot.webp',
  cncPressBrake: '/products/thumbs/cnc-nc-press-brake/cnc-press-brake/cnc-press-brake.webp',
  ncPressBrake: '/products/thumbs/cnc-nc-press-brake/nc-press-brake/nc-press-brake.webp',
  handheld: '/products/thumbs/cnc-fiber-laser-welding-machines/01.webp',
  weldSample: '/products/thumbs/cnc-fiber-laser-welding-machines/03.webp',
  weldJoint: '/products/thumbs/cnc-fiber-laser-welding-machines/05.webp',
  cleanSample: '/products/thumbs/cnc-fiber-laser-welding-machines/07.webp',
  cleanSample2: '/products/thumbs/cnc-fiber-laser-welding-machines/08.webp',
  weldRobot: '/products/thumbs/newly-launched-products/3d-fiber-laser-welding-machine-robot.webp',
  gantry: '/products/thumbs/cnc-plasma-cutting-machine/gantry-type/gantry-type.webp',
  tableType: '/products/thumbs/cnc-plasma-cutting-machine/table-type/table-type.webp',
  portable: '/products/thumbs/cnc-plasma-cutting-machine/portable-type/portable-type.webp',
  hBeam: '/products/thumbs/peb-machinery/h-beam/h-beam-welding-machine-ptw.webp',
  sawGantry: '/products/thumbs/peb-machinery/saw-gantry-welding-machine/saw-gantry-welding-machine.webp',
  shear1: '/products/thumbs/shearing-machines/shearing-machines-1.webp',
  shear2: '/products/thumbs/shearing-machines/shearing-machines-2.webp',
  shear3: '/products/thumbs/shearing-machines/shearing-machines-3.webp',
  panel1: '/products/thumbs/panel-bender/panel-bender-1.webp',
  panel2: '/products/thumbs/panel-bender/panel-bender-2.webp',
  panel3: '/products/thumbs/panel-bender/panel-bender-3.webp',
  spares: '/products/thumbs/spares-consumables/consumables.webp',
};

const laserApps = ['Heavy Fabrication', 'Elevators', 'Automobile Industries', 'Chemical Plant Equipments Mfg', 'Road Construction Machinery Mfg', 'Job Work', 'Profile Cutting', 'Control Panel Mfg', 'Food Machinery Mfg', 'Agriculture Machinery Mfg', 'Steel Furniture', 'Sheet Metal Work', 'Architecture', 'Aero Space', 'Textile Machinery Mfg'];
const plasmaApps = ['Pre Engineering Building (PEB)', 'Heavy Fabrication', 'Chemical Plant Machinery Mfg', 'Tank Mfg', 'Tower Mfg', 'Job Work', 'Road Machinery Equipments Mfg', 'Food Processing Machinery Mfg', 'Material Handling Equipments', 'Hydraulic Machinery Mfg', 'Agriculture Machinery Mfg'];
const pebDesc = [
  'A PEB (Pre-Engineered Building) machine, also known as a PEB manufacturing machine, is a specialized equipment used in the construction industry to fabricate pre-engineered building components. PEBs are buildings that are engineered and manufactured off-site, with pre-cut, pre-drilled, and pre-welded structural steel components. These components are then transported to the construction site for assembly.',
  'A PEB machine typically consists of various components and modules that perform specific functions in the manufacturing process. It may include machinery for cutting, drilling, punching, welding, and bending steel sections. The machine is computer-controlled, ensuring accuracy and precision in the fabrication of the components.',
];
const pressIntro = [
  'The whole frame of the press brake adopt integrated welding, and by tempering to eliminate the internal stress.',
  'The press brake frame adopt shot blast to remove rust and sprayed with anti-rust treatment.',
  'The controller can control the Y1 and Y2 axis (Y1 controls the left cylinder and Y2 controls the right cylinder) to ensure the synchronous movement of the ram.',
  'The main oil pump does not apply work under the drive of the servo main motor, and the energy consumption is 60% lower than that of the general CNC press brake machine.',
  'The press brake adopt the latest high-frequency hydraulic control technology, which is faster, more efficient and more stable.',
];
const rows = (s: string) => s.trim().split('\n').map((l) => l.trim().split('|').map((c) => c.trim()));

/** Series whose technical sheet ADK will supply on request. */
const series = (slug: string, name: string, img: string, tagline?: string): Node => ({
  slug,
  name,
  img,
  sheetOnRequest: true,
  ...(tagline ? { desc: [tagline] } : {}),
});

/* ---------- the product tree ---------- */
export const productTree: Node[] = [
  {
    slug: 'fiber-laser-cutting-machine',
    name: 'Fiber Laser Cutting Machine',
    img: IMG.sheetLaser,
    apps: laserApps,
    children: [
      {
        slug: 'sheet-metal-laser-cutting-machine',
        name: 'Sheet Laser Cutting Machine',
        img: IMG.sheetLaser,
        children: [
          {
            ...series('es-series', 'ES Series', '/products/series/e-ii/hero-fibercut.jpg', 'Single-platform fiber laser cutting machine.'),
            sheetOnRequest: false,
            heroImg: '/products/series/e-ii/hero-fibercut.jpg',
            heroFit: 'contain',
            imgs: ['/products/series/e-ii/hero-fibercut.jpg', '/products/series/e-ii/side.jpg'],
            highlights: [['Working area', '3000 × 1500 mm'], ['Speed', '120 m/min'], ['Accuracy', '±0.03 mm'], ['Machine capacity', 'Up to 12 kw']],
            samples: ['/products/series/gh-series/sample1.webp'],
            features: [
              {
                title: 'Precision Assurance',
                text: 'Servo motors, reducers, racks and the other motion components come from leading brands — for high build quality, precise machine operation and a long service life.',
                img: '/products/series/e-ii/precision.jpg',
              },
              {
                title: 'Intelligent Operating System',
                text: 'Easy to learn with a low entry barrier, and compatible with common drafting, drawing and management software for efficient coordination.',
                img: '/products/series/e-ii/controller.jpg',
                ratio: 4 / 3,
              },
            ],
            tables: [
              {
                title: 'Technical Parameters',
                head: ['Model', 'ADK 3015 ES', 'ADK 6515 ES', 'ADK 6520 ES', 'ADK 2065 ES'],
                rows: [
                  ['Working Area (mm)', '3000 x 1500', '6500 x 1500', '6500 x 2000', '2000 x 6500'],
                  ['Speed (m/min)', '80', '80', '80', '80'],
                  ['Accuracy (mm)', '+/-0.03', '+/-0.03', '+/-0.03', '+/-0.03'],
                  ['Machine Capacity (KW)', 'Up to 12KW', 'Up to 12KW', 'Up to 12KW', 'Up to 12KW'],
                  ['Power Source', 'RAYCUS, IPG, MAX PHOTONICS', 'RAYCUS, IPG, MAX PHOTONICS', 'RAYCUS, IPG, MAX PHOTONICS', 'RAYCUS, IPG, MAX PHOTONICS'],
                ],
              },
            ],
          },
          series('s-series', 'S Series', '/products/series/ln-series/s-series.jpg', 'High capacity single-platform fiber laser cutting machine.'),
          series('c-series', 'C Series', '/products/series/ga-series/hero.webp', 'High-performance fiber laser cutting machine.'),
          series('gv-series', 'GV Series', '/products/series/gv-series/hero.jpg', 'Ultra high speed fiber laser cutting machine.'),
          series('d-series', 'D Series', '/products/series/gh-series/hero.webp', 'Flagship super power fiber laser cutting machine.'),
          series('sl-series', 'SL Series', '/products/series/sl-series/hero.jpg', 'Ground rail large format laser cutting machine.'),
          series('cpl-series', 'CPL Series', '/products/series/cpl-series/hero.jpg', 'Automated coil material fiber laser cutting machine.'),
        ],
      },
      {
        slug: 'tube-metal-laser-cutting-machine',
        name: 'Tube Laser Cutting Machine',
        img: IMG.tubeLaser,
        children: [
          series('tf-series', 'TF Series', '/products/series/tf-series/hero.jpg', 'Side-mounted front chuck tube laser cutter.'),
          series('t2-series', 'T2 Series', '/products/series/t2-series/hero.jpg'),
          series('t3-series', 'T3 Series', '/products/series/t3-series/hero.jpg'),
          series('t4-series', 'T4 Series', '/products/series/t4-series/hero.webp'),
          series('tm-ii-series', 'TM II Series', '/products/series/tm-ii-series/hero.jpg'),
          series('tg-e-series', 'TG-E Series', '/products/series/tg-e-series/hero.jpg'),
        ],
      },
      {
        slug: 'sheet-and-tube-laser-cutting-machine',
        name: 'Sheet & Tube Laser Cutting Machine',
        img: '/products/series/gar-series/hero.jpg',
        children: [series('lnr-series', 'LNR Series', '/products/series/lnr-series/hero.jpg'), series('gar-series', 'GAR Series', '/products/series/gar-series/hero.jpg')],
      },
      {
        slug: 'robot-laser-cutting-machine',
        name: 'Robot Laser Cutting Machine',
        img: IMG.robotLaser,
        children: [series('lf1800-series', 'LF1800 Series', '/products/series/lf1800-series/hero.jpg'), series('m3015g-series', 'M3015G Series', '/products/series/m3015g-series/hero.jpg')],
      },
    ],
  },

  {
    slug: 'cnc-press-brake-machine',
    name: 'Press Brake Machines',
    img: IMG.cncPressBrake,
    children: [
      {
        slug: 'cnc-press-brake',
        name: 'CNC Press Brake',
        img: '/products/series/cnc-press-brake/hero.jpg',
        desc: ['New EU streamlined design. The press brake adopt the latest high-frequency hydraulic control technology, which is faster, more efficient and more stable.'],
        highlights: [['Tonnage', '40T – 800T'], ['Axis', '4, 5, 7 & 9'], ['Energy saving', '60%']],
        children: [
          series('excellent-series', 'Excellent Series', '/products/series/excellent-series/hero.jpg'),
          series('elite-series', 'Elite Series', '/products/series/elite-series/hero.jpg'),
          series('edge-series', 'Edge Series', '/products/series/edge-series/hero.jpg'),
          {
            slug: 'iconic-series',
            name: 'Iconic Series',
            img: '/products/series/iconic-series/hero-neon.jpg',
            sheetOnRequest: true,
            desc: [
              'Two press brakes set up as one line. Run them together on a single long workpiece, or split them and run two jobs at once when the schedule calls for it.',
              'It is the answer for parts that will not fit a single machine — lighting columns, transmission and telecom poles, long enclosures and structural sections.',
            ],
            highlights: [['Tonnage', 'upto 3000T'], ['Working mode', 'Tandem or independent'], ['Axis control', 'Synchronised across both machines'], ['Built for', 'Poles, towers, long sections']],
            lists: [
              {
                title: 'Working As One Machine',
                items: [
                  'Both frames follow one bend programme, so a pole that spans both beds is formed in a single pass instead of being bent twice and matched by eye.',
                  'Uncouple them and each machine takes its own job, which keeps the pair earning when nothing long is on the floor.',
                  'The control handles the loading of long parts as part of the cycle, so two operators are not fighting the sheet between bends.',
                ],
              },
              {
                title: 'Control',
                items: [
                  'Delem, ESA and Cybelec controls are offered, all with 2D and 3D part programming on the screen.',
                  'The cycle is worked out by the control rather than by trial bends, which cuts set-up time noticeably on repeat batches.',
                  'Bend sequences can be written off the machine and loaded when the job reaches the floor.',
                ],
              },
              {
                title: 'Hydraulics And Synchronisation',
                items: [
                  'An electro-hydraulic servo system keeps the rams level across both machines, including when the load sits off-centre — the usual problem with long, unevenly loaded parts.',
                  'System pressure is set to the bend in hand rather than left at maximum, which is easier on the machine and on the power bill.',
                  'Servo drive on the main motor draws current only while the ram is working, so an idle machine is close to silent.',
                ],
              },
              {
                title: 'Back Gauge And Frame',
                items: [
                  'Imported ball screws and linear guides carry the X axis, holding position far better than a plain screw arrangement.',
                  'The gauge is driven by a servo through a synchronous belt, not a stepper, so it arrives at the same place every time.',
                  'The whole frame is tempered after welding to release the stress the weld puts in — that is what stops the bed drifting out of true after a year of heavy work.',
                  'CNC crowning calculates the correction from the deflection of both ram and table, so a long bend holds one angle end to end.',
                ],
              },
              {
                title: 'Handling Long Work',
                items: [
                  'Front supports ride on linear guides and can be set by hand for height and for the die notch in use.',
                  'Sheet followers lift with the part through the bend, so a long panel is not left to fold under its own weight.',
                  'Top tooling can be swapped quickly, which matters when a pole needs several different profiles in one run.',
                ],
              },
            ],
            components: ['Controller', 'Backgauge', 'Sheet Follower', 'Front Support', 'Crowning System', 'Quick Clamping'],
          },
        ],
        lists: [
          { title: 'CNC Press Brake', items: ['New EU streamlined design', ...pressIntro] },
          { title: 'Additional Features', items: ['Sheet Followers', 'Dual Side Clamping', 'DSP Laser Protection', 'Back Side Door', 'Side Doors', 'Ladders', 'Main Motor - Servo', '4,5,7 & 9 Axis Available'] },
          { title: 'Standard Equipments & Features', items: ['Y1, Y2 precision ram positioning X Axis Back Gauge', 'Large Open Height, Stroke & Throat Depth', 'Back Gauge - Motorized and Linear Guide & Ball Bearing System', 'Quick release clamping', 'Front sheet support arms with full-length linear guide, T-slot', 'World-class hydraulic and electronic components', 'Hydraulic blocks and valves', 'Hydraulic pump', 'Electronics system', 'Double servo motor and servo drive', 'Amada or Euro type tooling', 'Machine structure is heavier compare to others', "Machine's approach and working speed is higher", 'Our machines are stable with less maintenance'] },
          { title: 'Our Strength', items: ['Over 14 years of relevant experience', 'Transparent process and regular follow up', 'Long term relationship', 'On time delivery of service', 'Periodic review for better process orientation', 'Well-qualified and efficient staff', 'Continues working towards customer satisfaction', 'Predefined system based approach'] },
        ],
        components: ['Quick Clamping', 'Controller', 'Backgauge', 'Punch & Die', 'Oil Pump', 'Hydraulic System', 'Mechanical Crowning'],
        tables: [{
          title: 'Technical Parameters', head: ['Model', 'Nominal Pressure (kN)', 'Table Length (mm)', 'Distance Between Columns (mm)', 'Throat Depth (mm)', 'Stroke (mm)', 'Open Height (mm)', 'Dimension (mm)'], rows: rows(`
          40T 1600|400|1600|1200|260|150|430|2400*1300*2200
          63T 2500|630|2500|2000|320|160|450|3000*1400*2400
          80T 2500|800|2500|2000|320|160|450|3000*1400*2400
          110T 3200|1100|3200|2600|400|200|480|4000*1600*2750
          110T 4000|1100|4000|3400|400|200|480|4800*1600*2750
          125T 3200|1250|3200|2600|400|200|480|4000*1600*2750
          125T 4000|1250|4000|3400|400|200|480|4800*1600*2750
          160T 3200|1600|3200|2600|400|200|480|4000*1800*2750
          160T 4000|1600|4000|3400|400|200|480|4800*1800*2750
          200T 3200|2000|3200|2600|400|200|480|4000*1900*2850
          200T 4000|2000|4000|3400|400|200|480|4800*1900*2850
          250T 3200|2500|3200|2600|450|250|540|3800*2200*3120
          250T 4000|2500|4000|3100|450|250|540|4600*2200*3150
          300T 3200|3000|3200|2600|500|250|570|3500*2250*3200
          300T 4000|3000|4000|3100|500|250|570|4300*2500*3400
          400T 4000|4000|4000|3100|500|300|610|4300*2700*3500
          400T 6000|4000|6000|4800|500|300|610|6300*2700*3500
          500T 4000|5000|4000|3100|500|300|610|4300*2700*3500
          500T 6000|5000|6000|4800|500|300|610|6300*2700*3600
          800T 8000|8000|8000|6300|600|320|800|8300*3600*4500`)
        }],
      },
      {
        slug: 'nc-press-brake',
        name: 'NC Press Brake',
        img: '/products/series/nc-press-brake/hero-studio.jpg',
        desc: ['The entire EU streamlined design, heat treatment frame, high rigidity workbench, optional mechanical compensation device for precise bending.'],
        highlights: [['Tonnage', '40T – 500T'], ['Hydraulics', 'Bosch Rexroth'], ['Controller', 'Estun / Delem']],
        lists: [
          { title: 'Highlights', items: pressIntro },
          {
            title: 'NC Press Brake', items: [
              'The entire EU streamlined design, heat treatment frame, high rigidity workbench, optional mechanical compensation device for precise bending.',
              'Hydraulic synchronization control and Estun E21/Estun E200P or Delem DA41s programmable logic controller ensure precise repeatability and ease of use.',
              'The integrated hydraulic system (Bosch Rexroth, Germany) can quickly and automatically switch to a slow bend.',
              'The X-axis and Y-axis are programmed by the controller and controlled by servo motor to achieve accurate positioning.',
              'Advanced variable frequency hydraulic control technology, with more stable, and more reliable operation.',
              'NC series press brake equipped with standard single-axis backgauge system (X-axis) and single-axis bending angle system (Y-axis), you can choose to add V-axis compensation function, and select the appropriate mold to easily bend the workpiece with complex shapes.',
            ]
          },
          { title: 'Standard Equipment', items: ['Steel welded frame', 'Hydraulic system (Germany Bosch - Rexroth)', 'Standard two axis control (X,Y) Electrical system (France Schneider)', 'Synchronized dual cylinder', 'X axis servo motorized backgauge, Ball screw and Linear guide', 'Quick clamping (Optional)'] },
          {
            title: 'On The Controller',
            items: [
              'Both the ram and the back gauge run from the same screen, so a bend sequence is keyed in at the machine without a separate programming station.',
              'Estun, Delem and Cybelec controls are available. The higher options add a touch screen, angle programming and R-axis control for operators who work to an angle rather than a depth.',
              'Steps can be edited between parts, which suits job work where the next order rarely matches the last one.',
            ],
          },
          {
            title: 'Hydraulics And Drive',
            items: [
              'Bosch Rexroth valves carry the working pressure. They tolerate continuous duty and ask very little in the way of maintenance.',
              'One stroke covers fast approach, a slowdown before contact, the bend itself at working speed, a fast return and an immediate stop if the operator needs it.',
              'The machine is built to run at rated load all shift without the system heating up, losing accuracy or weeping oil.',
              'Cast-iron gear pumps run quietly and shrug off the oil contamination that shortens pump life on a busy shop floor.',
              'Motor power and supply voltage are matched to the incoming supply at your plant rather than a standard rating.',
            ],
          },
          {
            title: 'Accuracy Where It Shows',
            items: [
              'Ram movement is torsion-synchronised, so both ends of a long bend arrive together.',
              'The back gauge is a unit in its own right — ground ball screw, adjustable stop fingers and manual height setting for awkward parts.',
              'Mechanical crowning offsets the deflection a loaded ram and table develop, which is what keeps the angle equal from one end of the bend to the other.',
              'Schneider switchgear and a shielded Estun electrical box keep the control side stable in workshops full of welding and motor noise.',
            ],
          },
          {
            title: 'Before You Order',
            items: [
              'Tooling decides the shape you get. Tell us the material, thickness and the profile you need and our engineers will work out the punch and die set with the machine, not after it.',
              'Front sheet supports, a quick-clamping system and V-axis compensation can be added when the work calls for them.',
            ],
          },
        ],
        components: ['Controller', 'Backgauge', 'Torque Synchronous Control System'],
        tables: [{
          title: 'Technical Parameters', head: ['Model', 'Nominal Pressure (kN)', 'Table Length (mm)', 'Distance Between Columns (mm)', 'Throat Depth (mm)', 'Stroke (mm)', 'Open Height (mm)', 'Dimension (LWH) (mm)'], rows: rows(`
          40T 1600|400|1600|1300|250|100|355|1900*1200*1900
          63T 2500|630|2500|2050|250|120|370|2500*1350*2100
          80T 2500|800|2500|2050|250|120|380|2500*1400*2150
          110T 3200|1000|3200|2510|320|160|430|3200*1500*2300
          110T 4000|1000|4000|3100|320|160|430|4000*1750*2590
          125T 3200|1250|3200|2510|320|160|430|3200*1600*2350
          125T 4000|1250|4000|3100|320|160|430|4000*1600*2450
          160T 3200|1600|3200|2510|350|200|480|3200*1650*2800
          160T 4000|1600|4000|3100|350|200|480|4000*1650*2800
          200T 3200|2000|3200|2510|350|200|480|3200*1650*2800
          200T 4000|2000|4000|3100|350|200|480|4000*1650*2800
          250T 3200|2500|3200|2600|400|250|580|3300*2100*3150
          250T 4000|2500|4000|3100|400|250|580|4000*2100*3150
          300T 3200|3000|3200|2600|400|250|580|3200*2200*3200
          300T 4000|3000|4000|3100|400|250|580|4000*2200*3200
          400T 3200|4000|3200|2600|400|250|580|3300*2400*3200
          400T 4000|4000|4000|3100|400|250|580|4000*2400*3200
          500T 4000|5000|4000|3100|500|320|620|4000*2650*3320
          500T 6000|5000|6000|4600|500|320|620|6000*2700*3320`)
        }],
      },
    ],
  },

  {
    slug: 'fiber-laser-welding-machine-main',
    name: 'Laser Welding Machines',
    img: IMG.handheld,
    children: [
      {
        slug: 'handheld-laser-welding-machine',
        name: 'Handheld Laser Welding Machine',
        img: '/products/series/handheld-laser-welding-machine/hero.jpg',
        imgs: ['/products/series/handheld-laser-welding-machine/hero.jpg', IMG.weldSample, IMG.weldJoint],
        desc: [
          'One compact machine that welds, cuts, cleans and finishes seams. Fast to pick up, steady in daily production, and gentle enough on the metal that parts come off the bench without distortion.',
          'Built for stainless steel, mild steel and aluminium — from kitchen and furniture work to enclosures, railings and general fabrication.',
        ],
        models: ['LCW 1500W', 'LCW 2000W', 'LCW 3000W'],
        highlights: [['Power', '1500W / 2000W / 3000W'], ['In one machine', 'Weld · Cut · Clean'], ['Welds up to', '8 mm'], ['vs MIG & TIG', 'Faster, no grinding']],
        lists: [
          {
            title: 'Four Jobs, One Machine',
            items: [
              'Welding — strong, smooth seams with very little heat distortion, on stainless steel, mild steel and aluminium.',
              'Cleaning — lifts rust, paint, oil and contamination off the surface without cutting into the metal underneath.',
              'Seam cleaning — tidies the weld itself, so the finished joint needs no dressing before it is seen.',
              'Cutting — clean edges and a small heat-affected zone on thin sheet.',
              'Spot welding — quick, repeatable spots where a continuous seam is not wanted.',
            ],
          },
          {
            title: 'What Is Inside',
            items: [
              'Laser source: Raycus, MAX or BWT — stable output, good beam quality and long service life with little maintenance.',
              'Gun, control system and wire feeder: Raytools — a hand-sized gun, a touchscreen that sets the parameters, and feeding that can be single or dual wire.',
              'Chiller: S&A water cooling, which holds the source at temperature and is the single biggest factor in how long the optics last.',
              'Body, cabinet and guarding are built by ADK, so spares and service come from us rather than an importer.',
            ],
          },
          {
            title: 'Where Our Customers Use It',
            items: [
              'Modular kitchens and cabinets',
              'Staircases, railings and elevator panels',
              'Racks, shelving and ovens',
              'Stainless steel doors, windows and guardrails',
              'Distribution boxes and electrical enclosures',
              'Stainless steel furniture and interior fittings',
            ],
          },
          {
            title: 'Checked Before It Ships',
            items: [
              'Laser source tested at power',
              'Cooling system run and inspected',
              'Gun and optics inspected',
              'A final welding test on the actual machine',
            ],
          },
        ],
        compare: {
          title: 'Comparison*',
          note: '*This is just for your reference. Actual data may differ',
          head: ['Features', 'Laser Welding', 'Mig & Tig Welding'],
          rows: ['High speed', 'Better finishing', 'No need for grinder', 'Low operating cost', 'Low heat hazard', 'High efficiency'],
        },
      },
      {
        slug: 'handheld-laser-cleaning-machine',
        name: 'Handheld Laser Cleaning Machine',
        img: '/products/series/handheld-laser-cleaning-machine/hero.jpg',
        imgs: ['/products/series/handheld-laser-cleaning-machine/hero.jpg', IMG.cleanSample, IMG.cleanSample2],
        models: ['LCW-1500W', 'LCW-2000W', 'LCW-3000W'],
        highlights: [['Power', '1500W / 2000W / 3000W']],
        sheetOnRequest: true,
      },
      {
        slug: '3d-fiber-laser-welding-machine-robot',
        name: '3D Fiber Laser Welding Machine Robot',
        img: '/products/series/3d-fiber-laser-welding-machine-robot/hero.jpg',
        models: ['LW1800'],
        sheetOnRequest: true,
      },
    ],
  },

  {
    slug: 'cnc-plasma-cutting-machine',
    name: 'CNC Plasma Cutting Machine',
    img: IMG.gantry,
    children: [
      {
        slug: 'gantry-type',
        name: 'Gantry Type',
        img: '/products/series/gantry-type/hero.jpg',
        highlights: [['Speed', '0–12000 mm/min'], ['Accuracy', '±0.03 mm/3mtr'], ['Source', 'Hypertherm']],
        lists: [{
          title: 'Features', items: [
            'Heavy duty gantry type structure.',
            'Dual shaft linear motion guide with rack & pinion drive for transverse direction movement of torch station.',
            'Anti collision system with proximity protection.',
            'Electrical limit switch on both side of longitudinal track end with mechanical bumpers helps in emergency collision protection.',
            'High tension high accuracy rail dual side driven rack & pinion drive for longitudinal direction.',
            'Automatic wear compensation by high tension cup spring keeps the engagement of the pinion in the rack free of backlash.',
            'Electrical limit switch installed on both end side of transverse track & torch suspension together with mechanical bumper helps in emergency collision protection.',
            'Track wiper device.',
          ]
        }],
        tables: [{
          title: 'Technical Parameters', head: ['Model', 'ADK 2508 P/F', 'ADK 3508 P/F', 'ADK 4008 P/F', 'ADK 5508 P/F'], rows: rows(`
          Working Width (mm)|1800 x 6500|2800 x 6500|3200 x 6500|4500 x 6500
          Speed (mm/min)|0-12000
          Accuracy (mm/3mtr)|±0.03
          Power Source Capacity (amp)|PMX 45, PMX 65, PMX 85, PMX 105, PMX 125, MAXPRO 200
          Source Make|Hypertherm`)
        }],
        apps: plasmaApps,
      },
      {
        slug: 'table-type',
        name: 'Table Type',
        img: '/products/series/table-type/hero.jpg',
        highlights: [['Track width', '2500 mm & above'], ['Track length', '4000 mm & above'], ['Controller', 'FLSK 2300B']],
        lists: [{
          title: 'Mechanical Parts', items: [
            'Table Type Gantry structure.',
            'High tension high accuracy double side driven rack & pinion drive.',
            'Dual shaft L M Guide ways and bearing (KHS-LG) arrangement for Transverse movement of Torch stations and longitudinal movement of Gantry.',
            'Automatic wear compensation by high tension cup spring keeps the engagement of the pinion in this rack free of backlash.',
          ]
        }],
        tables: [{
          title: 'Technical Parameters', rows: rows(`
          Track Width (mm)|2500, 3500, 4200 & Above
          Track Length (mm)|4000, 6000, 8000 & Above
          Effective Track Length (mm)|2500, 4500, 6500 & Above
          Controller|FLSK 2300B (Weldarc)
          X Axis Linear Motion Guide|Dual Guide Rod
          Y Axis Linear Motion|24 KG/ Meter Self-hardened Rail
          Power source|Hypertherm USAO-12000 mm/Min
          Rapid Positioning Speed (mm /3 Mtr)|+/- 0.3
          Longitudinal Guiding Accuracy (mm)|+/- 0.5
          Repeatability Accuracy|AC 220 V (Single Phase) (+/-10%), 50 Hz, 2`)
        }],
        apps: plasmaApps,
      },
      {
        slug: 'portable-type',
        name: 'Portable Type',
        img: '/products/series/portable-type/hero.jpg',
        highlights: [['Cutting width', '1250 mm'], ['Cutting length', '2500 mm'], ['Source', 'Hypertherm, USA']],
        tables: [{
          title: 'Technical Parameters', rows: rows(`
          Cutting width (mm)|1250
          Cutting length (mm)|2500
          Plasma controller|NC Controller
          Transmission System|Dual linear motion guide for transverse and longitudinal drive.
          Y-axis Frame|Heat resistive heavy duty Iron frame for Y-Axis
          Plasma|One Station
          Power source|Hypertherm, USA
          Software|Fast cam (Basic) - Australia`)
        }],
        apps: plasmaApps,
      },
    ],
  },

  {
    slug: 'peb-machinery',
    name: 'PEB Machineries',
    img: IMG.hBeam,
    children: [
      {
        slug: 'h-beam',
        name: 'H-Beam',
        img: '/products/series/h-beam/hero.jpg',
        desc: pebDesc,
        highlights: [['Web width', '200–1500 mm'], ['Flange height', '150–500 mm'], ['Web taper', '15°']],
        tables: [{
          title: 'Technical Parameters', rows: rows(`
          Min. web width (mm)|200
          Max. web width (mm)|1500
          Web thickness (mm)|5-20
          Min. flange height (mm)|150
          Max. flange height (mm)|500
          Flange thickness (mm)|5-25
          Web taper angle (degree)|15 (Above 16 mm thick flanges to be Pre-Bent & Pre-Tracked)
          Beam length (mtr)|—`)
        }],
      },
      {
        slug: 'saw-gantry-welding-machine',
        name: 'Saw Gantry Welding Machine',
        img: '/products/series/saw-gantry-welding-machine/hero.jpg',
        desc: pebDesc,
        highlights: [['Web width', 'Up to 2500 mm'], ['Flange height', 'Up to 1000 mm'], ['Beam length', '2.5–15 mtr']],
        tables: [{
          title: 'Technical Parameters', rows: rows(`
          Min. web width (mm)|200|200
          Max. web width (mm)|1500|2500
          Web thickness (mm)|5-40|5-80
          Min. flange height (mm)|150|250
          Max. flange height (mm)|500|1000
          Flange thickness (mm)|5-40
          Beam length (mtr)|2.5-15|2.5-15`)
        }],
      },
    ],
  },

  {
    slug: 'shearing-machine',
    name: 'Shearing Machine',
    img: IMG.shear1,
    children: [
      { slug: 'swing-beam-shearing-machine', name: 'Swing Beam Shearing Machine', img: '/products/series/swing-beam-shearing-machine/hero.jpg', imgs: ['/products/series/swing-beam-shearing-machine/hero.jpg', IMG.shear3], sheetOnRequest: true },
      { slug: 'guillotine-shearing-machine', name: 'Guillotine Shearing Machine', img: '/products/series/guillotine-shearing-machine/hero.jpg', imgs: ['/products/series/guillotine-shearing-machine/hero.jpg', IMG.shear3], sheetOnRequest: true },
    ],
  },

  {
    slug: 'panel-bender',
    name: 'Panel Bender',
    img: '/products/series/panel-bender/hero.jpg',
    imgs: ['/products/series/panel-bender/hero.jpg', IMG.panel2, IMG.panel3],
    desc: ["Panel Bender adopts universal bending die, which can complete bending of various shapes with only one set of die, and users don't need to customize another die. The equipment can easily meet the requirements of arc, dead edge, return, closed and other complex sheet metal bending."],
    highlights: [['Bend speed', '0.2 s/bend'], ['Bend width', 'Up to 2500 mm'], ['Bend height', '170 mm']],
    tables: [{
      title: 'Technical Parameters', head: ['Model', 'ADK-PB1400 P', 'ADK-PB2000 P', 'ADK-PB2500 P'], rows: rows(`
      Fastest Bend Speed (S/Bend)|0.2
      Maximum Bend Width (mm)|1400|2000|2500
      Bend Height (mm)|170
      Rated Voltage|380V|380V|380V
      Total Motor Power (KW)|38|77|77
      Average Power (KW)|1.8|2.5|2.8
      Overall Dimensions (mm)|4400*1900*2900|5100*2650*3300|5650*3000*3400
      Total Weight (T)|12T Approx|16T Approx|19T Approx`)
    }],
  },

  {
    slug: 'spares-and-consumables',
    name: 'Spares & Consumables',
    img: IMG.spares,
    contact: { email: 'spares@adkeng.com', phone: '+91 63526 43947' },
    parts: ([
      ['Nozzle', 'consumables'], ['Lens', 'consumables-2'], ['Cutting Head', 'cutting-head'], ['Punch Die', 'punch-die'],
      ['Laser Power Source', 'laser-power-source-1'], ['Gear Box', 'gear-box'], ['Limit Sensor', 'limit-sensor'], ['Rack & Pinion', 'rack-pinion'],
      ['LM Guide', 'lm-guide'], ['Bellows', 'bellows'], ['Drive Motors', 'drive-motors'], ['Gas Regulator', 'gas-regulator'],
    ] as const).map(([name, f]) => ({ name, img: `/products/thumbs/spares-consumables/${f}.webp` })),
  },
];

/* ---------- lookups ---------- */
/** merge in the photos and specs imported from the manufacturer's product pages */
const applyExtras = (nodes: Node[]) => {
  for (const n of nodes) {
    const extra = seriesExtras[n.slug];
    if (extra) {
      Object.assign(n, extra);
      if (extra.heroImg) n.img = extra.heroImg;
    }
    if (n.children) applyExtras(n.children);
  }
};
applyExtras(productTree);

const index = new Map<string, { node: Node; parents: Node[] }>();
(function walk(nodes: Node[], parents: Node[]) {
  for (const n of nodes) {
    index.set(n.slug, { node: n, parents });
    if (n.children) walk(n.children, [...parents, n]);
  }
})(productTree, []);

export const findNode = (slug: string) => index.get(slug);
export const allSlugs = [...index.keys()];
export const productHref = (slug: string) => `/products/${slug}`;
export const childInfo = (n: Node): ItemInfo => ({ name: n.name, img: n.img, href: productHref(n.slug) });
export const productOptions = [...new Set([...index.values()].flatMap(({ node }) => [node.name, ...(node.parts?.map((p) => p.name) ?? [])]))];

/** Hero "shelf" — one machine per product line, so visitors instantly see what ADK sells. */
export const lineup = [
  { name: 'Fiber Laser Cutting', href: productHref('fiber-laser-cutting-machine'), img: IMG.sheetLaser },
  { name: 'CNC Plasma Cutting', href: productHref('cnc-plasma-cutting-machine'), img: IMG.gantry },
  { name: 'Press Brake', href: productHref('cnc-press-brake-machine'), img: IMG.cncPressBrake },
  { name: 'Laser Welding', href: productHref('fiber-laser-welding-machine-main'), img: IMG.handheld },
  { name: 'Panel Bender', href: productHref('panel-bender'), img: IMG.panel1 },
  { name: 'Shearing Machine', href: productHref('shearing-machine'), img: IMG.shear1 },
];

/**
 * Dark landing hero — one slide per headline verb (0 cut · 1 bend · 2 weld).
 * To use footage instead of a photo, drop an .mp4 in /public/video and set `video` on that slide;
 * `img` then becomes its poster frame. `fit: 'contain'` keeps a studio render on black whole; `fit: 'frame'` shows a small factory photo whole with feathered edges (give its `ratio`).
 */
export const heroSlides: { name: string; href: string; img: string; video?: string; verb: 0 | 1 | 2; pos?: string; fit?: 'contain' | 'frame'; ratio?: number }[] = [
  { name: 'Fiber Laser Cutting', href: productHref('fiber-laser-cutting-machine'), img: '/home/hero/laser-fibercut.jpg', verb: 0, fit: 'contain' },
  { name: 'CNC Press Brake', href: productHref('cnc-press-brake-machine'), img: '/home/hero/press-brake-factory.jpg', verb: 1, pos: '40% 50%' },
  { name: 'Laser Welding', href: productHref('fiber-laser-welding-machine-main'), img: '/home/hero/welding.jpg', verb: 2, pos: '78% 55%' },
  { name: 'Shearing Machine', href: productHref('shearing-machine'), img: '/home/hero/shearing.jpg', verb: 0, fit: 'frame', ratio: 1052 / 622 },
];

/** Home "machine range" explorer: tab label, category, and (optionally) the product whose specs represent it. */
export const explorer: { label: string; slug: string; rep?: string }[] = [
  { label: 'Laser Cutting', slug: 'fiber-laser-cutting-machine' },
  { label: 'Plasma Cutting', slug: 'cnc-plasma-cutting-machine', rep: 'gantry-type' },
  { label: 'Press Brake', slug: 'cnc-press-brake-machine', rep: 'cnc-press-brake' },
  { label: 'Laser Welding', slug: 'fiber-laser-welding-machine-main', rep: 'handheld-laser-welding-machine' },
  { label: 'PEB Machinery', slug: 'peb-machinery', rep: 'h-beam' },
  { label: 'Panel Bender', slug: 'panel-bender', rep: 'panel-bender' },
  { label: 'Shearing', slug: 'shearing-machine' },
];

export const timeline: [string, string][] = [
  ['2015', "Born of the ADK Engineering PVT LTD with goal of our MD'S to provide best technical & budget friendly solution with good service support."],
  ['2016', 'Installed 1st Fiber Laser Cutting Machine & 8 Plasma Cutting Machine.'],
  ['2017', 'Got the market acceptance for our product. Expanding sales & service network & participating in tech fair to boost ADK brand.'],
  ['2018', 'Within two years of span ADK has been served 100+ customer with good technical solutions.'],
  ['2019', 'Launch Press Brake Machine & Peb Machinery.'],
  ['2020', 'Launch Fiber Laser Welding Machine. Achievement to Install 48 Machines in 6 months during global pandemic.'],
  ['2021', 'ADK has installed machine in limited company & govt. sector like ISRO.'],
  ['2022', "India's 1st 30KW Fiber Laser Cutting Machine & crossed 400+ successful installation."],
  ['2023', '3000x24000 mtr long table size Laser machine order with first time ever & crossed 550+ installation.'],
  ['2024', 'Another milestone achieved! 121 more satisfied customers are now part of the ADK family with a 20 KW order!'],
  ['2025', 'Strengthening the ADK brand with 850+ successful overall installations and 151+ new installations in 2025, driven by customer trust and innovation.'],
  ['2026', 'Expanding stronger with 300+ new installations and building long-term partnerships across India.'],
];

export const about = {
  intro: [
    "ADK ENGINEERING PVT LTD, We're shaping the future as well as illuminating it with the brilliance of sheet metal industries. As a premier provider of cutting-edge sheet metal industries, we stand at the forefront of innovation, pushing the boundaries of what's possible in industries ranging from healthcare to manufacturing, telecommunications to entertainment.",
    'We pioneer innovation in precision engineering to redefine the future of manufacturing. With a relentless commitment to excellence, we specialize in designing, manufacturing and delivering all kind of sheet metal solutions that empower industries worldwide.',
    'ADK ENGINEERING PVT LTD, our commitment to customer satisfaction extends far beyond the point of sale. We understand that the true measure of our success lies not only in the quality of our products but also in the level of support and service we provide to our valued customers.',
  ],
  who: "ADK is bound to provide standardized industry solutions, genuine products and long term business relationship. A company is more valuable if it is bound by relation rather than by fear. Based on this principal we created ADK Engineering PVT LTD in 2015 at Ahmedabad, Gujarat. Our company's foundation is rooted by our leaders having a vast experience in engineering and cutting industries for more than 16 years. ADK Engineering PVT LTD is the fastest growing company in the field of CNC FIBER LASER CUTTING MACHINE, CNC PLASMA CUTTING MACHINE and CNC OXYFUEL CUTTING MACHINE, CNC/NC Press Brake Machine, Fiber Laser Welding Machine, CNC/NC Shearing Machine, PEB Machineries. As per our customers' need, demand and to serve our clients better, ADK has also started to deal in equipments & related Spares.",
  whatLead: 'ADK is longing to have multiple contact centres across India for delivering time bound services.',
  what: "Our goal is to deliver error free and time bound services and qualitative products to exceed our customers' expectations, to become the leader in relationship based marketing era. ADK has an urge to be the trend setter in cutting industry's solution designing. ADK's team of expert engineers having great industrial knowledge are always willing to understand your requirement and provide you the best possible solution at the optimum cost saving. Our team of experts has mastered in providing cost effective, user friendly and customer oriented solutions. ADK's relationship commitment is not limited to new business generation but it is extended to life long after sales services and optimum output from its products.",
  supportLead: 'Our after sales service encompasses a wide range of offerings designed to meet your needs at every stage of the product lifecycle.',
  support: [
    ['Installation and Training', 'Our experienced engineers are on hand to ensure the seamless installation and setup of your machinery. We provide comprehensive training programs to empower your team with the knowledge and skills needed to maximize productivity and efficiency.'],
    ['Ongoing Maintenance', 'Regular maintenance is essential to keep your equipment running smoothly and prevent costly downtime. Our service technicians are available to perform routine inspections, repairs, and upgrades to ensure optimal performance and reliability.'],
    ['Technical Support', "Have a question or encountering an issue? Our dedicated technical support team is just a phone call away. With prompt, knowledgeable assistance, we'll help troubleshoot any issues and provide solutions to keep your operations running smoothly."],
    ['Spare Parts Availability', "We understand that time is of the essence when it comes to equipment repairs. That's why we maintain a comprehensive inventory of spare parts, ensuring quick turnaround times and minimizing disruptions to your workflow."],
    ['Upgrades and Enhancements', 'As technology evolves, so do our products. We offer upgrade packages and enhancements to keep your machinery at the forefront of innovation, enabling you to maintain a competitive edge in your industry.'],
  ] as [string, string][],
};

/** photo for an application name used in a product's `apps` list (exact names first, then keywords) */
const appPhotos: Record<string, string> = {
  'Heavy Fabrication': 'heavy-fabrication', Elevators: 'elevators', 'Automobile Industries': 'automobile', 'Chemical Plant Equipments Mfg': 'chemical-plant',
  'Road Construction Machinery Mfg': 'road-construction', 'Job Work': 'job-work', 'Profile Cutting': 'profile-cutting', 'Control Panel Mfg': 'control-panel',
  'Food Machinery Mfg': 'food-machinery', 'Agriculture Machinery Mfg': 'agriculture', 'Steel Furniture': 'steel-furniture', 'Sheet Metal Work': 'steel-metal-work',
  Architecture: 'architecture', 'Aero Space': 'aerospace', 'Textile Machinery Mfg': 'textile-machinery',
};
/** first keyword that appears in the name wins */
const appKeywords: [match: string, photo: string][] = [
  ['aerospace', 'aerospace'], ['aero space', 'aerospace'], ['automotive', 'automobile'], ['automobile', 'automobile'], ['elevator', 'elevators'],
  ['agricultur', 'agriculture'], ['tower', 'tower-manufacturing'], ['steel structure', 'tower-manufacturing'], ['shipbuilding', 'heavy-fabrication'],
  ['mining', 'heavy-fabrication'], ['heavy machinery', 'heavy-fabrication'], ['construction machinery', 'road-construction'], ['engineering machinery', 'road-construction'],
  ['bridge', 'pre-engineering-building'], ['curtain wall', 'architecture'], ['greenhouse', 'pre-engineering-building'], ['rail transport', 'material-handling-equipments'],
  ['office furniture', 'steel-furniture'], ['kitchenware', 'steel-furniture'], ['furniture', 'steel-furniture'], ['cabinet', 'control-panel'],
  ['electrical', 'control-panel'], ['control panel', 'control-panel'], ['sheet metal', 'steel-metal-work'], ['medical', 'food-machinery'],
  ['pipe', 'profile-cutting'], ['piping', 'profile-cutting'], ['pipeline', 'profile-cutting'], ['guardrail', 'architecture'],
  ['hardware', 'job-work'], ['sanitary', 'job-work'], ['mold', 'job-work'], ['prototype', 'job-work'],
  ['machinery manufactur', 'hydraulic-machinery'], ['mechanical equipment', 'hydraulic-machinery'], ['textile', 'textile-machinery'],
  ['chemical', 'chemical-plant'], ['food', 'food-machinery'], ['job work', 'job-work'], ['profile', 'profile-cutting'],
];
export const appPhoto = (name: string) => {
  if (appPhotos[name]) return `/shared/applications/${appPhotos[name]}.webp${IMG_V}`;
  const n = name.toLowerCase();
  const hit = appKeywords.find(([k]) => n.includes(k));
  return hit ? `/shared/applications/${hit[1]}.webp${IMG_V}` : undefined;
};

export const applications = ['aerospace', 'agriculture', 'architecture', 'automobile', 'chemical plant', 'control panel', 'elevators', 'food machinery', 'heavy fabrication', 'hydraulic machinery', 'job work', 'material handling equipments', 'pre engineering building', 'profile cutting', 'road construction', 'steel furniture', 'steel metal work', 'tank manufacturing', 'textile machinery', 'tower manufacturing']
  .map((n) => ({ name: n.replace(/\b\w/g, (c) => c.toUpperCase()), img: `/shared/applications/${n.replace(/ /g, '-')}.webp${IMG_V}` }));

export const events = [
  ['BLECH India - 2025', 'blech-India-2025'],
  ['Indus Tech Expo - 2025', 'indus-tech-expo-2025'],
  ['Rajkot Machine Tools Show - 2024', 'rajkot-machine-tools-show-2024'],
  ['Pune Machine Tools - 2024', 'pune-machine-tools-show-2024'],
  ['Metal Forming Expo - 2024', 'metal-forming-expo-2024'],
  ['Industrial Engineering Expo Indore 2024', 'industrial-engineering-expo-indore-2024'],
  ['Imtex 2022', 'Imtex-2022'],
  ['Indomach Nagpur 2022', 'indomach-nagpur-2022'],
  ['Blech India 2020', 'blech-india-2020'],
  ['Kolhapur Expo', 'kolhapur-expo'],
  ['Nashik', 'nashik'],
  ['Pune', 'pune'],
].map(([title, dir]) => ({ title, dir }));

export const careers = [
  { title: 'Back Office Executive', img: '/shared/career/Back-Office-Executive.jpeg' },
  { title: 'Sales Engineer', img: '/shared/career/Sales-Engineer.jpeg' },
  { title: 'Service Engineer', img: '/shared/career/Service-Engineer.jpeg' },
];

/** Main navigation — kept short on purpose; the rest lives in the footer (and under the mobile menu). */
export const navLinks = [
  { label: 'Products', href: '/products', mega: true },
  { label: 'Application', href: '/application' },
  { label: 'About Us', href: '/about-us' },
  { label: 'Contact', href: '/contact-us' },
];

export const moreLinks = [
  { label: 'Gallery', href: '/gallery' },
  { label: 'News & Events', href: '/news-and-events' },
  { label: 'Career', href: '/career' },
  { label: 'Clients', href: '/clients' },
];
