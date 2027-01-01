import type { StageId } from "./stages";

export type Group = "Design" | "Engineering" | "Site";

/** What kind of picture it is, shown in its caption. */
export const credits = { design: "3D design", drawing: "Drawing", site: "Site photo", stock: "Stock photo" };
export type Credit = keyof typeof credits;

export interface Service {
  slug: string;
  title: string;
  group: Group;
  image: string;
  /** Plain description of the picture. */
  alt: string;
  credit: Credit;
  summary: string;
  body: string;
  get: string[];
  bring: string[];
  stage: StageId;
  related: string[];
}

const p = (name: string) => `/images/work/${name}.webp`;

export const services: Service[] = [
  {
    slug: "architectural-design", title: "Architectural design", group: "Design", image: p("courtyard-house-front"), alt: "Tiled-roof house with a covered terrace and garden pavilion", credit: "design",
    summary: "Plans and elevations for houses, apartments and shops.",
    body: "A good plan starts with the plot: which side gets the morning sun, where the road is, and how the family moves through the day. The rooms are arranged around that, and the elevation grows out of the plan instead of being pasted on it.",
    get: ["Floor plans for every level", "Front and side elevations", "Sections showing heights and stairs", "Door and window schedule"],
    bring: ["Plot size and papers", "A list of rooms", "Pictures of houses you like"], stage: "plan", related: ["2d-3d-visualization", "rcc-structural-design", "municipal-approval-drawings"],
  },
  {
    slug: "2d-3d-visualization", title: "2D and 3D visualization", group: "Design", image: p("balcony-house-above"), alt: "House with glass balconies seen from above", credit: "design",
    summary: "See the elevation and the rooms before work starts.",
    body: "Drawings are hard to read if you don't read them every day. A 3D view shows the same house as you will see it from the road, with its colours, materials and shadows, so decisions are made on a picture and not on a half-built wall.",
    get: ["3D view of the front elevation", "Colour and material options", "2D presentation plans", "Interior views where needed"],
    bring: ["Your approved or draft plan", "Colours and materials you prefer"], stage: "plan", related: ["architectural-design", "interior-design", "landscape"],
  },
  {
    slug: "interior-design", title: "Interior design solutions", group: "Design", image: p("floor-three-bedroom-kitchen"), alt: "Three-bedroom home seen from above without its roof", credit: "design",
    summary: "Furniture layouts, finishes and lighting for each room.",
    body: "Interiors work best when they are planned with the building. Switches land beside the bed, the kitchen platform fits the window, and the false ceiling doesn't fight a beam. The same approach works for a flat or a house that is already finished.",
    get: ["Furniture layout for each room", "Ceiling and lighting plan", "Kitchen and wardrobe drawings", "Material and colour selection"],
    bring: ["Room sizes or a plan", "Furniture you want to keep", "A budget range"], stage: "finish", related: ["2d-3d-visualization", "cost-estimation", "repair-and-maintenance"],
  },
  {
    slug: "landscape", title: "Landscape", group: "Design", image: p("garden-pavilion"), alt: "Garden pavilion, planting and boundary wall beside a house", credit: "design",
    summary: "Entrance, garden, paving and compound wall.",
    body: "The ground between the gate and the door is the first thing a visitor sees. It also has to carry rainwater away from the house, park a car and survive summer. Levels, paving and planting are drawn together so that they don't undo each other.",
    get: ["Site layout with levels", "Paving and compound wall details", "Planting positions", "Outdoor lighting points"],
    bring: ["Site plan or plot sketch", "Parking needs"], stage: "finish", related: ["architectural-design", "construction-contracting"],
  },
  {
    slug: "rcc-structural-design", title: "RCC structural design", group: "Engineering", image: p("structure-drawing"), alt: "Footing layout and column steel details", credit: "drawing",
    summary: "Footings, columns, beams and slabs, sized and detailed.",
    body: "The frame is what stays when everything else is changed. Footings are sized for the soil and the load, and columns are placed where the plan can hide them. The drawings tell the site exactly which bar goes where, with its size and spacing.",
    get: ["Column and footing layout", "Beam and slab reinforcement details", "Staircase details", "Bar bending information for site"],
    bring: ["Architectural plan", "Soil report, if you have one", "Plans for future floors"], stage: "frame", related: ["technical-drawings", "project-supervision", "cost-estimation"],
  },
  {
    slug: "technical-drawings", title: "Technical drawings", group: "Engineering", image: p("section-drawing"), alt: "Section through a four-storey building with its stairs", credit: "drawing",
    summary: "Working drawings that a site team can build from.",
    body: "Most site mistakes begin as a missing dimension. Working drawings give masons, bar benders, electricians and plumbers the numbers they need, so nobody has to guess on the day.",
    get: ["Centre line and column marking plan", "Dimensioned working plans", "Electrical and plumbing layouts", "Stair, toilet and kitchen details"],
    bring: ["The approved plan", "Any existing drawings"], stage: "plan", related: ["rcc-structural-design", "municipal-approval-drawings", "project-supervision"],
  },
  {
    slug: "municipal-approval-drawings", title: "Municipal approval drawings", group: "Engineering", image: p("approval-drawing"), alt: "Front elevation and section for an approval set", credit: "drawing",
    summary: "Submission drawings prepared for building permission.",
    body: "Permission drawings follow the local rules on setbacks, height and built-up area. They are prepared in the format the office asks for, from the same plan that will be built, so the paper and the building match.",
    get: ["Submission plan set", "Area calculations", "Site and location plan", "Corrections if the office raises queries"],
    bring: ["Ownership papers", "Property card or 7/12 extract", "Plot measurement plan"], stage: "plan", related: ["architectural-design", "technical-drawings"],
  },
  {
    slug: "cost-estimation", title: "Cost estimation", group: "Engineering", image: p("apartment-plan"), alt: "Furnished floor plan with room sizes", credit: "drawing",
    summary: "Quantities and costs worked out from the drawings.",
    body: "An estimate is only as good as the drawing behind it. Concrete, steel, brick and finishes are measured item by item, so you can see where the money goes and what changes if you change a finish.",
    get: ["Item-wise quantity sheet", "Cost estimate by stage", "Comparison of finish options"],
    bring: ["Plans, or a plot size for a first figure", "The finish level you expect"], stage: "plinth", related: ["rcc-structural-design", "construction-contracting"],
  },
  {
    slug: "construction-contracting", title: "Construction contracting", group: "Site", image: p("slab-check"), alt: "Formwork being checked before a slab is cast", credit: "site",
    summary: "Labour, material and site work from footing to handover.",
    body: "One team takes the building from the marked plot to the finished house. Because the same office drew it, a question on site is answered from the drawing and not by three people on the phone.",
    get: ["Site set-up and marking", "Structure, brickwork and plaster", "Flooring, doors, windows and paint", "Final round and handover"],
    bring: ["Approved drawings", "Agreed scope and estimate", "Site access, water and power"], stage: "brick", related: ["project-supervision", "cost-estimation", "rcc-structural-design"],
  },
  {
    slug: "project-supervision", title: "Project supervision", group: "Site", image: p("slab-team"), alt: "Team on slab formwork with drawings in hand", credit: "site",
    summary: "Checks at the moments that can't be repeated.",
    body: "Steel disappears inside concrete and pipes disappear behind plaster. Supervision means somebody qualified looks at them first. It suits owners who have their own contractor and want the work checked against the drawings.",
    get: ["Layout and level checks", "Steel checks before each pour", "Brickwork and plaster checks", "Site notes with photos"],
    bring: ["The construction drawings", "Your contractor's contact and schedule"], stage: "frame", related: ["construction-contracting", "technical-drawings"],
  },
  {
    slug: "repair-and-maintenance", title: "Repair and maintenance", group: "Site", image: "/images/photos/renovation.webp", alt: "Room stripped back during renovation", credit: "stock",
    summary: "Leaks, cracks, extensions and renovation of older buildings.",
    body: "A crack or a damp patch is a symptom. The cause is found first, whether that is the terrace, a pipe or the structure, and then the repair is chosen to suit it. Extensions are checked against what the existing frame can carry.",
    get: ["Site visit and diagnosis", "Repair method and estimate", "Waterproofing and crack repair", "Extensions and alterations"],
    bring: ["Photos of the problem", "Age of the building", "Old drawings, if they exist"], stage: "handover", related: ["cost-estimation", "interior-design", "rcc-structural-design"],
  },
];

export const groups: { name: Group; line: string }[] = [
  { name: "Design", line: "What it looks like and how you live in it." },
  { name: "Engineering", line: "What holds it up and what gets it approved." },
  { name: "Site", line: "What turns the drawing into a building." },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
