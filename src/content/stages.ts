/** The build, in order. `at` is where the stage starts in the home page scroll (0 to 1). */
export const stages = [
  { id: "plan", title: "Floor plan", at: 0, line: "Rooms, light and movement are settled on paper first.", image: "/images/house/sketch.webp" },
  { id: "plinth", title: "Footings and plinth", at: 0.19, line: "The structure is sized for the soil and the load.", image: "/images/house/plinth.webp" },
  { id: "frame", title: "Columns and slabs", at: 0.3, line: "An RCC frame rises floor by floor.", image: "/images/house/frame.webp" },
  { id: "brick", title: "Brickwork", at: 0.47, line: "Walls fill the frame, with every opening where the drawing put it.", image: "/images/house/brick.webp" },
  { id: "finish", title: "Finishes", at: 0.64, line: "Stone, plaster, roof tiles and garden.", image: "/images/house/finished.webp" },
  { id: "handover", title: "Handover", at: 0.86, line: "Lights on. The drawing is now an address.", image: "/images/house/dusk.webp" },
] as const;

export type StageId = (typeof stages)[number]["id"];

/** What happens at each step, for the process page. */
export const process: { title: string; image: string; alt: string; body: string; you: string }[] = [
  { title: "Site and brief", image: "/images/house/sketch.webp", alt: "Line drawing of a two-storey house", body: "The plot is measured and its slope, road, neighbours and sun are noted. Your rooms, budget and timing are written down so that everyone is working from the same list.", you: "You bring the plot papers and a list of what you need." },
  { title: "Drawings and 3D views", image: "/images/house/sketch.webp", alt: "Line drawing of a two-storey house", body: "The plan comes first, then the elevation, then a 3D view. Changes are cheap at this point, so this is the time to move walls and windows.", you: "You approve the plan and the look of the house." },
  { title: "Structure, approval and estimate", image: "/images/house/plinth.webp", alt: "Stone plinth with column steel on red earth", body: "Columns, beams, slabs and footings are designed and detailed. The approval drawings are prepared for submission, and quantities are worked out from the same set.", you: "You see the estimate before work starts on site." },
  { title: "Footings and frame", image: "/images/house/frame.webp", alt: "Concrete frame of a two-storey house with timber props", body: "The layout is marked on the ground, then footings, plinth, columns and slabs follow. Steel is checked against the drawing before concrete is poured, because it can't be seen afterwards.", you: "You can visit before each slab is cast." },
  { title: "Walls and services", image: "/images/house/brick.webp", alt: "Brick walls filling a concrete frame, with scaffolding", body: "Brickwork closes the frame. Electrical and plumbing lines go in before plaster, so switch and tap positions are fixed on the wall itself.", you: "You walk through and confirm points and positions." },
  { title: "Finishes and handover", image: "/images/house/dusk.webp", alt: "Finished stone and plaster house at dusk with its lights on", body: "Plaster, flooring, doors, paint, compound wall and garden complete the house. A last round on site lists anything left to correct.", you: "You check the list and take the keys." },
];
