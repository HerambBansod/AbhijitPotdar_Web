/**
 * Designs taken from Abhijit's Instagram posts.
 * To add one: put its pictures in public/images/work and copy an entry.
 * `place`, `year` and `area` are optional and only show when they are filled in.
 */
export type Kind = "Houses" | "Apartments" | "Halls" | "Layouts";

export interface Project {
  slug: string;
  title: string;
  kind: Kind;
  /** What the pictures are, for example "3D design" or "Completed building". */
  stage: string;
  image: string;
  alt: string;
  summary: string;
  body: string[];
  gallery: { src: string; alt: string }[];
  place?: string;
  year?: string;
  area?: string;
  services: string[];
}

const p = (name: string) => `/images/work/${name}.webp`;

export const kinds: Kind[] = ["Houses", "Apartments", "Halls", "Layouts"];

export const projects: Project[] = [
  {
    slug: "house-with-glass-balconies", title: "House with glass balconies", kind: "Houses", stage: "3D design", image: p("balcony-house-evening"), alt: "House with lit glass balconies and stone cladding in the evening",
    summary: "Two floors of deep balconies, with a terrace room on top.",
    body: ["White frames wrap the balconies and tie the two floors together. Stone cladding and timber screens break up the longer walls.", "The same house was worked up in more than one version, by day and by night, so that the front could be compared before it was settled."],
    gallery: [{ src: p("balcony-house-day"), alt: "The house by day with a timber screen on the side" }, { src: p("balcony-house-above"), alt: "The house from above, showing the terrace" }, { src: p("balcony-house-dusk"), alt: "The house at dusk with its lights on" }],
    services: ["architectural-design", "2d-3d-visualization", "landscape"],
  },
  {
    slug: "tiled-roof-house", title: "Tiled-roof house", kind: "Houses", stage: "3D design", image: p("courtyard-house-above"), alt: "House with a red tiled roof, an outhouse and a garden pavilion",
    summary: "A covered terrace under a clay-tile roof, with a pavilion in the garden.",
    body: ["The roof stands clear of the upper floor, so the terrace below it is shaded and open to the breeze.", "A smaller outhouse and a timber pavilion share the plot. Low walls, planting and paving divide the parking from the garden."],
    gallery: [{ src: p("courtyard-house-front"), alt: "The front of the house with its stone-clad entrance" }],
    services: ["architectural-design", "landscape", "2d-3d-visualization"],
  },
  {
    slug: "function-hall", title: "Function hall", kind: "Halls", stage: "3D design", image: p("hall-front"), alt: "Function hall with a columned porch and tiled canopy at dusk",
    summary: "A columned porch, a long hall and a covered dining area.",
    body: ["Guests arrive under a tiled canopy and see straight through to the stage. Arched openings along the side bring light into the hall.", "Dining sits beside the hall under its own roof, behind a screen of timber slats."],
    gallery: [{ src: p("hall-above"), alt: "The hall from above, with its tiled roof and arched side" }, { src: p("hall-entrance"), alt: "The entrance porch and steps" }, { src: p("hall-dining"), alt: "Covered dining area with a timber screen" }, { src: p("hall-inside"), alt: "View into the hall from the porch" }],
    services: ["architectural-design", "interior-design", "2d-3d-visualization"],
  },
  {
    slug: "house-over-a-shop", title: "House over a shop", kind: "Houses", stage: "3D design", image: p("shop-house-evening"), alt: "Narrow house above a medical shop, with a timber pergola on the first floor",
    summary: "A medical shop at street level and a family home above it.",
    body: ["The plot is narrow and deep, so the shop, the stair to the house and the parking share the front.", "The first floor steps back behind a terrace. One version covers it with a timber pergola, another keeps it open with a planted edge."],
    gallery: [{ src: p("shop-house-day"), alt: "The building by day with its pergola" }, { src: p("shop-house-front"), alt: "An earlier version with a planted terrace edge" }],
    services: ["architectural-design", "2d-3d-visualization"],
  },
  {
    slug: "apartments-over-parking", title: "Apartments over parking", kind: "Apartments", stage: "3D design and plans", image: p("apartments-parking"), alt: "Residential building raised on columns over parking",
    summary: "One home on each floor, raised over covered parking.",
    body: ["Columns lift the building so that cars park under it. Each floor above has its own balcony framed in white.", "The set for this building covers the floor plans, 3D views, structural details, approval drawings, working drawings and estimate."],
    gallery: [{ src: p("apartment-rooms"), alt: "One floor seen from above without its roof" }, { src: p("apartment-plan"), alt: "Ground floor and typical floor plans" }, { src: p("apartments-parking-above"), alt: "The building from above" }],
    services: ["architectural-design", "rcc-structural-design", "municipal-approval-drawings", "technical-drawings", "cost-estimation"],
  },
  {
    slug: "apartment-blocks", title: "Apartment blocks", kind: "Apartments", stage: "3D design", image: p("apartment-blocks"), alt: "Row of tall apartment blocks along a road",
    summary: "A row of apartment blocks above a continuous base along the road.",
    body: ["The blocks repeat along the road, and the change between white and sand-coloured walls keeps the long front from reading as one surface.", "Balconies line up from floor to floor above a shared base."],
    gallery: [],
    services: ["architectural-design", "2d-3d-visualization"],
  },
  {
    slug: "house-beside-a-temple", title: "House beside a temple", kind: "Houses", stage: "3D design", image: p("temple-house"), alt: "Small stone temple and a two-storey house with tiled roofs at dusk",
    summary: "A small stone temple and a two-storey house on one site.",
    body: ["The temple and the house face a shared paved court. Both use red clay tiles and stone, so they belong together.", "The house keeps its balconies to the corner that looks at the temple."],
    gallery: [{ src: p("temple-house-above"), alt: "The temple, the court and the house from above" }],
    services: ["architectural-design", "landscape", "2d-3d-visualization"],
  },
  {
    slug: "three-bedroom-home", title: "Three-bedroom home", kind: "Layouts", stage: "3D floor plan", image: p("floor-three-bedroom"), alt: "Three-bedroom home seen from above without its roof",
    summary: "Living, dining and kitchen in the middle, with bedrooms on the outside walls.",
    body: ["A plan like this is easier to judge than a flat drawing. You can see how far the kitchen is from the table and where each door swings.", "Furniture is drawn to size, so it is clear what fits before anything is bought."],
    gallery: [{ src: p("floor-three-bedroom-kitchen"), alt: "The same home from the kitchen side" }],
    services: ["interior-design", "2d-3d-visualization", "architectural-design"],
  },
  {
    slug: "home-with-parking-court", title: "Home with a parking court", kind: "Layouts", stage: "3D floor plan", image: p("floor-parking"), alt: "Single-storey home with a paved parking court, seen from above",
    summary: "A single floor with a paved court for cars and planting at the back.",
    body: ["The compound wall is drawn with the house, so the gate, the cars and the front steps are planned together.", "Bedrooms sit away from the road and open towards the planted side."],
    gallery: [],
    services: ["architectural-design", "interior-design", "landscape"],
  },
];

export const getProject = (slug: string) => projects.find((x) => x.slug === slug);
