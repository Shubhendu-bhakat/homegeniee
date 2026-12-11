// Per-vertical settings for the instant cost calculator.
//
// Interior Design, Modular Kitchen and Wall Decor use Home Geniee's own rate
// sheet (below). Each defines `questions` (asked in order) and a `price(answers)`
// function that returns { low, high, basis } in rupees, or { unavailable } when
// the sheet has no price for that combination. `answers` holds the chosen
// option index per question key (or the number for a number question).
//
// Architectural & Civil and Green Scape still use the older shape (`size`,
// `scope`, `tier` with an `area`/`mult`/`rate` each). Their rates are
// ILLUSTRATIVE PLACEHOLDERS until Home Geniee provides real pricing.
const LAKH = 100000;
const inr = (n) => `₹${Math.round(n).toLocaleString("en-IN")}`;

export const estimators = {
  "interior-design": {
    subject: "interior",
    formTitle: "Tell us about your home",
    questions: [
      { key: "size", label: "Flat / home size", options: [
        { label: "1 BHK" }, { label: "3 BHK" }, { label: "4 BHK" },
      ], initial: 0 },
      { key: "scope", label: "Scope of work", options: [
        { label: "Partial (2–3 rooms)", lead: "Partial (2-3 rooms)" }, { label: "Full home" },
      ], initial: 1 },
      { key: "tier", label: "Package", options: [
        { label: "Standard" }, { label: "Premium" }, { label: "Luxury" },
      ], initial: 0 },
    ],
    // Whole-home prices from the rate sheet, in rupees: [BHK][package].
    // The sheet has no price for partial (2–3 room) interiors.
    fullHome: [
      [4 * LAKH, 6 * LAKH, 8 * LAKH],    // 1 BHK
      [8 * LAKH, 10 * LAKH, 15 * LAKH],  // 3 BHK
      [10 * LAKH, 12 * LAKH, 18 * LAKH], // 4 BHK
    ],
    price(a) {
      if (a.scope === 0) {
        return { unavailable: "Partial (2–3 room) interiors are priced after a free site visit, because the scope changes with every home." };
      }
      const v = this.fullHome[a.size][a.tier];
      return { low: v, high: v, basis: "Full home interior, priced per package" };
    },
    breakdown: [
      { label: "Design & space planning", share: 0.28 },
      { label: "Furniture & furnishing", share: 0.34 },
      { label: "Ceiling, walls & finishes", share: 0.2 },
      { label: "Execution & project management", share: 0.18 },
    ],
    caveat: "Rates exclude applicable taxes. The final quotation is prepared after a free site visit and measurement.",
  },

  "modular-kitchen": {
    subject: "modular kitchen",
    formTitle: "Tell us about your kitchen",
    questions: [
      // Each layout has a standard run length, in running feet (RFT).
      { key: "layout", label: "Kitchen layout", options: [
        { label: "Straight (8 RFT)", lead: "Straight", rft: 8 },
        { label: "L-Shaped (8 + 6 = 14 RFT)", lead: "L-Shaped", rft: 14 },
        { label: "U-Shaped (6 + 8 + 6 = 20 RFT)", lead: "U-Shaped", rft: 20 },
      ], initial: 1 },
      // Rate range per running foot, in rupees.
      { key: "tier", label: "Shutter finish", options: [
        { label: "Standard (Laminate)", rate: [8500, 11000] },
        { label: "Premium (Acrylic / Membrane)", rate: [8500, 11000] },
        { label: "Luxury (PU / Glass)", rate: [16000, 20000] },
      ], initial: 0 },
    ],
    price(a) {
      const { rft } = this.questions[0].options[a.layout];
      const [lo, hi] = this.questions[1].options[a.tier].rate;
      return {
        low: rft * lo, high: rft * hi,
        basis: `${rft} RFT × ${inr(lo)}–${inr(hi)} per RFT`,
        lead: { size: `${rft} RFT` },
      };
    },
    breakdown: [
      { label: "Cabinets & shutters", share: 0.5 },
      { label: "Countertop", share: 0.18 },
      { label: "Hardware & accessories", share: 0.2 },
      { label: "Installation", share: 0.12 },
    ],
    caveat: "Rates exclude applicable taxes. The final quotation is prepared after a free site visit and measurement.",
  },

  "architectural-civil": {
    subject: "construction",
    formTitle: "Tell us about your build",
    size: { label: "Built-up area", options: [
      { label: "1,000 sq ft", area: 1000 },
      { label: "1,500 sq ft", area: 1500 },
      { label: "2,500 sq ft", area: 2500 },
      { label: "4,000 sq ft", area: 4000 },
    ], initial: 1 },
    scope: { label: "Scope of work", options: [
      { label: "Design & drawings", mult: 0.08 },
      { label: "Design + build", mult: 1 },
    ], initial: 1 },
    tier: { label: "Specification", options: [
      { label: "Standard", rate: 1800 },
      { label: "Premium", rate: 2400 },
      { label: "Luxury", rate: 3200 },
    ], initial: 0 },
    breakdown: [
      { label: "Design & approvals", share: 0.08 },
      { label: "Structure & civil work", share: 0.52 },
      { label: "Finishes & fittings", share: 0.3 },
      { label: "Project management", share: 0.1 },
    ],
  },

  "green-scape": {
    subject: "balcony or terrace",
    formTitle: "Tell us about your outdoor space",
    size: { label: "Space type", options: [
      { label: "Balcony", area: 80 },
      { label: "Small terrace", area: 300 },
      { label: "Large terrace", area: 800 },
      { label: "Garden", area: 1500 },
    ], initial: 1 },
    scope: { label: "Scope of work", options: [
      { label: "Greenery only", mult: 0.6 },
      { label: "Greenery + seating & decor", mult: 1 },
    ], initial: 1 },
    tier: { label: "Finish tier", options: [
      { label: "Standard", rate: 250 },
      { label: "Premium", rate: 450 },
      { label: "Luxury", rate: 750 },
    ], initial: 0 },
    breakdown: [
      { label: "Waterproofing & base prep", share: 0.22 },
      { label: "Plants, turf & planters", share: 0.38 },
      { label: "Seating, lighting & decor", share: 0.28 },
      { label: "Installation", share: 0.12 },
    ],
  },

  "wall-decor": {
    subject: "wall decor",
    formTitle: "Tell us about your walls",
    questions: [
      { key: "type", leadKey: "scope", label: "Wall finish", options: [
        { label: "Wall paint (Interior only)", lead: "Wall paint (interior only)" },
        { label: "Wall paper", lead: "Wall paper" },
        { label: "Wall panels", lead: "Wall panels" },
      ], initial: 0 },
      // Tier names follow the rate sheet; paint spells out what each tier is.
      { key: "tier", label: "Quality", options: (a) => (a.type === 0
        ? [{ label: "Economy (Std Emulsion)" }, { label: "Premium (Prem Emulsion)" }, { label: "Luxury (Texture / Designer)" }]
        : [{ label: "Economy" }, { label: "Premium" }, { label: "Luxury" }]), initial: 0 },
      { key: "area", leadKey: "size", type: "number", label: "Wall area", unit: "sq ft",
        min: 20, max: 20000, presets: [100, 250, 500, 1000], initial: 250 },
    ],
    // Rupees per sq ft from the rate sheet: [finish][tier].
    rates: [
      [28, 32, 38],     // Wall paint
      [30, 40, 80],     // Wall paper
      [650, 900, 1250], // Wall panels
    ],
    price(a) {
      const rate = this.rates[a.type][a.tier];
      const total = rate * a.area;
      return { low: total, high: total, basis: `${a.area.toLocaleString("en-IN")} sq ft × ₹${rate.toLocaleString("en-IN")} per sq ft` };
    },
    breakdown: [
      { label: "Materials & panels", share: 0.5 },
      { label: "Design & surface prep", share: 0.2 },
      { label: "Application & finishing", share: 0.3 },
    ],
    caveat: "Rates exclude applicable taxes. The final quotation is prepared after a free site visit and measurement.",
  },
};
