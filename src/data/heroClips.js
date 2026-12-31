// Hero footage per page. Stock clips in /videos/stock are from Mixkit
// (free licence, no attribution needed); see scripts/optimize-stock-videos.mjs.
// Hero footage per page. Every header now plays video instead of a photo slider.
// Clips chain in order (HeroVideoBackground advances on `ended`), so listing
// several gives a longer, varied loop. Swap in page-specific footage by
// editing these paths; no component changes needed.
const V = "/videos";
const S = "/videos/services";

const interior = [
  { src: `${V}/hero-2.mp4`, poster: `${V}/hero-2-poster.jpg` },
  { src: `${V}/hero-1.mp4`, poster: `${V}/hero-1-poster.jpg` },
  { src: `${V}/hero-3.mp4`, poster: `${V}/hero-3-poster.jpg` },
];
const kitchen = [
  { src: `${S}/modular-kitchen-hero.mp4`, poster: `${S}/modular-kitchen-hero-poster.jpg` },
  { src: `${S}/modular-kitchen.mp4`, poster: `${S}/modular-kitchen-poster.jpg` },
];
const st = (id) => ({ src: `${V}/stock/${id}.mp4`, poster: `${V}/stock/${id}.jpg` });
const green = [{ src: `${S}/green-scape.mp4`, poster: `${S}/green-scape-poster.jpg` }];

export const serviceClips = {
  // Own footage only.
  "interior-design": [{ src: `${V}/interior-design-hero-3000.mp4`, poster: `${V}/interior-design-hero-3000-poster.jpg` }],
  "modular-kitchen": [kitchen[0], st(43033), kitchen[1]],
  "false-ceiling": [st(4046), st(26757), st(4196), st(3112), st(4198), st(4029)],
  furniture: [st(3090), st(3091), st(15853)],
  "wall-decor": [st(2296), st(21219), st(15847), st(3090)],
  fabricator: [st(45349), st(46753), st(25480)],
  "architectural-civil": [st(4010), st(23511), st(1439), st(21230), st(25480), st(24049)],
  "green-scape": [st(47286), st(6773), st(4030), green[0]],
};

export const pageClips = {
  about: [st(12877), st(15847), st(21226), st(3090), interior[0]],
  gallery: [st(3090), st(43033), st(3091), interior[2]],
  contact: [st(12878), st(12877), interior[0]],
};
