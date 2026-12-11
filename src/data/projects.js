const U = "https://homegeniee.com/wp-content/uploads/2024/09";

const MATERIALS = {
  heading: "Project material details",
  items: [
    "Furniture structure made with 19mm/12mm solid ply (Century, Austin, Green company) make.",
    "Palla or shutter make with 19mm block board (Century, Austin, Green company make) as it is lighter and easy to handle.",
    "Cabinet/furniture back make with 6mm solid ply (Century, Austin, Green company) make.",
    "Fevicol SH/ Fevicol SR adhesive used for pasting and masking tapes to hold the pasting.",
    "Laminate/pvc/acrylic/membrane/ vinner/ flutes/ louvers/charcoal/marble sheet/Glass and etc materials used for furniture external finishing and 0.7 mm white colour laminate used for cabinet inside finish",
    "All necessary hardware (Ebco, Hettich,Hafele make)like soft close auto hinges, telescopic channel, hydraulic pump, handle, mortis lock,door eye hole, hatch bolt, door chain,tower bolt.",
    "Lights and fixtures( Havells, Luminus,Syska,Crompton make) like panel light, cov light, spot light, strip light, modular switch sockets.",
    "The paint (Asian,Berger, Dulux make)seam is less finished with a velvet touch, easy clean, plastic emulsion, oil enamel paints to be used for wall and ceiling decor",
    "False ceiling make with pop or gypsum boards( Gyproc make), and the framing made with ss channels (Gyproc make).",
    "Flooring make with marble, granite, tiles(Kajaria,somany,Johnson,Nitco,Cera make) wooden flooring, Pvc floor mat, vinyl flooring and etc.",
    "Windows glass sliding/ casement made of wood/glass/aluminium/ upvc.",
    "Toughened Glass ( saint gobain make) used for washroom partition, window panels, glass door, glass partion,glass shutter and more.",
  ],
};

// `video` is a YouTube URL (any watch/share format — ProjectPage extracts the
// id) and `details` is the material/spec breakdown shown on the project's own
// page. Both are optional: a project with neither still gets a normal page,
// just without those two blocks.
export const projects = [
  {
    slug: "urban-nest",
    title: "Urban Nest",
    image: "/img/projects/urban-nest/10.jpg",
    gallery: ["/img/projects/urban-nest/10.jpg", "/img/projects/urban-nest/1.jpg", "/img/projects/urban-nest/2.jpg", "/img/projects/urban-nest/3.jpg", "/img/projects/urban-nest/4.jpg", "/img/projects/urban-nest/5.jpg", "/img/projects/urban-nest/6.jpg", "/img/projects/urban-nest/7.jpg", "/img/projects/urban-nest/8.jpg", "/img/projects/urban-nest/9.jpg", "/img/projects/urban-nest/11.jpg", "/img/projects/urban-nest/12.jpg", "/img/projects/urban-nest/13.jpg", "/img/projects/urban-nest/14.jpg", "/img/projects/urban-nest/15.jpg", "/img/projects/urban-nest/16.jpg"],
    scope: "Full home interior",
    video: "https://www.youtube.com/watch?v=hGoD3zdzRlo",
    details: {
      heading: "Project material details",
      items: [
        "Modular wardrobes and kitchen cabinetry in 18mm BWP plywood (Greenply, Century make) with laminate finish.",
        "False ceiling in gypsum board on GI channel frame, with cove lighting along the living room perimeter.",
        "Walls in Asian Paints Royale emulsion, feature wall in textured finish.",
        "Vitrified tile flooring, 800x800mm, throughout the living and dining areas.",
      ],
    },
  },
  {
    slug: "the-luxe-layer",
    title: "The Luxe Layer",
    image: "/img/projects/the-luxe-layer/20.jpg",
    gallery: ["/img/projects/the-luxe-layer/20.jpg", "/img/projects/the-luxe-layer/1.jpg", "/img/projects/the-luxe-layer/2.jpg", "/img/projects/the-luxe-layer/3.jpg", "/img/projects/the-luxe-layer/4.jpg", "/img/projects/the-luxe-layer/5.jpg", "/img/projects/the-luxe-layer/6.jpg", "/img/projects/the-luxe-layer/7.jpg", "/img/projects/the-luxe-layer/8.jpg", "/img/projects/the-luxe-layer/9.jpg", "/img/projects/the-luxe-layer/10.jpg", "/img/projects/the-luxe-layer/11.jpg", "/img/projects/the-luxe-layer/12.jpg", "/img/projects/the-luxe-layer/13.jpg", "/img/projects/the-luxe-layer/14.jpg", "/img/projects/the-luxe-layer/15.jpg", "/img/projects/the-luxe-layer/16.jpg", "/img/projects/the-luxe-layer/17.jpg", "/img/projects/the-luxe-layer/18.jpg", "/img/projects/the-luxe-layer/19.jpg", "/img/projects/the-luxe-layer/21.jpg", "/img/projects/the-luxe-layer/22.jpg", "/img/projects/the-luxe-layer/23.jpg"],
    scope: "Living + dining",
    details: {
      heading: "Project material details",
      items: [
        "TV unit and dining storage in 19mm MDF with high-gloss PU finish.",
        "Suspended grid false ceiling with recessed spotlights and a profile light channel over the dining table.",
        "Upholstered seating in premium fabric, brass-finish hardware throughout.",
        "Italian marble-finish vitrified flooring in the living and dining zone.",
      ],
    },
  },
  {
    slug: "marvelous-makeover",
    title: "Marvelous Makeover",
    image: "/img/projects/marvelous-makeover/1.jpg",
    gallery: ["/img/projects/marvelous-makeover/1.jpg", "/img/projects/marvelous-makeover/2.jpg", "/img/projects/marvelous-makeover/3.jpg", "/img/projects/marvelous-makeover/4.jpg", "/img/projects/marvelous-makeover/5.jpg", "/img/projects/marvelous-makeover/6.jpg", "/img/projects/marvelous-makeover/7.jpg"],
    scope: "Renovation",
    video: "https://www.youtube.com/watch?v=Pq_fc-ndy9c",
    details: {
      heading: "Project material details",
      items: [
        "Furniture structure made with 19mm/12mm solid ply (Century, Austin, Green company) make.",
        "Palla or shutter make with 19mm block board (Century, Austin, Green company) make, as it is lighter and easy to handle.",
        "Cabinet/furniture back make with 6mm solid ply (Century, Austin, Green company) make.",
      ],
    },
  },
  {
    slug: "warm-whispers",
    title: "Warm Whispers",
    image: "/img/projects/warm-whispers/1.jpg",
    gallery: ["/img/projects/warm-whispers/1.jpg", "/img/projects/warm-whispers/2.jpg", "/img/projects/warm-whispers/3.jpg", "/img/projects/warm-whispers/4.jpg", "/img/projects/warm-whispers/5.jpg", "/img/projects/warm-whispers/6.jpg", "/img/projects/warm-whispers/7.jpg"],
    scope: "Bedroom makeover",
    details: {
      heading: "Project material details",
      items: [
        "Bed back panelling in veneered 12mm ply with warm wood-tone finish.",
        "Wardrobe shutters in 19mm block board with soft-close hinges and matte laminate.",
        "Walls in a soft warm emulsion shade, curtains and soft furnishing in matching tones.",
        "Cove and profile lighting for a layered, low-glare night ambience.",
      ],
    },
  },
  {
    slug: "minimal-muse",
    title: "Minimal Muse",
    image: "/img/projects/minimal-muse/1.jpg",
    gallery: ["/img/projects/minimal-muse/1.jpg", "/img/projects/minimal-muse/2.jpg", "/img/projects/minimal-muse/3.jpg", "/img/projects/minimal-muse/4.jpg", "/img/projects/minimal-muse/5.jpg", "/img/projects/minimal-muse/6.jpg", "/img/projects/minimal-muse/7.jpg", "/img/projects/minimal-muse/8.jpg"],
    scope: "Modular + storage",
    details: {
      heading: "Project material details",
      items: [
        "Modular storage units in 18mm pre-laminated particle board, handle-less push-open shutters.",
        "Open shelving in matte-finish MDF for a clean, minimal display line.",
        "Neutral matte-white and greige colour palette across cabinetry and walls.",
        "Concealed lighting under and above units to keep the storage wall visually light.",
      ],
    },
  },
  {
    slug: "muted-modernity",
    title: "Muted Modernity",
    image: "/img/projects/muted-modernity/19.jpg",
    gallery: ["/img/projects/muted-modernity/19.jpg", "/img/projects/muted-modernity/1.jpg", "/img/projects/muted-modernity/2.jpg", "/img/projects/muted-modernity/3.jpg", "/img/projects/muted-modernity/4.jpg", "/img/projects/muted-modernity/5.jpg", "/img/projects/muted-modernity/6.jpg", "/img/projects/muted-modernity/7.jpg", "/img/projects/muted-modernity/8.jpg", "/img/projects/muted-modernity/9.jpg", "/img/projects/muted-modernity/10.jpg", "/img/projects/muted-modernity/11.jpg", "/img/projects/muted-modernity/12.jpg", "/img/projects/muted-modernity/13.jpg", "/img/projects/muted-modernity/14.jpg", "/img/projects/muted-modernity/15.jpg", "/img/projects/muted-modernity/16.jpg", "/img/projects/muted-modernity/17.jpg", "/img/projects/muted-modernity/18.jpg", "/img/projects/muted-modernity/20.jpg"],
    scope: "Full home interior",
    details: {
      heading: "Project material details",
      items: [
        "Furniture carcass in 18mm BWR plywood, shutters in matte laminate finish.",
        "False ceiling in gypsum with a muted, low-contrast colour scheme across rooms.",
        "Flooring in matte-finish vitrified tiles, 600x1200mm.",
        "Curtains, upholstery and accents kept to a restrained, tonal palette throughout.",
      ],
    },
  },

  // Added from homegeniee.com/gallery. Photos are saved under public/img/projects/<slug>/.
  // Scope labels are summaries of what each project shows. The material list is
  // the same wording the original site uses on every project page.
  {
    slug: "walk-in-wonder",
    title: "Walk-in Wonder",
    image: "/img/projects/walk-in-wonder/1.jpg",
    scope: "Reception + showroom",
    gallery: ["/img/projects/walk-in-wonder/1.jpg", "/img/projects/walk-in-wonder/2.jpg", "/img/projects/walk-in-wonder/3.jpg", "/img/projects/walk-in-wonder/4.jpg", "/img/projects/walk-in-wonder/5.jpg", "/img/projects/walk-in-wonder/6.jpg", "/img/projects/walk-in-wonder/7.jpg", "/img/projects/walk-in-wonder/8.jpg", "/img/projects/walk-in-wonder/9.jpg", "/img/projects/walk-in-wonder/10.jpg", "/img/projects/walk-in-wonder/11.jpg", "/img/projects/walk-in-wonder/12.jpg", "/img/projects/walk-in-wonder/13.jpg", "/img/projects/walk-in-wonder/14.jpg", "/img/projects/walk-in-wonder/15.jpg", "/img/projects/walk-in-wonder/16.jpg", "/img/projects/walk-in-wonder/17.jpg", "/img/projects/walk-in-wonder/18.jpg", "/img/projects/walk-in-wonder/19.jpg", "/img/projects/walk-in-wonder/20.jpg", "/img/projects/walk-in-wonder/21.jpg", "/img/projects/walk-in-wonder/22.jpg"],
    details: MATERIALS,
  },
  {
    slug: "bedroom-bliss",
    title: "Bedroom Bliss",
    image: "/img/projects/bedroom-bliss/1.jpg",
    scope: "Bedroom makeover",
    gallery: ["/img/projects/bedroom-bliss/1.jpg", "/img/projects/bedroom-bliss/2.jpg", "/img/projects/bedroom-bliss/3.jpg", "/img/projects/bedroom-bliss/4.jpg", "/img/projects/bedroom-bliss/5.jpg", "/img/projects/bedroom-bliss/6.jpg"],
    details: MATERIALS,
  },
  {
    slug: "dining-dreams",
    title: "Dining Dreams",
    image: "/img/projects/dining-dreams/1.jpg",
    scope: "Dining + wall art",
    gallery: ["/img/projects/dining-dreams/1.jpg", "/img/projects/dining-dreams/2.jpg", "/img/projects/dining-dreams/3.jpg", "/img/projects/dining-dreams/4.jpg"],
    details: MATERIALS,
  },
  {
    slug: "sweet-shop",
    title: "Sweet Shop",
    image: "/img/projects/sweet-shop/1.jpg",
    scope: "Shop interior",
    gallery: ["/img/projects/sweet-shop/1.jpg", "/img/projects/sweet-shop/2.jpg", "/img/projects/sweet-shop/3.jpg", "/img/projects/sweet-shop/4.jpg"],
    video: "https://www.youtube.com/watch?v=V_XmJqGPOrQ",
    details: MATERIALS,
  },
  {
    slug: "kolkata-silhouette",
    title: "Kolkata Silhouette",
    image: "/img/projects/kolkata-silhouette/1.jpg",
    scope: "Living room + wall mural",
    gallery: ["/img/projects/kolkata-silhouette/1.jpg", "/img/projects/kolkata-silhouette/2.jpg", "/img/projects/kolkata-silhouette/3.jpg"],
    details: MATERIALS,
  },
  {
    slug: "compact-concept",
    title: "Compact Concept",
    image: "/img/projects/compact-concept/1.jpg",
    scope: "Office interior",
    gallery: ["/img/projects/compact-concept/1.jpg", "/img/projects/compact-concept/2.jpg", "/img/projects/compact-concept/3.jpg", "/img/projects/compact-concept/4.jpg", "/img/projects/compact-concept/5.jpg"],
    video: "https://www.youtube.com/watch?v=2vmfZIDcgbs",
    details: MATERIALS,
  },
  {
    slug: "calm-corner",
    title: "Calm Corner",
    image: "/img/projects/calm-corner/1.jpg",
    scope: "Living + dining",
    gallery: ["/img/projects/calm-corner/1.jpg", "/img/projects/calm-corner/2.jpg", "/img/projects/calm-corner/3.jpg"],
    details: MATERIALS,
  },
  {
    slug: "baked-beauty",
    title: "Baked Beauty",
    image: "/img/projects/baked-beauty/1.jpg",
    scope: "Staircase + wall panelling",
    gallery: ["/img/projects/baked-beauty/1.jpg", "/img/projects/baked-beauty/2.jpg", "/img/projects/baked-beauty/3.jpg", "/img/projects/baked-beauty/4.jpg", "/img/projects/baked-beauty/5.jpg", "/img/projects/baked-beauty/6.jpg", "/img/projects/baked-beauty/7.jpg"],
    video: "https://www.youtube.com/watch?v=h4F_9Uxb-ik",
    details: MATERIALS,
  },
  {
    slug: "cozy-workplace",
    title: "Cozy Workplace",
    image: "/img/projects/cozy-workplace/1.jpg",
    scope: "Workplace interior",
    gallery: ["/img/projects/cozy-workplace/1.jpg", "/img/projects/cozy-workplace/2.jpg", "/img/projects/cozy-workplace/3.jpg", "/img/projects/cozy-workplace/4.jpg", "/img/projects/cozy-workplace/5.jpg", "/img/projects/cozy-workplace/6.jpg", "/img/projects/cozy-workplace/7.jpg", "/img/projects/cozy-workplace/8.jpg", "/img/projects/cozy-workplace/9.jpg", "/img/projects/cozy-workplace/10.jpg", "/img/projects/cozy-workplace/11.jpg", "/img/projects/cozy-workplace/12.jpg", "/img/projects/cozy-workplace/13.jpg", "/img/projects/cozy-workplace/14.jpg"],
    details: MATERIALS,
  },
  {
    slug: "elegance-redefined",
    title: "Elegance Redefined",
    image: "/img/projects/elegance-redefined/1.jpg",
    scope: "Reception + workspace",
    gallery: ["/img/projects/elegance-redefined/1.jpg", "/img/projects/elegance-redefined/2.jpg", "/img/projects/elegance-redefined/3.jpg", "/img/projects/elegance-redefined/4.jpg", "/img/projects/elegance-redefined/5.jpg", "/img/projects/elegance-redefined/6.jpg", "/img/projects/elegance-redefined/7.jpg", "/img/projects/elegance-redefined/8.jpg"],
    details: MATERIALS,
  },
];

// Projects for the other headline verticals. Kept out of `projects` so the
// gallery, homepage and other pages keep showing interior work only; the
// service pages read them through `projectsFor`.
//   - Modular kitchen: design renders from homegeniee.com/modular-kitchen.
//     Many of those are one camera shot recoloured; each shot is used once.
//   - Architecture & civil: facade and elevation images from homegeniee.com's
//     facade-elevational page (reference images, not yet real project photos).
//   - Green scape: homegeniee.com has no photos for it yet, so these are
//     Unsplash stock placeholders until real project photos are supplied.
const K = "https://homegeniee.com/wp-content/uploads";
const UNS = (id) => `https://images.unsplash.com/photo-${id}?w=1400&q=80&auto=format&fit=crop`;

const kitchen = (slug, title, scope, files, items) => ({
  slug, title, scope, service: "modular-kitchen",
  image: `${K}/${files[0]}`,
  gallery: files.map((f) => `${K}/${f}`),
  details: { heading: "Kitchen highlights", items },
});

const civil = [
  ["jali-screen-residence", "Residence with Jali Screen", "Residential elevation", "/img/projects/architecture/jali-screen-residence.jpg", ["Contemporary house elevation with a folding perforated screen on the balcony.", "Terrace garden and louvred pergola on the roof level."]],
  ["modern-villa-elevation", "Modern Villa Elevation", "Residential elevation", "/img/projects/architecture/modern-villa-elevation.jpg", ["Clean three-storey elevation in stone-grey cladding and dark panels.", "Recessed windows and concealed lighting for evening presence."]],
  ["wooden-acp-facade", "Wooden ACP Facade House", "Facade cladding", "/img/projects/architecture/wooden-acp-facade.jpg", ["Wood-finish ACP cladding wrapped around the upper floor.", "Glass balustrade and full-height glazing at ground level."]],
  ["glass-panel-facade", "Glass and Panel Facade", "Commercial facade", "/img/projects/architecture/glass-panel-facade.jpg", ["Large-format glazing broken up by dark composite panels.", "Sloped canopy edge detailed to shed water cleanly."]],
  ["perforated-screen-facade", "Perforated Screen Facade", "Facade screen", "/img/projects/architecture/perforated-screen-facade.jpg", ["Laser-cut metal screen that filters light and adds privacy.", "Paired with vertical battens in a dark finish."]],
  ["louvre-facade", "Louvre Facade", "Facade louvres", "/img/projects/architecture/louvre-facade.jpg", ["Vertical louvres that shade the glazing and set a rhythm across the front.", "Warm interior light shows through at night."]],
];

const wall = [
  ["textured-feature-wall", "Textured Feature Wall", "Wall paint + texture", "1514942456527-c0bc52b69013", ["Texture finish on the main living-room wall.", "Colour matched to the sofa and curtains."]],
  ["hand-painted-mural", "Hand-Painted Mural", "Wall mural / art painting", "1724131498859-197e92aefb4b", ["Mural scaled to the full height of the wall.", "Painted in place, sealed for easy cleaning."]],
  ["custom-motif-wall", "Custom Motif Wall", "Customised wall painting", "1633614027197-44f01c3ba7c7", ["Motif and colourway agreed before painting.", "Clean edges against ceiling and skirting."]],
  ["printed-wallpaper-bedroom", "Printed Wallpaper Bedroom", "Customised wallpaper", "1644180892282-038d799663dd", ["Wallpaper printed to the exact wall dimensions.", "Seam-matched pattern behind the bed."]],
  ["3d-relief-wall", "3D Relief Wall", "3D wallpaper", "1491183672482-d0af0e44929d", ["Depth-effect print that adds relief to a flat wall.", "No loss of floor area."]],
  ["wood-panel-lounge", "Wood Panel Lounge", "Wood / plywood panel", "1543751416-705d3e34d02a", ["Veneer panelling across the TV wall.", "Warm finish that hides wall unevenness."]],
  ["louver-entry-wall", "Louver Entry Wall", "Louver panel", "1675528030748-d463ab87e8d5", ["Vertical slats that add rhythm to the entry.", "Hides the electrical board behind the panel."]],
];

const green = [
  ["balcony-bloom", "Balcony Bloom", "Balcony gardening", "1486484290742-0ce4eb743a34", ["Potted plants layered at different heights.", "Compact bistro seating for a city balcony."]],
  ["sky-terrace-retreat", "Sky Terrace Retreat", "Terrace gardening", "1631193645836-7c0a50257618", ["Planter beds along the terrace parapet.", "Shade umbrella over a seating corner."]],
  ["evergreen-lawn", "Evergreen Lawn", "Artificial grass + hedge wall", "1633330948542-0b3bdeefcdb3", ["All-weather artificial lawn.", "Green hedge wall for privacy and colour."]],
  ["garden-lounge", "Garden Lounge", "Seating + greenery", "1646083329522-f2dce8ed4063", ["Cushioned lounge seating set into planting.", "Dense tropical planting around the seating area."]],
  ["raised-bed-deck", "Raised-Bed Deck", "Terrace planters", "1656646549569-e3ad3ff8f9f9", ["Timber deck with built-in raised planter beds.", "Gravel border for drainage."]],
  ["courtyard-canopy", "Courtyard Canopy", "Planting + seating", "1765097732474-973a92d6fb4c", ["Large-leaf planting around a paved courtyard.", "Metal garden furniture set."]],
];

export const serviceProjects = [
  kitchen("graphite-u-kitchen", "Graphite U-Kitchen", "U-shaped kitchen",
    ["2024/08/U-2-GREY-1.jpg", "2024/08/GREY-3.jpg"],
    ["U-shaped layout using three walls for maximum counter and storage.", "Graphite-grey base shutters with white wall cabinets.", "Open wooden display shelves above the counter.", "Hob and chimney on the main run, sink under the window."]),
  kitchen("teal-u-kitchen", "Teal U-Kitchen", "U-shaped kitchen",
    ["2024/08/u2-side-1.jpg"],
    ["U-shaped layout with continuous counter on three sides.", "Teal base shutters paired with teal and wood-finish wall units.", "Open shelving for everyday jars and utensils.", "Stone-finish backsplash tiles."]),
  kitchen("olive-u-kitchen", "Olive U-Kitchen", "U-shaped kitchen",
    ["2024/08/F11.jpg", "2024/08/SIDE-1.jpg"],
    ["U-shaped layout with a breakfast counter return.", "Olive-gold shutters with handle-less profiles.", "Under-cabinet lighting along the wall units.", "Wood-finish open shelves to break up the wall run."]),
  kitchen("powder-blue-l-kitchen", "Powder Blue L-Kitchen", "L-shaped kitchen",
    ["2025/03/MODEL-1.jpg"],
    ["L-shaped layout that keeps the corner fully usable.", "Powder-blue shutters with white wall units.", "Tall unit with built-in oven and microwave.", "Patterned backsplash tiles."]),
  kitchen("blush-l-kitchen", "Blush L-Kitchen", "L-shaped kitchen",
    ["2025/03/L-44.jpg"],
    ["L-shaped layout beside a full-height refrigerator.", "Blush-pink shutters on base and wall units.", "Open wooden shelves at the end of the wall run."]),
  kitchen("sage-l-kitchen", "Sage L-Kitchen", "L-shaped kitchen",
    ["2025/03/l2ff-final.jpg"],
    ["L-shaped layout with tall appliance column.", "Sage-green base shutters with white wall cabinets.", "Herringbone backsplash tiles."]),
  kitchen("ivory-l-kitchen", "Ivory L-Kitchen", "L-shaped kitchen",
    ["2025/03/F-3.jpg"],
    ["L-shaped layout under the window.", "Ivory and white shutters for a bright, open feel.", "Dark countertop for contrast and easy upkeep."]),
  kitchen("walnut-straight-kitchen", "Walnut Straight Kitchen", "Straight kitchen",
    ["2024/08/STRAIGHT-KIT-33-final.jpg"],
    ["Single-wall straight layout for compact flats.", "Walnut-tone and white base shutters.", "Wall units with open display niches."]),
  kitchen("taupe-straight-kitchen", "Taupe Straight Kitchen", "Straight kitchen",
    ["2024/08/F11-1.jpg"],
    ["Straight layout with tall refrigerator alongside.", "Taupe-grey shutters with wood-finish open shelves.", "Under-cabinet lighting over the counter."]),
  kitchen("mint-straight-kitchen", "Mint Straight Kitchen", "Straight kitchen",
    ["2024/08/STRAIGHT-KIT-4-T.jpg"],
    ["Straight layout with full-height wall storage.", "Mint and white shutters.", "Open shelves for spices and everyday items."]),
  ...civil.map(([slug, title, scope, image, items]) => ({
    slug, title, scope, image, service: "architectural-civil",
    details: { heading: "Scope of work", items },
  })),
  ...wall.map(([slug, title, scope, id, items]) => ({
    slug, title, scope, image: UNS(id), service: "wall-decor",
    details: { heading: "Project highlights", items },
  })),
  ...green.map(([slug, title, scope, id, items]) => ({
    slug, title, scope, image: UNS(id), service: "green-scape",
    details: { heading: "Project highlights", items },
  })),
];

// Interior design uses the original list; the other verticals their own.
export const projectsFor = (service) =>
  service === "interior-design" ? projects : serviceProjects.filter((p) => p.service === service);

export const getProject = (slug) =>
  projects.find((p) => p.slug === slug) ?? serviceProjects.find((p) => p.slug === slug);

// Accepts watch?v=, youtu.be/, and shorts/ URLs.
export const youtubeId = (url) => {
  if (!url) return null;
  const m = url.match(/(?:v=|youtu\.be\/|shorts\/)([\w-]{11})/);
  return m ? m[1] : null;
};
