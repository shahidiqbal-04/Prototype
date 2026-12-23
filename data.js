// Starting content, taken from the current finearcconstruction.com. Anything saved in the admin portal replaces it.
const BASE = {
  contact: {
    phone: '+92 331 5595534', whatsapp: '923315595534', email: 'finearc.constuction@gmail.com',
    address: 'Main PWD, PWD Housing Scheme, Islamabad', hours: 'Monday to Saturday, 9am to 8pm',
    facebook: '', instagram: '', linkedin: '', twitter: ''
  },
  company: {
    headline: 'Homes, plazas and mosques, built in Islamabad.',
    intro: 'Fine Arc Construction takes your project from the first drawing to the final handover, with a one-year workmanship guarantee.',
    years: '15+', clients: '1.5k', projects: '1k', staff: '150+',
    mission: 'Alhamdulillah, our mission is to place our clients at the heart of everything we do. We approach each project with sincerity, integrity, and an unwavering commitment to excellence.'
  },
  projects: [
    { id: 'farm-render', title: '5 Kanal farmhouse', category: 'Residential', status: 'Under construction', date: '', location: 'Gulberg Greens, Islamabad', featured: true, visible: true, photos: ['farm-render'],
      summary: 'A farmhouse with a private swimming pool, landscaped gardens and a secure garage. Outdoor and indoor spaces are planned together, using modern architectural elements and high-quality materials.',
      specs: 'Land area: 5 Kanal\nAmenities: Pool, garden, garage\nBuild time: 22 months' },
    { id: 'corner-house', title: '1 Kanal corner house', category: 'Residential', status: 'Completed', date: 'June 2025', location: 'Bahria Town Phase 7', featured: true, visible: true, photos: ['corner'],
      summary: 'A corner-plot family home with open-plan living areas, en-suite bedrooms and large windows. The corner position gives it better ventilation, more privacy and a distinctive facade.',
      specs: 'Land area: 1 Kanal (approx. 500 sq. yards)\nRooms: 5 bedrooms, 6 bathrooms, drawing, dining, TV lounge\nFeatures: Modern elevation, spacious lawn, imported fixtures\nBuild time: 18 months' },
    { id: 'markaz', title: 'New Tablighi Markaz', category: 'Religious', status: 'Completed', date: 'January 2025', location: 'Islamabad', featured: true, visible: true, photos: ['markaz'],
      summary: 'A purpose-built mosque complex designed for thousands of worshippers, with large prayer halls, ablution areas and rooms for teaching. Traditional Islamic arches are built with modern construction techniques.',
      specs: 'Facilities: Wudu areas, parking, religious classrooms\nBuild time: 50 months' },
    { id: 'plaza', title: '15 Marla commercial building', category: 'Commercial', status: 'Completed', date: 'March 2023', location: 'Bahria Town Phase 4', featured: true, visible: true, photos: ['plaza'],
      summary: 'Gray structure for a multi-storey plaza planned for shops and offices, with underground parking and a lift, plus provision for power backup and security.',
      specs: 'Scope: Gray structure\nLand area: 15 Marla\nAmenities: Underground parking, lift\nBuild time: 20 months' },
    { id: 'farm-2022', title: '5 Kanal farmhouse, main residence', category: 'Residential', status: 'Completed', date: 'January 2022', location: 'Gulberg Greens, Islamabad', featured: true, visible: true, photos: ['farm', 'marble'],
      summary: 'A farmhouse set in landscaped lawns with space for events. The main residence has spacious living areas and high-end finishes.',
      specs: 'Land area: 5 Kanal\nAmenities: Pool, garden, garage' },
    { id: 'roof', title: 'House roof waterproofing', category: 'Waterproofing', status: 'Completed', date: 'June 2025', location: 'Bahria Town Phase 7', featured: false, visible: true, photos: ['roof'],
      summary: 'Roof waterproofing to protect the house from monsoon rain and summer heat.',
      specs: 'Service: Roof waterproofing\nBuild time: 2 weeks' },
    { id: 'brick-house', title: '10 Marla brick house', category: 'Residential', status: 'Completed', date: 'October 2019', location: 'Bahria Town Phase 7', featured: false, visible: true, photos: ['brick'],
      summary: 'Enhancement work on a brick house to protect it against monsoon rain and intense heat, improving both its durability and its appearance.',
      specs: 'Land area: 10 Marla\nNearby: Park, mosque and school\nBuild time: 24 months' }
  ],
  team: [
    { id: 'tanvir', name: 'Tanvir Ahmad', role: 'Founder', bio: 'Founded Fine Arc Construction and set its commitment to honest, quality work.', photos: ['tanvir'], visible: true },
    { id: 'usama', name: 'Usama Siddiqi', role: 'Chief Operations Officer', bio: 'Runs day-to-day operations so projects are delivered on time and within budget.', photos: ['usama'], visible: true },
    { id: 'ahmad', name: 'Muhammad Ahmad', role: 'Director', bio: 'Sets the company’s direction and leads it towards its goals.', photos: ['ahmad'], visible: true },
    { id: 'obaid', name: 'Obaid Ullah Siddiqi', role: 'Director of Development & Planning', bio: 'Leads project planning and development strategy.', photos: ['obaid'], visible: true }
  ],
  reviews: [
    { id: 'ayesha', name: 'Ayesha Khan', role: 'Homeowner, F-11', stars: '4.5', visible: true, text: 'Fine Arc Construction turned our vision into reality with exceptional craftsmanship and attention to detail. Our new home in F-11 looks stunning and feels like a dream come true. Extremely professional and dependable!' },
    { id: 'bilal', name: 'Bilal Qureshi', role: 'Business owner, Blue Area', stars: '4', visible: true, text: 'We hired them for a commercial building in Blue Area, and the results were impressive. From planning to execution, everything was smooth. There were minor delays, but their team handled it very professionally.' },
    { id: 'usama-h', name: 'Usama Hameed', role: 'Architect, G-13', stars: '4.5', visible: true, text: 'Their quality of work and project handling in G-13 was top-notch. I especially appreciated the transparent communication and modern design aesthetics. Highly recommend Fine Arc Construction for any project!' }
  ],
  services: [
    { id: 'residential', title: 'Residential construction', photos: ['corner'], category: 'Residential', visible: true, short: 'Custom homes through to multi-unit developments, planned around how you live.', items: 'Houses and bungalows\nFarmhouses\nMulti-family housing\nLuxury residences\nApartment complexes\nHousing developments', steps: 'Plot visit: We look at the plot, the level and the access.\nDrawings: Rooms, structure and budget are agreed on paper.\nBuild: Gray structure first, then finishing.\nHandover: Final checks, keys and your one-year guarantee.' },
    { id: 'commercial', title: 'Commercial construction', photos: ['plaza'], category: 'Commercial', visible: true, short: 'Offices, shops and plazas built to your business plan, timeline and budget.', items: 'Plazas and business hubs\nOffice buildings\nRetail centers\nHospitality\nWarehouses\nIndustrial complexes', steps: 'Business plan: We start with how the building has to earn.\nDesign: Floors, parking, lift and services are fixed early.\nStructure: Columns and slabs, floor by floor.\nFit-out: Shops and offices finished ready to open.' },
    { id: 'religious', title: 'Religious facilities', photos: ['markaz'], category: 'Religious', visible: true, short: 'Mosques and teaching spaces with the right architecture, acoustics and flow for the community.', items: 'Mosques\nPrayer halls\nMadrasas and classrooms\nWudu areas\nHistoric renovation', steps: 'Community brief: Numbers, prayer lines and wudu capacity.\nDesign: Qibla, arches, light and sound.\nBuild: Work is planned around prayer times.\nHandover: Ready for the first congregation.' },
    { id: 'waterproofing', title: 'Waterproofing and insulation', photos: ['roof'], category: 'Waterproofing', visible: true, short: 'Protection from monsoon damp and summer heat for homes and commercial buildings.', items: 'Roof waterproofing\nBasement and foundation\nThermal insulation\nAcoustic insulation\nBathrooms and tanks\nDamp control', steps: 'Inspection: We find where the water is getting in.\nPreparation: Cracks, joints and slopes are repaired.\nTreatment: Membrane or coating, up every edge.\nTest: The surface is checked before it is covered.' },
    { id: 'renovation', title: 'Renovation and improvement', photos: ['ceiling'], category: 'Renovation', visible: true, short: 'Update a dated space, repair the structure or transform a whole property.', items: 'Remodeling\nStructural repair\nInterior upgrades\nFacade improvements\nExtra floors and extensions\nRestoration', steps: 'Survey: What to keep, what to repair, what to remove.\nPlan: Phases, so you can live or trade through the work.\nWork: Structure and services first, surfaces last.\nHandover: Clean, checked and guaranteed.' },
    { id: 'solar', title: 'Solar projects', photos: ['solar-roof'], category: 'Solar', visible: true, short: 'Solar design and installation for homes and businesses, with or without batteries.', items: 'Residential panels\nCommercial solar\nGrid-tied systems\nOff-grid systems\nBattery storage\nSolar water heating\nMaintenance', steps: 'Load check: We read your bills and your roof.\nDesign: Panel layout, inverter and wiring.\nInstallation: Mounts fixed without harming the waterproofing.\nSupport: Cleaning and maintenance after switch-on.' },
    { id: 'specialized', title: 'Specialized construction', photos: ['marble'], category: 'Specialized', visible: true, short: 'Projects that need unusual methods, materials or fabrication.', items: 'Pools and aquatic facilities\nPre-engineered metal buildings\nStructural fabrication\nGreen construction\nGreenhouses\nAthletic facilities', steps: 'Study: What makes this job different.\nEngineering: Drawings and specialist input.\nFabrication: Parts made and checked before site.\nAssembly: Installed, tested and handed over.' },
    { id: 'landscape', title: 'Landscape and site work', photos: ['farm-render'], category: 'Landscape', visible: true, short: 'From site preparation and drainage to finished gardens and water features.', items: 'Site preparation\nGrading and excavation\nDrainage\nRetaining walls\nLandscaping\nDriveways and paving\nWater features', steps: 'Levels: Slope and drainage come first.\nGroundwork: Excavation, walls and services.\nHardscape: Paths, driveways and pools.\nPlanting: Lawns, trees and lighting.' }
  ],
  posts: [
    { id: 'materials-5-marla', title: 'How much material does a 5 Marla house need?', category: 'Planning', date: '2026-12-21', photos: ['kiln'], visible: true, excerpt: 'Bricks, cement, steel, sand and crush for a double-storey house, and why every estimate you hear is different.',
      body: `Ask three people how many bricks a 5 Marla house takes and you will get three answers. They can all be right, because the plot size does not decide the material. The covered area does.

## Start with covered area
Covered area is the total floor area you build, on every floor. A 5 Marla plot of 1,125 square feet, with 75% covered on two floors, gives about 1,690 square feet. Cover more of the plot, or add a floor, and every number below goes up.

## A typical double-storey gray structure
For about 1,690 square feet, our calculator gives:
- Bricks: about 47,500
- Cement: about 725 bags of 50 kg
- Steel: about 4.5 tonnes
- Sand: about 3,050 cubic feet
- Crush: about 2,100 cubic feet

Published guides for the same kind of house range from about 650 to 850 bags of cement and 50,000 to 60,000 bricks, so treat any single figure as a planning number.

## What changes the total
- Soil: weak ground needs deeper foundations and more concrete.
- Wall thickness: 9-inch walls use about twice the bricks of 4.5-inch walls.
- Structure: a full column-and-beam frame needs more steel than load-bearing walls.
- Basements: they need far more concrete and steel per square foot.

## Before you order
Get the bill of quantities from your structural drawings. It is the only list you should buy from. Until then, use the calculator to plan your budget and to check whether a quote makes sense.` },
    { id: 'marla-kanal', title: 'Marla and Kanal: why the same plot can be two sizes', category: 'Buying land', date: '2026-12-16', photos: ['bahria'], visible: true, excerpt: 'A Marla can mean 225, 250 or 272 square feet. Check which one your society uses before you pay.',
      body: `A Marla is a traditional measure, and it is not the same everywhere. The difference is big enough to change the house you can build.

## The three sizes you will meet
- 225 square feet: used by many modern housing societies.
- 250 square feet: used by some schemes and cities.
- 272.25 square feet: the older full measure, still used in many official land records.

A Kanal is 20 Marla. That makes a Kanal 4,500, 5,000 or 5,445 square feet, depending on the Marla.

## What it means for a 10 Marla plot
At 225 square feet you get 2,250. At 272.25 you get about 2,720. That is a difference of roughly 470 square feet, about the size of two large bedrooms.

## Ask these before you buy
- What are the plot dimensions in feet?
- Which Marla size does the society use?
- How much of the plot can be covered on the ground floor?
- How many floors are allowed?

Dimensions in feet settle every argument. Ask for them in writing.` },
    { id: 'monsoon-roof', title: 'Get your roof ready before the monsoon', category: 'Maintenance', date: '2026-12-09', photos: ['roof'], visible: true, excerpt: 'Most leaks start at edges, joints and drains. Six checks to make while the weather is dry.',
      body: `Waterproofing works best on a dry roof, so the time to do it is months before the rain. Most leaks do not come through the middle of a slab. They start at the edges.

## Six checks
- Corners: look where the roof meets the parapet wall.
- Cracks: mark any crack you can see, and check whether it grows.
- Slope: pour a bucket of water and see whether it reaches the drain.
- Drains: clear leaves and cement, and check the pipe is not blocked.
- Pipes and tank bases: every pipe through the slab is a possible leak.
- Ceilings below: stains and flaking paint show where water already gets in.

## What a proper treatment includes
The surface is cleaned, cracks and joints are repaired, and the slope is corrected. The membrane or coating then runs across the roof and up the parapet, so water cannot get behind the edge.

## Combine it with insulation
If the roof is being treated anyway, it is a good time to add insulation. It keeps the top floor cooler in summer and protects the waterproofing from the sun.` },
    { id: 'gray-structure', title: 'What is included in a gray structure?', category: 'Building basics', date: '2026-12-02', photos: ['farm'], visible: true, excerpt: 'The words mean different things to different contractors. Here is what to agree in writing.',
      body: `Gray structure is the building before finishing: the part that carries the load and keeps the weather out. The trouble is that contractors draw the line in different places.

## Usually included
- Excavation and foundations
- Columns, beams and roof slabs
- Brick walls and plaster
- Stairs and the parapet
- Underground water tank
- Pipes and conduits inside walls and slabs

## Often left out
- Boundary wall and gate
- Doors and window frames
- Roof waterproofing
- Electrical cables and fittings
- Floor screed

## Agree it in writing
Ask for the list above with a yes or no beside each line, together with the grade of steel, the class of brick and the concrete mix. Two quotes can only be compared when they cover the same things.` }
  ],
  calc: { bricks: '28', cement: '0.43', steel: '2.7', sand: '1.8', crush: '1.25', range: '15', p_bricks: '', p_cement: '', p_steel: '', p_sand: '', p_crush: '' },
  checks: {}
};

const CREDITS = [
  ['bahria', 'Bahria Town, Rawalpindi', 'King Eliot', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Bahria_Town_Rawalpindi_3.jpg'],
  ['kiln', 'Brick kiln, Punjab', 'chsufyan8', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Bricks_-_panoramio_(1).jpg'],
  ['solar-roof', 'Rooftop solar, SITE area, Karachi', 'Crosji', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:SITE_Karachi.jpg'],
  ['solar-fit', 'Solar installation', 'USAID Pakistan', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Man_installating_a_solar_panel.jpg'],
  ['faisal', 'Faisal Mosque, Islamabad', 'Shoaib Zafar', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Faisal_Mosque_snuggled_in_the_hills_of_Margalla.jpg'],
  ['dusk', 'Islamabad from the Margalla Hills', 'Imrankhakwani', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Faisal_Mosque_at_dusk_seen_from_Margalla_Hills.jpg']
];
const LICENSES = { 'CC BY-SA 4.0': 'https://creativecommons.org/licenses/by-sa/4.0/', 'CC BY 3.0': 'https://creativecommons.org/licenses/by/3.0/' };

const PICKER = [
  ['I have an empty plot', 'residential', 'Start with a plot visit. Use the material calculator first, so you know the size of the job before we meet.', 'calculator', 'Estimate my materials'],
  ['My roof or walls leak', 'waterproofing', 'Send us photos on WhatsApp. We inspect first, because the wet patch is rarely where the water gets in.', 'contact', 'Ask for an inspection'],
  ['My house feels dated', 'renovation', 'We survey what can stay and what must go, then plan the work in phases so you can keep living there.', 'contact', 'Plan a renovation'],
  ['I want to build a plaza', 'commercial', 'Bring the plot size and what you want to rent or run. Parking, lifts and floors are decided from there.', 'contact', 'Discuss the plot'],
  ['My electricity bills are too high', 'solar', 'Have your last few bills ready. They tell us the system size, and your roof tells us the layout.', 'contact', 'Ask about solar'],
  ['We need a mosque or madrasa', 'religious', 'Tell us how many worshippers you expect. Prayer lines and wudu capacity shape everything else.', 'contact', 'Talk to our team']
];
const FAQ = [
  ['How long does a house take to build?', 'It depends on size and finish. Our 1 Kanal corner house in Bahria Town Phase 7 took 18 months.'],
  ['Do you take gray structure work only?', 'Yes. Our 15 Marla commercial building in Bahria Town Phase 4 was a gray structure project.'],
  ['Is the work guaranteed?', 'Every project comes with a one-year workmanship guarantee.'],
  ['How do I know how much material I need?', 'The material calculator gives a planning estimate from your plot size. The final quantities come from your structural drawings.']
];

const STEPS = [
  ['Drawings', 'We start with your plot, your budget and the plans, so the design is agreed before work begins on site.'],
  ['Gray structure', 'Foundations, columns and slabs go up floor by floor. This is the strength of the building.'],
  ['Finishing', 'Walls, windows, flooring and fixtures. Quality materials, fitted by trained staff.'],
  ['Handover', 'You get the keys and a one-year workmanship guarantee.']
];

const REASONS = [
  ['1 year', 'workmanship guarantee on every project'],
  ['Quality materials', 'chosen for long-lasting durability'],
  ['Trained team', 'skilled workers delivering precision'],
  ['Deadlines respected', 'and budgets with them'],
  ['Clear communication', 'and quick support at every step']
];
