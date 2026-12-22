export const CURRICULUM_PDF_URL =
  '/assets/aistudio/Gen_Skillrise_Regional_Vocational_Training_Curriculum_c66eca66.pdf';

export const OFFICIAL_PROGRAMME = {
  organisation: 'Ahmad Yari Grassroot Industrialization Programme – Sokoto Chapter',
  tagline: 'Skill Today, Opportunite Tomorrow',
  shortTagline: 'ONE-WEEK TRAINING CURRICULUM',
  title: 'Regional Vocational Skills Development Programme',
  subtitle:
    'Practical production, demonstration and assessment for 500 beneficiaries in Sokoto, Kebbi and Zamfara States',
  motto: 'Sponsored by Ahmad Yari through the Ahmad Yari Grassroot Mobilization Movement.',
  trainingPeriod: 'Monday 7 December to Sunday 13 December 2026',
  coreDates: 'Monday 7 December to Friday 11 December 2026',
  reserveDates: 'Saturday 12 and Sunday 13 December 2026',
  trainingApproach: 'Practical production, demonstrations and assessment',
  overview:
    'This regional programme gives 500 beneficiaries introductory vocational skills across Sokoto, Kebbi and Zamfara States. It covers six project activity areas: soap and household products, leather production, footwear and shoemaking, bag making, beadwork and handicrafts, and eco-crafts. Training is practical and production-oriented rather than limited to theory.',
  allocationNote:
    'A perfectly equal split of 500 among three states is not possible, so the closest distribution is used: 167 in Sokoto, 167 in Kebbi and 166 in Zamfara. The allocation by vocational area is a planning proposal that spreads places as evenly as possible while keeping these state totals. If participants will choose their own skill, adjust it after registration.',
  contact: {
    email: 'Genskillrisevocationalhubltd@gmail.com',
    phone: '08160623658',
    address: 'NO. 15 NTA ROAD, OPP TASHAR ALU RUNJIN SAMBO AREA SOKOTO',
  },
  trainingAllocation: {
    practical: 70,
    theory: 20,
    assessment: 10,
    text: '70% practical training, 20% theory and demonstrations, 10% assessment and evaluation.',
  },
  objectives: [
    'Give beginners practical exposure to one selected vocational skill area.',
    'Develop safe and responsible use of tools, materials and equipment.',
    'Enable participants to produce or demonstrate a basic marketable product or skill output.',
    'Introduce product finishing, packaging, quality control and basic costing and pricing.',
    'Identify each participant’s next steps for continued practice, production or enterprise development.',
  ],
  cohortArrangement: [
    'Run one coordinated delivery plan in each state, with a state coordinator responsible for venue readiness, attendance, materials, safeguarding and reporting.',
    'Set up six vocational streams at each state location, subject to the availability of qualified trainers, tools, workstations and safe practical space.',
    'Each state stream will have about 27 to 28 participants under the proposed allocation.',
    'Where equipment or tasks need close supervision, split each stream into two practical subgroups of about 13 to 14 participants.',
    'Use a lead trainer and practical assistants as required by the activity, equipment and risk level. Confirm staffing only after a site and equipment assessment.',
    'Run the five-day curriculum for each cohort. If there are not enough trainers or workstations to run all streams at once, schedule additional cohorts or shifts rather than shortening hands-on practice.',
  ],
  programmeCalendar: [
    {
      date: 'Monday 7 December 2026',
      status: 'Core Training' as const,
      activity: 'Day 1: orientation, materials, tools and safety',
    },
    {
      date: 'Tuesday 8 to Thursday 10 December 2026',
      status: 'Core Training' as const,
      activity:
        'Days 2 to 4: pattern or formulation work, guided production, finishing and quality checks',
    },
    {
      date: 'Friday 11 December 2026',
      status: 'Core Training' as const,
      activity: 'Day 5: final production, practical assessment and product presentation',
    },
    {
      date: 'Saturday 12 and Sunday 13 December 2026',
      status: 'Reserve Days (To Be Confirmed)' as const,
      activity:
        'Reserve days for make-up sessions, product display and state reporting (to be confirmed by the programme owner)',
    },
  ],
  suggestedTimetable: [
    { time: '9:00 – 9:30', activity: 'Arrival, attendance, PPE and workstation preparation' },
    { time: '9:30 – 10:30', activity: 'Theory, demonstration and safety briefing' },
    { time: '10:30 – 1:00', activity: 'Guided practical production, part 1' },
    { time: '1:00 – 2:00', activity: 'Break' },
    { time: '2:00 – 3:30', activity: 'Practical production, part 2, and independent practice' },
    { time: '3:30 – 4:00', activity: 'Cleaning, product checks, reflection and daily records' },
  ],
  implementation: {
    before: [
      'Confirm the final participant list, state allocation, chosen vocational stream and accessibility needs.',
      'Inspect each venue and verify electricity, water, ventilation, storage, work surfaces, first aid and emergency arrangements.',
      'Confirm trainer competence and practical assistants for each trade.',
      'Prepare a bill of quantities for materials based on final enrolment and the actual practical project. Avoid buying materials before the product specification and participant numbers are confirmed.',
      'Prepare attendance sheets, consent and safeguarding procedures where relevant, daily trainer logs, practical assessment sheets and participant feedback forms.',
    ],
    during: [
      'Record attendance daily and monitor participation in practical tasks.',
      'Keep a record of materials issued, consumed and returned, and of products completed.',
      'Use the same assessment criteria across all three states so reporting is consistent.',
      'Photograph or document practical outputs with appropriate participant consent.',
      'Record incidents, equipment faults, learning challenges and corrective actions.',
    ],
    after: [
      'Complete a practical assessment for every participant and record the result.',
      'Compile state-level summaries of enrolment, attendance, completion, assessment results and product output.',
      'Organise a small product display or exhibition in each state, where feasible.',
      'Give participants a simple next-step plan for practice, mentorship, further training or enterprise development.',
      'Prepare one consolidated report comparing implementation across Sokoto, Kebbi and Zamfara.',
    ],
  },
  healthAndSafety: [
    {
      area: 'General Workshop Safety',
      detail:
        'Carry out a risk assessment for every practical activity and provide task-appropriate PPE, first aid, handwashing and safe tool storage.',
    },
    {
      area: 'Tools & Materials Supervision',
      detail:
        'Keep sharp tools, hot equipment, adhesives, solvents and chemicals under appropriate supervision.',
    },
    {
      area: 'Soap and Household Products',
      detail:
        'Use trainer-approved formulations and safety information. Do not improvise chemical combinations, and never mix bleach with acids or ammonia. Ensure suitable ventilation, eye protection and chemical-resistant gloves.',
    },
    {
      area: 'Leather and Footwear',
      detail:
        'Supervise cutting tools, machinery, adhesives and solvents, following manufacturer instructions and ventilation requirements.',
    },
    {
      area: 'Eco-Crafts',
      detail:
        'Use clean, safe materials only. Exclude contaminated containers, medical waste, electronic waste and containers that held unknown chemicals.',
    },
    {
      area: 'Take-Home Chemical Controls',
      detail:
        'Do not allow participants to take home chemical products unless the trainer has verified safe packaging, labelling and handling instructions.',
    },
  ],
  completionRequirements: [
    'Meet the attendance requirement set by the implementing organisation.',
    'Take part in demonstrations and practical exercises.',
    'Follow workshop safety and hygiene requirements.',
    'Complete the assigned practical output or demonstrated task.',
    'Submit the required basic product record, costing exercise or presentation, where relevant.',
  ],
  certificationText:
    'Participants who meet the attendance, safety, participation and practical assessment requirements may receive a certificate of completion naming this vocational area. The certificate recognises completion of a one-week introductory programme and does not represent a longer professional qualification.',
} as const;

export interface StateDistributionRow {
  id: 'sokoto' | 'kebbi' | 'zamfara';
  name: string;
  beneficiaries: number;
  share: string;
}

export const STATE_BENEFICIARY_DISTRIBUTION: StateDistributionRow[] = [
  { id: 'sokoto', name: 'Sokoto', beneficiaries: 167, share: '33.4%' },
  { id: 'kebbi', name: 'Kebbi', beneficiaries: 167, share: '33.4%' },
  { id: 'zamfara', name: 'Zamfara', beneficiaries: 166, share: '33.2%' },
];

export interface VocationalDayPlan {
  day: number;
  dayName: string;
  dateShort: string;
  focus: string;
  topics: string;
  practicalSession: string;
}

export interface VocationalCategory {
  id: 'soap' | 'leather' | 'footwear' | 'bags' | 'beadwork' | 'eco-crafts';
  sectionNumber: number;
  name: string;
  shortName: string;
  subtitle: string;
  plannedTotal: number;
  allocation: { sokoto: number; kebbi: number; zamfara: number };
  overview: string;
  objectives: string[];
  trainingPlan: VocationalDayPlan[];
  equipment: string[];
  assessment: { category: string; weight: number }[];
  expectedOutput: string;
  certification: string;
  pdfPages: string;
}

const STANDARD_OVERVIEW =
  'A beginner-level, production-oriented programme. Participants move from understanding materials and tools to guided practical production, finishing, quality checks and basic enterprise skills. The final product is matched to the trainer’s competence, the available equipment and the time available.';

const STANDARD_CERTIFICATION =
  'Participants who meet the attendance, safety, participation and practical assessment requirements may receive a certificate of completion naming this vocational area. The certificate recognises completion of a one-week introductory programme and does not represent a longer professional qualification.';

export const VOCATIONAL_CATEGORIES: VocationalCategory[] = [
  {
    id: 'soap',
    sectionNumber: 4,
    name: 'Soap and Household Products',
    shortName: 'Soap',
    subtitle: 'Liquid soap, bar soap and approved household cleaning products',
    plannedTotal: 84,
    allocation: { sokoto: 28, kebbi: 28, zamfara: 28 },
    overview: STANDARD_OVERVIEW,
    objectives: [
      'Identify common raw materials, tools and task-appropriate PPE.',
      'Understand measurement, ingredient roles, mixing sequence and batch consistency.',
      'Produce supervised sample products and carry out basic quality checks.',
      'Package, label, cost and present a product.',
    ],
    trainingPlan: [
      {
        day: 1,
        dayName: 'Monday',
        dateShort: 'Mon 7 Dec',
        focus: 'Foundation and safety',
        topics:
          'Introduction to household-product production; raw materials and their functions; measuring tools; hazard labels, PPE, ventilation, first aid, safe storage and batch records.',
        practicalSession:
          'Identify materials and tools; practise weighing and measuring with safe materials; complete a workshop safety checklist.',
      },
      {
        day: 2,
        dayName: 'Tuesday',
        dateShort: 'Tue 8 Dec',
        focus: 'Liquid soap',
        topics:
          'Formulation principles; ingredient roles; measurement; order of addition; mixing, dilution, settling and consistency.',
        practicalSession:
          'Trainer demonstrates an approved formulation; participants produce a small supervised batch and record quantities, steps and yield.',
      },
      {
        day: 3,
        dayName: 'Wednesday',
        dateShort: 'Wed 9 Dec',
        focus: 'Bar soap and other approved products',
        topics:
          'Introduction to bar-soap methods, moulding and setting/curing; overview of other approved household consumables.',
        practicalSession:
          'Observe or take part in a supervised bar-soap demonstration; prepare a sample where feasible; record observations.',
      },
      {
        day: 4,
        dayName: 'Thursday',
        dateShort: 'Thu 10 Dec',
        focus: 'Quality, packaging and costing',
        topics:
          'Basic quality checks, pH testing where appropriate, batch traceability, storage, labelling, packaging and costing.',
        practicalSession:
          'Check sample products; design a label; package a sample; calculate basic production cost and proposed price.',
      },
      {
        day: 5,
        dayName: 'Friday',
        dateShort: 'Fri 11 Dec',
        focus: 'Final production and assessment',
        topics: 'Revision of safe production, quality, customer needs and basic marketing.',
        practicalSession:
          'Produce and package a supervised sample; submit batch record, safety checklist, label and cost sheet; present the product.',
      },
    ],
    equipment: [
      'Weighing scale and measuring cylinders/cups',
      'Suitable mixing containers, stirrers and funnels',
      'Moulds and packaging containers',
      'Labels and batch-record sheets',
      'Chemical-resistant gloves, eye protection, apron and closed footwear',
      'Handwashing, spill-control and first-aid provisions',
    ],
    assessment: [
      { category: 'Safety and PPE', weight: 20 },
      { category: 'Measurement and process discipline', weight: 30 },
      { category: 'Product quality', weight: 20 },
      { category: 'Packaging and documentation', weight: 15 },
      { category: 'Costing and presentation', weight: 15 },
    ],
    expectedOutput:
      'A packaged liquid-soap sample and a bar-soap sample or demonstration output, depending on the approved method and safe facilities.',
    certification: STANDARD_CERTIFICATION,
    pdfPages: 'Pages 5–6',
  },
  {
    id: 'leather',
    sectionNumber: 5,
    name: 'Leather Production and Processing',
    shortName: 'Leather',
    subtitle: 'Basic leather craftsmanship, product design and locally made leather goods',
    plannedTotal: 84,
    allocation: { sokoto: 28, kebbi: 28, zamfara: 28 },
    overview: STANDARD_OVERVIEW,
    objectives: [
      'Identify leather types, qualities and suitable uses.',
      'Use basic leatherworking tools safely.',
      'Measure, mark, cut and prepare components from a simple pattern.',
      'Construct and finish a basic leather item.',
      'Inspect workmanship, estimate costs and present a locally made product.',
    ],
    trainingPlan: [
      {
        day: 1,
        dayName: 'Monday',
        dateShort: 'Mon 7 Dec',
        focus: 'Leather craft and safety',
        topics:
          'Introduction to leather craftsmanship; leather types; tools such as cutting mats, rulers, knives, awls, punches, needles and thread; safe tool handling.',
        practicalSession:
          'Identify materials and tools; practise marking and cutting on scrap; sketch a simple product and list materials.',
      },
      {
        day: 2,
        dayName: 'Tuesday',
        dateShort: 'Tue 8 Dec',
        focus: 'Pattern and preparation',
        topics:
          'Product dimensions, patterns, seam allowance, grain direction, marking, cutting and material-use planning.',
        practicalSession:
          'Create a paper pattern for a key holder, card sleeve or coin pouch; transfer the pattern; cut and organise components.',
      },
      {
        day: 3,
        dayName: 'Wednesday',
        dateShort: 'Wed 9 Dec',
        focus: 'Assembly and stitching',
        topics:
          'Joining methods, stitching holes, hand stitching, adhesive use, alignment and reinforcement.',
        practicalSession:
          'Practise straight-line stitching on scrap; assemble product components; attach simple fittings where appropriate.',
      },
      {
        day: 4,
        dayName: 'Thursday',
        dateShort: 'Thu 10 Dec',
        focus: 'Finishing and quality',
        topics: 'Edge finishing, burnishing, trimming, surface care, branding and quality inspection.',
        practicalSession:
          'Finish edges and surface; add a simple design detail; inspect and correct defects.',
      },
      {
        day: 5,
        dayName: 'Friday',
        dateShort: 'Fri 11 Dec',
        focus: 'Final product and enterprise',
        topics:
          'Production workflow, material costing, labour allowance, pricing, packaging and target customers.',
        practicalSession:
          'Complete one leather item; prepare a cost and price sheet; present the item and explain its design and target customer.',
      },
    ],
    equipment: [
      'Leather and scrap practice material',
      'Cutting mats, safety rulers and craft knives',
      'Awls, hole punches, needles and strong thread',
      'Patterns, clips, adhesives and edge-finishing tools',
      'Buckles, snaps or simple fittings',
      'Aprons, first aid and packaging',
    ],
    assessment: [
      { category: 'Material identification and safety', weight: 15 },
      { category: 'Pattern, measurement and cutting', weight: 25 },
      { category: 'Construction and stitching', weight: 30 },
      { category: 'Finishing and quality', weight: 20 },
      { category: 'Costing and presentation', weight: 10 },
    ],
    expectedOutput: 'One beginner leather product, such as a key holder, card sleeve or coin pouch.',
    certification: STANDARD_CERTIFICATION,
    pdfPages: 'Pages 7–8',
  },
  {
    id: 'footwear',
    sectionNumber: 6,
    name: 'Footwear and Shoemaking',
    shortName: 'Footwear',
    subtitle: 'Practical shoemaking, footwear production, finishing, repair and design',
    plannedTotal: 83,
    allocation: { sokoto: 28, kebbi: 28, zamfara: 27 },
    overview: STANDARD_OVERVIEW,
    objectives: [
      'Identify footwear types, materials, components and construction methods.',
      'Take basic foot measurements and understand fit.',
      'Prepare a simple pattern and cut suitable materials.',
      'Take part in the construction or assembly of a footwear sample.',
      'Carry out basic finishing or repair and assess quality.',
    ],
    trainingPlan: [
      {
        day: 1,
        dayName: 'Monday',
        dateShort: 'Mon 7 Dec',
        focus: 'Footwear fundamentals',
        topics:
          'Footwear design and repair opportunities; shoe anatomy; materials, adhesives, tools and workshop safety.',
        practicalSession:
          'Identify components and tools; examine sample shoes; select a beginner project.',
      },
      {
        day: 2,
        dayName: 'Tuesday',
        dateShort: 'Tue 8 Dec',
        focus: 'Measurement and pattern',
        topics: 'Foot measurement, sizing, fit, shoe lasts, patterns, material layout and cutting.',
        practicalSession:
          'Take basic foot measurements; prepare or adapt a simple pattern; mark and cut practice components.',
      },
      {
        day: 3,
        dayName: 'Wednesday',
        dateShort: 'Wed 9 Dec',
        focus: 'Upper preparation',
        topics:
          'Upper components, lining, reinforcement, joining, stitching, adhesive application and construction sequence.',
        practicalSession:
          'Prepare and join upper components; practise stitching or safe adhesive use on scrap; check symmetry.',
      },
      {
        day: 4,
        dayName: 'Thursday',
        dateShort: 'Thu 10 Dec',
        focus: 'Sole, finishing and repair',
        topics:
          'Sole and heel attachment methods, trimming, edge finishing, polishing and basic repair of loose seams or simple sole separation.',
        practicalSession:
          'Take part in supervised assembly; finish the sample; complete a basic repair exercise where suitable.',
      },
      {
        day: 5,
        dayName: 'Friday',
        dateShort: 'Fri 11 Dec',
        focus: 'Final project and assessment',
        topics: 'Revision of footwear components, fit, construction, safety, costing and after-sales service.',
        practicalSession:
          'Complete a footwear sample or defined construction stage; inspect fit and quality; present work and costing sheet.',
      },
    ],
    equipment: [
      'Foot measuring tape and size guide',
      'Shoe lasts, patterns and pattern paper',
      'Upper, lining, insole and outsole materials',
      'Cutting tools, scissors and cutting surface',
      'Needles, thread, pliers, punches and suitable adhesives',
      'Finishing tools, brushes and PPE',
    ],
    assessment: [
      { category: 'Footwear knowledge and safety', weight: 15 },
      { category: 'Measurement and pattern accuracy', weight: 20 },
      { category: 'Preparation and assembly', weight: 30 },
      { category: 'Finishing or repair quality', weight: 25 },
      { category: 'Costing and presentation', weight: 10 },
    ],
    expectedOutput:
      'A beginner footwear sample (fully or partially assembled, depending on equipment) and one demonstrated basic repair.',
    certification: STANDARD_CERTIFICATION,
    pdfPages: 'Pages 9–10',
  },
  {
    id: 'bags',
    sectionNumber: 7,
    name: 'Bag Making and Related Crafts',
    shortName: 'Bags',
    subtitle: 'Handbags, other bags, leather and fabric accessories, finishing and packaging',
    plannedTotal: 83,
    allocation: { sokoto: 28, kebbi: 27, zamfara: 28 },
    overview: STANDARD_OVERVIEW,
    objectives: [
      'Identify bag styles, materials and components.',
      'Prepare a simple design, pattern and material plan.',
      'Measure, cut and assemble fabric or leather components.',
      'Attach handles, lining, closures and accessories.',
      'Finish, package and cost a marketable bag.',
    ],
    trainingPlan: [
      {
        day: 1,
        dayName: 'Monday',
        dateShort: 'Mon 7 Dec',
        focus: 'Bag design and materials',
        topics:
          'Handbags, tote bags, purses and other bags; fabric, leather, lining, interfacing, zips, handles and hardware; tools and safety.',
        practicalSession:
          'Inspect sample bags; identify components; select a tote, pouch or purse; sketch the design and list materials.',
      },
      {
        day: 2,
        dayName: 'Tuesday',
        dateShort: 'Tue 8 Dec',
        focus: 'Pattern and cutting',
        topics: 'Dimensions, seam allowance, pattern drafting, lining, component layout and efficient cutting.',
        practicalSession:
          'Draft a simple pattern; measure, mark and cut outer material, lining and supporting pieces.',
      },
      {
        day: 3,
        dayName: 'Wednesday',
        dateShort: 'Wed 9 Dec',
        focus: 'Construction',
        topics:
          'Joining panels, seams and lining; zips, pockets, handles, closures, reinforcement and neat stitching.',
        practicalSession:
          'Assemble the bag body; attach lining, pocket or closure; fit handles or straps and check alignment.',
      },
      {
        day: 4,
        dayName: 'Thursday',
        dateShort: 'Thu 10 Dec',
        focus: 'Finishing and packaging',
        topics:
          'Trimming, pressing, cleaning, quality checks, branding, tags, packaging and product photography.',
        practicalSession:
          'Finish the product and correct defects; add a brand tag; package and photograph the bag.',
      },
      {
        day: 5,
        dayName: 'Friday',
        dateShort: 'Fri 11 Dec',
        focus: 'Final bag project',
        topics:
          'Design-to-production workflow, costing, pricing, customer profile, product range and sales channels.',
        practicalSession:
          'Complete one bag; prepare a cost sheet and selling price; present the finished product and its features.',
      },
    ],
    equipment: [
      'Fabric or leather, lining and interfacing',
      'Pattern paper, rulers, measuring tape and chalk',
      'Scissors, rotary cutter and cutting mat',
      'Sewing machine and accessories where available',
      'Needles, thread, zips, buckles, rings and snaps',
      'Iron/pressing equipment, labels and packaging',
    ],
    assessment: [
      { category: 'Design and material selection', weight: 15 },
      { category: 'Pattern and cutting accuracy', weight: 20 },
      { category: 'Assembly and construction', weight: 35 },
      { category: 'Finishing and packaging', weight: 20 },
      { category: 'Costing and presentation', weight: 10 },
    ],
    expectedOutput:
      'One finished beginner tote bag, pouch, purse or handbag, depending on available tools and materials.',
    certification: STANDARD_CERTIFICATION,
    pdfPages: 'Pages 11–12',
  },
  {
    id: 'beadwork',
    sectionNumber: 8,
    name: 'Beadwork and Handicrafts',
    shortName: 'Beadwork',
    subtitle: 'Bead production, decorative crafts and marketable traditional and contemporary products',
    plannedTotal: 83,
    allocation: { sokoto: 28, kebbi: 28, zamfara: 27 },
    overview: STANDARD_OVERVIEW,
    objectives: [
      'Identify bead types, threads, wires, findings and tools.',
      'Apply colour selection, pattern planning and measurement.',
      'Use basic stringing, looping, knotting and joining techniques.',
      'Produce at least two simple bead or decorative items.',
      'Finish, package, cost and present handmade products.',
    ],
    trainingPlan: [
      {
        day: 1,
        dayName: 'Monday',
        dateShort: 'Mon 7 Dec',
        focus: 'Beads and handicrafts',
        topics:
          'Beadwork and traditional/contemporary crafts; bead types and sizes; thread, wire, clasps, hooks, pliers and needles; colour and pattern design.',
        practicalSession:
          'Sort beads and findings; create colour combinations; sketch a bracelet and a second product idea.',
      },
      {
        day: 2,
        dayName: 'Tuesday',
        dateShort: 'Tue 8 Dec',
        focus: 'Basic beadwork',
        topics:
          'Measurement, sizing, pattern sequence, stringing, knotting, looping and simple wirework; securing ends and clasps.',
        practicalSession:
          'Practise techniques on sample strands; make a simple bracelet or anklet; check fit and fastening.',
      },
      {
        day: 3,
        dayName: 'Wednesday',
        dateShort: 'Wed 9 Dec',
        focus: 'Decorative craft production',
        topics:
          'Repeating patterns, symmetry, combining materials, earrings, necklaces, key holders and decorative accessories.',
        practicalSession:
          'Produce a second item such as earrings, a necklace or a key holder; practise neat finishing and secure joining.',
      },
      {
        day: 4,
        dayName: 'Thursday',
        dateShort: 'Thu 10 Dec',
        focus: 'Finishing and product range',
        topics:
          'Quality checks, secure joins, even spacing, comfort, durability, coordinated sets, packaging, labels and care instructions.',
        practicalSession:
          'Finish and clean products; create a coordinated set or display card; package products.',
      },
      {
        day: 5,
        dayName: 'Friday',
        dateShort: 'Fri 11 Dec',
        focus: 'Final showcase',
        topics: 'Revision of techniques, design, production standards, costing, pricing and target customers.',
        practicalSession:
          'Complete one selected item to presentation standard; display at least two items; submit a cost sheet and present the products.',
      },
    ],
    equipment: [
      'Assorted beads and decorative materials',
      'Beading thread, nylon, elastic cord and craft wire',
      'Beading needles, scissors, pliers and cutters',
      'Clasps, hooks, jump rings and key rings',
      'Rulers, design boards and storage trays',
      'Display cards, boxes, labels and packaging',
    ],
    assessment: [
      { category: 'Material identification and design', weight: 15 },
      { category: 'Technique and construction', weight: 30 },
      { category: 'Product quality and finishing', weight: 25 },
      { category: 'Creativity and presentation', weight: 20 },
      { category: 'Costing and explanation', weight: 10 },
    ],
    expectedOutput:
      'At least two finished items, such as a bracelet, necklace, earrings, key holder or decorative craft.',
    certification: STANDARD_CERTIFICATION,
    pdfPages: 'Pages 13–14',
  },
  {
    id: 'eco-crafts',
    sectionNumber: 9,
    name: 'Eco-Crafts and Other Approved Businesses',
    shortName: 'Eco-crafts',
    subtitle: 'Environmentally conscious craft products, recycling and reuse of suitable materials',
    plannedTotal: 83,
    allocation: { sokoto: 27, kebbi: 28, zamfara: 28 },
    overview: STANDARD_OVERVIEW,
    objectives: [
      'Understand reuse, recycling, waste reduction and responsible production.',
      'Identify safe, clean reusable materials.',
      'Design a useful product from recovered or low-cost materials.',
      'Apply preparation, construction, finishing and quality checks.',
      'Package, cost and present an eco-craft product.',
    ],
    trainingPlan: [
      {
        day: 1,
        dayName: 'Monday',
        dateShort: 'Mon 7 Dec',
        focus: 'Eco-crafts and materials',
        topics:
          'Eco-crafts, reuse, recycling and waste reduction; suitable fabric offcuts, paper/cardboard, selected plastics and jars; sorting, cleaning, drying and safe storage.',
        practicalSession:
          'Sort sample materials; assess safety and suitability; sketch a product idea and prepare a material plan.',
      },
      {
        day: 2,
        dayName: 'Tuesday',
        dateShort: 'Tue 8 Dec',
        focus: 'Preparation and techniques',
        topics:
          'Cleaning and preparing reusable materials; cutting, joining, weaving, folding, shaping and fastening; reducing waste.',
        practicalSession:
          'Prepare selected materials; practise two construction techniques; create a prototype or component.',
      },
      {
        day: 3,
        dayName: 'Wednesday',
        dateShort: 'Wed 9 Dec',
        focus: 'Product production',
        topics:
          'Design refinement, strength, function, appearance, combining materials and correcting faults.',
        practicalSession:
          'Produce a reusable fabric tote, paper/card organiser, decorative container or other approved upcycled accessory; test basic function.',
      },
      {
        day: 4,
        dayName: 'Thursday',
        dateShort: 'Thu 10 Dec',
        focus: 'Finishing and sustainability',
        topics:
          'Quality inspection, low-waste packaging, honest product claims, costing, pricing and responsible sourcing.',
        practicalSession:
          'Finish and package the product; prepare a label explaining reused materials and care; calculate cost and selling price.',
      },
      {
        day: 5,
        dayName: 'Friday',
        dateShort: 'Fri 11 Dec',
        focus: 'Final showcase',
        topics: 'Revision of sustainability principles, production workflow, customer needs and promotion.',
        practicalSession:
          'Complete one eco-craft product; present its use and environmental value; submit a material record and cost sheet.',
      },
    ],
    equipment: [
      'Clean reusable fabric, paper, cardboard, jars or other selected materials',
      'Scissors, rulers, cutting mats and supervised craft knives',
      'Glue, thread, needles, fasteners and joining materials',
      'Cleaning supplies, drying/storage trays and gloves as needed',
      'Finishing materials and reusable packaging',
      'Labels, display materials and costing sheets',
    ],
    assessment: [
      { category: 'Reuse knowledge and safe material selection', weight: 20 },
      { category: 'Design and planning', weight: 15 },
      { category: 'Construction and product function', weight: 30 },
      { category: 'Finishing and sustainability', weight: 20 },
      { category: 'Costing and presentation', weight: 15 },
    ],
    expectedOutput:
      'One finished, useful eco-craft product made primarily from suitable reusable or recycled materials.',
    certification: STANDARD_CERTIFICATION,
    pdfPages: 'Pages 15–16',
  },
];
