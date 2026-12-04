/* Shanhe prototype v4
   Deterministic Five Elements score. No network. No model key.
   Year stem: (year - 4) mod 10. Year branch: (year - 4) mod 12.
   Month season: spring Wood, summer Fire, late summer Earth, autumn Metal, winter Water.
   Season-end months Jan / Apr / Jul / Oct also add a small Earth weight.
   Scores normalize to 100 by the largest-remainder method.
   Dominant = highest score; season wins a tie.
   Invited pair = the element the dominant feeds, plus the lowest other element.
   If those match, the second piece is the element that feeds the dominant.
   Six-dimension balance scores are a second, separate scale from 4.2 to 9.2.
*/

const STORE = {
  cart: "shanhe-v4-cart",
  wishes: "shanhe-v4-wishes",
  profile: "shanhe-v4-profile-note"
};
const CYCLE = ["wood", "fire", "earth", "metal", "water"];
const ANIMALS = ["Rat", "Ox", "Tiger", "Rabbit", "Dragon", "Snake", "Horse", "Goat", "Monkey", "Rooster", "Dog", "Pig"];
const STEMS = [
  { element: "wood" }, { element: "wood" },
  { element: "fire" }, { element: "fire" },
  { element: "earth" }, { element: "earth" },
  { element: "metal" }, { element: "metal" },
  { element: "water" }, { element: "water" }
];
const BRANCH_ELEMENT = ["water", "earth", "wood", "wood", "earth", "fire", "fire", "earth", "metal", "metal", "earth", "water"];
const SEASON = {
  1: "water", 2: "wood", 3: "wood", 4: "wood",
  5: "fire", 6: "fire", 7: "fire", 8: "earth",
  9: "metal", 10: "metal", 11: "water", 12: "water"
};
const ASSOC = {
  wood: "growth and flexible strength",
  fire: "warmth and visible momentum",
  earth: "steadiness and patience",
  metal: "clarity and a clean edge",
  water: "depth and quiet perception"
};
const FOCUS_LABEL = {
  personality: "Personality",
  abundance: "Abundance",
  "love-harmony": "Love & Harmony",
  career: "Career",
  "focus-learning": "Focus & Learning",
  "calm-grounding": "Calm & Grounding"
};
const FOCUS_LINE = {
  personality: "use the pair to notice your natural pace, and to leave room for someone else's.",
  abundance: "use the pair as a symbol of abundance: circulate resources with care. It is not a financial plan.",
  "love-harmony": "use the pair to practice warmth, listening, and a kinder tone at home.",
  career: "use the pair to choose one priority and let the rest wait until that block is done.",
  "focus-learning": "use the pair to start a study block on purpose and to end it on purpose.",
  "calm-grounding": "use the pair to slow one ordinary minute: feet on the floor, shoulders down."
};
const P1 = {
  wood: "Wood leads this profile. It is traditionally associated with growth, flexibility, and the patience to begin again. That strength is already yours. Treat it as a daily mindfulness anchor.",
  fire: "Fire leads this profile. It is traditionally associated with warmth, courage, and a spark other people can see. That strength is already yours. Treat it as a daily mindfulness anchor.",
  earth: "Earth leads this profile. It is traditionally associated with steadiness, care, and the patience to stay. That strength is already yours. Treat it as a daily mindfulness anchor.",
  metal: "Metal leads this profile. It is traditionally associated with clarity, a clean edge, and high standards held kindly. That strength is already yours. Treat it as a daily mindfulness anchor.",
  water: "Water leads this profile. It is traditionally associated with depth, patience, and a calm sense of the room. That strength is already yours. Treat it as a daily mindfulness anchor."
};
const ELEMENT_COPY = {
  wood: {
    name: "Wood",
    nourishes: "Fire",
    balances: "Earth",
    nourishText: "Wood nourishes Fire. Growth feeds a visible spark. Traditionally associated with starting, then letting the work be seen.",
    balanceText: "Wood balances Earth. When a day feels stuck, a Wood habit brings gentle movement. A counterweight, not a warning."
  },
  fire: {
    name: "Fire",
    nourishes: "Earth",
    balances: "Metal",
    nourishText: "Fire nourishes Earth. Warmth settles into steadiness. Traditionally associated with effort that becomes something you can stand on.",
    balanceText: "Fire balances Metal. When a standard gets rigid, Fire brings a human pace back into the day."
  },
  earth: {
    name: "Earth",
    nourishes: "Metal",
    balances: "Water",
    nourishText: "Earth nourishes Metal. Steadiness supports a clean edge. Traditionally associated with patience that makes a decision clearer.",
    balanceText: "Earth balances Water. When a day feels flooded, Earth offers weight, routine, and a slower step."
  },
  metal: {
    name: "Metal",
    nourishes: "Water",
    balances: "Wood",
    nourishText: "Metal nourishes Water. A clear edge gives depth somewhere to gather. Traditionally associated with discernment and quiet focus.",
    balanceText: "Metal balances Wood. When growth sprawls in every direction, Metal offers a kind boundary."
  },
  water: {
    name: "Water",
    nourishes: "Wood",
    balances: "Fire",
    nourishText: "Water nourishes Wood. Depth feeds the next small start. Traditionally associated with listening before you move.",
    balanceText: "Water balances Fire. When urgency runs hot, Water lengthens the moment so you can choose."
  }
};
const ELEMENT_SKU = {
  wood: "grove",
  fire: "red-agate",
  earth: "warm-ground",
  metal: "golden-vault",
  water: "deep-current"
};
const STACK_NAMES = {
  "stack-wood-fire": "The Grove & Ember Nourishing Stack",
  "stack-fire-earth": "The Ember & Ground Nourishing Stack",
  "stack-earth-metal": "The Ground & Vault Nourishing Stack",
  "stack-metal-water": "The Vault & Current Nourishing Stack",
  "stack-wood-water": "The Current & Grove Nourishing Stack"
};
const INTENT_CARDS = [
  ["golden-vault", "Wealth"],
  ["red-agate", "Protection"],
  ["rose-quartz", "Love"],
  ["still-water", "Calm & Clarity"],
  ["quiet-desk", "Career & Focus"],
  ["stack-wood-fire", "Five Elements"]
];
const BEST = ["golden-vault", "red-agate", "stack-wood-fire", "still-water"];
const AGE = "Adult Jewelry (Ages 14+)";
const AGE_NOTICE = AGE + ". Not for children 12 and under.";
const WEAR = "A traditional habit is easy to remember: the left wrist receives, the right wrist releases. When the box arrives, read the card inside and set one intention for the day. Thirty seconds is enough. This is your ritual. Nobody performs it for you.";
const MATERIALS = "Natural gemstones vary in color and texture. Planned materials include 316L stainless steel with a gold-tone coating or 925 sterling silver. The planned retail box is marked Made in China. Adult Jewelry (Ages 14+). Not for children 12 and under.";
const SHIPPING = "Ships from our U.S. warehouse in 1 business day (2–5 days delivery). Free U.S. shipping at $50. 30-day hassle-free U.S. returns once the live store is open. This preview does not place an order.";
const DISCLAIMER = "Cultural & Mindfulness Disclaimer: This Five Elements profile is inspired by traditional Eastern philosophy and cultural symbolism for personal reflection, aesthetic enjoyment, and daily mindfulness. It is not intended as medical, psychological, legal, or financial advice, and no specific outcomes are guaranteed.";
const BASELINE = 7.2;
const AXES = [
  { id: "love", label: "Love & Partnership", sku: "rose-quartz", keepsake: "silk-charm" },
  { id: "career", label: "Career & Momentum", sku: "quiet-desk", keepsake: "desk-stone" },
  { id: "abundance", label: "Abundance Mindset", sku: "golden-vault", keepsake: "intention-card" },
  { id: "annual", label: "Annual Rhythm · 2027", sku: "red-agate", keepsake: "silk-charm" },
  { id: "vitality", label: "Calm & Vitality", sku: "still-water", keepsake: "linen-pouch" },
  { id: "steadiness", label: "Inner Steadiness", sku: null, keepsake: "desk-stone" }
];
const FOCUS_AXIS = {
  "love-harmony": "love",
  career: "career",
  abundance: "abundance",
  "calm-grounding": "vitality",
  "focus-learning": "steadiness",
  personality: "steadiness"
};
const FOCUS_PUBLIC = {
  personality: "Personality & Steadiness",
  abundance: "Abundance Mindset",
  "love-harmony": "Love & Partnership",
  career: "Career & Momentum",
  "focus-learning": "Focus & Learning",
  "calm-grounding": "Calm & Vitality"
};
const INSIGHT = {
  love: [
    "Warmth in close relationships grows from a repeated kinder tone, not from one dramatic gesture.",
    "Rose quartz on the wrist is a daily reminder to listen first and answer second."
  ],
  career: [
    "Momentum at a desk usually returns when one block of time has a clear start and a clear stop.",
    "Lapis and tiger's eye on the Quiet Desk bracelet mark that one priority and let the rest wait."
  ],
  abundance: [
    "A sense of enough grows when resources circulate with care, rather than when they are held tight.",
    "Citrine beside a small guardian bead is a symbol of abundance you can see while you tend what you already hold."
  ],
  annual: [
    "2027 is the Fire Goat year in the Chinese calendar, a cultural season of warmth and renewal.",
    "The red agate cord is a seasonal anchor for that warmer pace. It is a ritual you choose, not a verdict on the year."
  ],
  vitality: [
    "A quieter hour is easier to keep when the wrist carries a cool violet reminder to lengthen one ordinary minute.",
    "Amethyst and labradorite sit with Water and Wood: depth first, then a small fresh start."
  ],
  steadiness: [
    "When the day feels rushed, plans scatter. A heavier Earth or Wood stone gives the next step somewhere to land.",
    "Tiger's eye or green aventurine is the piece this profile invites as a steady daily anchor."
  ]
};
const ELEMENT_SHOP = {
  wood: "Wood · green aventurine for growth and fresh starts. A Wood piece feeds Fire when you want the next step to be seen.",
  fire: "Fire · red agate and rose quartz for warmth and connection. Fire settles toward Earth when the day needs a place to land.",
  earth: "Earth · tiger's eye for patience and a steady pace. Earth supports Metal when a decision needs a cleaner edge.",
  metal: "Metal · citrine and brushed steel for discernment and structure. Metal feeds Water when focus needs somewhere quiet to gather.",
  water: "Water · obsidian and amethyst for depth and calm. Water feeds Wood when a fresh start should grow from stillness."
};
const ELEMENT_GUIDE = [
  ["wood", "Wood · Vitality", "Green aventurine · Growth & fresh starts"],
  ["fire", "Fire · Warmth", "Red agate & rose quartz · Momentum & connection"],
  ["earth", "Earth · Grounding", "Tiger's eye · Patience & steady pace"],
  ["metal", "Metal · Clarity", "Citrine & brushed steel · Discernment & structure"],
  ["water", "Water · Stillness", "Obsidian & amethyst · Depth & calm"]
];
const KEEPSAKE_IDS = ["desk-stone", "silk-charm", "linen-pouch", "intention-card"];
const PAIRED = {
  "golden-vault": { role: "Element Role: Nourishes Water · Metal Clarity Anchor", tags: ["Cultivating abundance", "A clear daily edge", "Steady resource care"] },
  "red-agate": { role: "Element Role: Nourishes Earth · Fire Warmth Anchor", tags: ["A warmer seasonal pace", "Safe passage on travel days", "Visible momentum"] },
  "rose-quartz": { role: "Element Role: Fire Warmth · Open Connection", tags: ["Tenderness in conversation", "Listening at home", "A softer daily tone"] },
  "still-water": { role: "Element Role: Nourishes Wood · Water Stillness Anchor", tags: ["One unrushed minute", "A quieter wrist", "Depth before a reply"] },
  "quiet-desk": { role: "Element Role: Earth Patience · Desk Focus", tags: ["One priority at a time", "Study blocks with a clear end", "Composure at the desk"] },
  grove: { role: "Element Role: Nourishes Fire · Wood Growth Anchor", tags: ["A fresh start", "One path taking root", "Gentle forward motion"] },
  "warm-ground": { role: "Element Role: Nourishes Metal · Earth Grounding Anchor", tags: ["Patience in a long task", "A steady pace", "Presence in routine"] },
  "deep-current": { role: "Element Role: Nourishes Wood · Water Depth Anchor", tags: ["Stillness before a reply", "Depth without hurry", "Composure in a loud room"] },
  "desk-stone": { role: "Element Role: Earth & Metal · Desk Anchor", tags: ["A still point on the desk", "One task in view", "Composure between meetings"] },
  "silk-charm": { role: "Element Role: Fire & Earth · Travel Anchor", tags: ["A small departure ritual", "Intention you can carry", "Craft you can touch"] },
  "linen-pouch": { role: "Element Role: Water · Storage & Calm", tags: ["A place for the stones to rest", "A slower evening habit", "Gift-ready linen"] },
  "intention-card": { role: "Element Role: Metal · Ritual Note", tags: ["One written intention", "A gift-box folio", "Words in your own hand"] }
};

const catalog = {};
let cart = [];
let activeElement = "wood";
let quizStep = 1;
let lastFocus = null;

function mod(n, m) {
  return ((n % m) + m) % m;
}
function cap(word) {
  return word.charAt(0).toUpperCase() + word.slice(1);
}
function esc(value) {
  return String(value).replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[ch]));
}
function money(n) {
  const cents = Math.round(Number(n) * 100) % 100 !== 0;
  return Number(n).toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: cents ? 2 : 0,
    maximumFractionDigits: 2
  });
}
function moneyExact(n) {
  return Number(n).toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
function wordCount(text) {
  return text.trim().split(/\s+/).filter(Boolean).length;
}
function toHundred(raw) {
  const exact = CYCLE.map((key) => (raw[key] / CYCLE.reduce((sum, item) => sum + raw[item], 0)) * 100);
  const ints = exact.map((n) => Math.floor(n));
  let left = 100 - ints.reduce((sum, n) => sum + n, 0);
  const order = exact.map((n, i) => ({ i, frac: n - ints[i] })).sort((a, b) => b.frac - a.frac || a.i - b.i);
  for (let n = 0; n < left; n += 1) ints[order[n].i] += 1;
  const out = {};
  CYCLE.forEach((key, i) => { out[key] = ints[i]; });
  return out;
}
function stackId(a, b) {
  const pair = [a, b].slice().sort((x, y) => CYCLE.indexOf(x) - CYCLE.indexOf(y));
  return "stack-" + pair[0] + "-" + pair[1];
}
function addProduct(product) {
  catalog[product.id] = product;
  return product;
}
function registerSingles() {
  const rows = [
    ["golden-vault", "The Golden Vault Citrine & Pixiu Bracelet", "Abundance · Momentum · Safeguarding", 49, "Wealth", "metal", "citrine", "Citrine has long been kept in Chinese households beside Pixiu, a traditional guardian figure associated with looking after resources. In Five Elements thinking, a golden tone sits with Earth and Metal: steady ground, and a clean edge. Worn together they remind you to let good things circulate, to notice momentum, and to safeguard what you already tend. The piece is cultural symbolism for a daily mindfulness practice."],
    ["red-agate", "2027 Fire Goat Red Agate Harmony Cord", "Peace · Renewal · Safe Passage", 44, "Protection", "fire", "agate", "Red agate carries a warm Fire tone in this collection. The cord marks the Fire Goat year in the Chinese calendar, a cultural season of renewal rather than a personal verdict. Wear it as a small sign of peace you choose for yourself on travel days and busy weeks. The stone varies naturally. The meaning is a ritual you activate."],
    ["rose-quartz", "The Open Heart Rose Quartz & Lotus Cord", "Tenderness · Warmth · Harmony", 46, "Love", "fire", "rose", "Rose quartz and a small lotus clasp sit in the Love edit. The lotus is a classical sign of opening without strain. This cord is a daily reminder to practice tenderness in how you speak and how you listen, including to yourself. It is a symbol of warmth and harmony, made to be worn."],
    ["still-water", "The Still Water Amethyst & Labradorite Bracelet", "Calm · Clarity · Poise", 46, "Calm & Clarity", "water", "amethyst", "Amethyst and labradorite are paired for people who want a quieter wrist. A cool violet tone is traditionally associated with reflection and a slower pace. Use the bracelet as a visual anchor when you sit for one unrushed minute. It accompanies a calm habit. It does not manage your mind for you."],
    ["quiet-desk", "The Quiet Desk Lapis & Tiger's Eye Bracelet", "Direction · Focus · Composure", 48, "Career & Focus", "earth", "lapis", "Lapis lazuli and tiger's eye meet in a bracelet for work and study blocks. Lapis has long been associated with careful thought. Tiger's eye adds an Earth tone of patience. Together they are a reminder to pick one priority and stay with it for a set time. The result of your work is still yours to make."],
    ["grove", "The Grove Path Green Aventurine Bracelet", "Growth · Opportunity · Ease", 46, "Five Elements", "wood", "jade", "Green aventurine is this studio's Wood stone: a green associated with growth, paths, and fresh starts. The Grove Path bracelet is a daily mindfulness anchor for people who begin many things and want one of them to take root. It pairs with a Fire piece when you want that Wood note to feed a visible spark."],
    ["warm-ground", "The Warm Ground Tiger's Eye Bracelet", "Stability · Patience · Presence", 48, "Five Elements", "earth", "tiger", "Tiger's eye is the Earth anchor in this line. Its banded gold-brown is traditionally associated with patience and a steady pace. Wear it when you want a heavier, quieter presence on the wrist, especially beside a Metal or Fire piece. The stone is natural and will not match a screen color exactly."],
    ["deep-current", "The Deep Current Obsidian Bracelet", "Stillness · Depth · Composure", 46, "Five Elements", "water", "obsidian", "Obsidian is the Water anchor: a dark, glossy stone traditionally associated with depth and composure. Here it is a mindfulness reminder to let some noise pass before you answer. It is often paired with green aventurine, the Wood stone that Water is said to feed. The pairing is a cultural picture, not a personal verdict."]
  ];
  rows.forEach((row) => {
    addProduct({
      id: row[0], name: row[1], mantra: row[2], price: row[3], intention: row[4],
      element: row[5], tone: row[6], story: row[7], kind: "jewelry", age: AGE,
      wear: WEAR, materials: MATERIALS, shipping: SHIPPING
    });
  });
  addProduct({
    id: "desk-stone",
    name: "The Grounded Desk Fluorite & Brass Stand",
    mantra: "Earth & Metal · Desk Anchor · Composure",
    price: 24,
    intention: "Keepsakes",
    element: "earth",
    also: ["metal"],
    tone: "fluorite",
    kind: "keepsake",
    age: "Adult desk object. Not for children 12 and under.",
    story: "A faceted green-gold fluorite point sits on a brushed brass square. It is a desk anchor for an adult study or work table: one still object in view while you finish the block you already started. It is a cultural keepsake, not a service.",
    wear: "Set the stand where you can see it at the start of one work block. Move it aside when the block ends. The habit is yours.",
    materials: "Natural fluorite and solid brushed brass. Color varies. Not jewelry, and not for children 12 and under.",
    shipping: SHIPPING
  });
  addProduct({
    id: "silk-charm",
    name: "The Safe Passage Braided Silk Bag & Car Charm",
    mantra: "Fire & Earth · Travel · Intention · Craft",
    price: 19,
    intention: "Keepsakes",
    element: "fire",
    also: ["earth"],
    tone: "silk",
    kind: "keepsake",
    age: "Adult charm. Not for children 12 and under.",
    story: "A hand-braided crimson silk knot, a small jade bead, and a brushed bronze ring. Hang it on a bag or a mirror as a departure ritual you set yourself. It is adult craft, not a plastic novelty, and nothing is performed on your behalf.",
    wear: "Tie it where you will touch it as you leave. Name one intention for the outing. Thirty seconds is enough.",
    materials: "Silk cord, a small jade bead, and a brushed bronze ring. Adult keepsake. Not for children 12 and under.",
    shipping: SHIPPING
  });
  addProduct({
    id: "linen-pouch",
    name: "The Quiet Rest Linen Sachet & Crystal Chip Pouch",
    mantra: "Water · Care · Storage · Calm",
    price: 18,
    intention: "Keepsakes",
    element: "water",
    tone: "linen",
    kind: "keepsake",
    age: "Adult storage pouch. Not for children 12 and under.",
    story: "Oat linen wrapped around a small pouch of white crystal chips, for resting bracelets between wears. A bag that reaches $75 still includes a separate $0 white crystal chip pouch. This $18 piece is the linen gift wrap you can buy on its own.",
    wear: "Place a bracelet inside when you take it off. The chips are for the jewelry, not for the body.",
    materials: "Oat linen and white crystal chips. A storage custom for adult jewelry. Not for children 12 and under.",
    shipping: SHIPPING
  });
  addProduct({
    id: "intention-card",
    name: "Embossed Intention Card & Five Elements Folio",
    mantra: "Metal · Ritual · Gift · Keepsake",
    price: 4.99,
    intention: "Keepsakes",
    element: "metal",
    tone: "citrine",
    kind: "keepsake",
    age: "Gift-box stationery for Adult Jewelry (Ages 14+).",
    story: "A small gold-tone card and a folded Five Elements note sit in the box so someone can write one intention in their own words. It is stationery for an adult gift. It is not a service, and nothing is performed on your behalf.",
    wear: "Place the card in the box, or keep it on a desk as a written intention for the day. The words should be the wearer's, not a script from us.",
    materials: "Textured gold-tone card and a short cultural note on paper. Stationery, not a gemstone. Offered with Adult Jewelry (Ages 14+).",
    shipping: SHIPPING
  });
}
function ensureStack(a, b) {
  const id = stackId(a, b);
  if (catalog[id]) return catalog[id];
  const pair = [a, b].slice().sort((x, y) => CYCLE.indexOf(x) - CYCLE.indexOf(y));
  const first = catalog[ELEMENT_SKU[pair[0]]];
  const second = catalog[ELEMENT_SKU[pair[1]]];
  const name = STACK_NAMES[id] || (cap(pair[0]) + " & " + cap(pair[1]) + " Nourishing Stack");
  return addProduct({
    id,
    name,
    mantra: "Balance · Rhythm · Intention",
    price: 68,
    compareAt: 80,
    save: 12,
    intention: "Five Elements",
    element: pair[0],
    tone: "duo",
    kind: "stack",
    pieces: [first.id, second.id],
    elements: pair,
    age: AGE,
    story: name + " places " + first.name + " beside " + second.name + ". In the nourishing cycle these elements sit in a feeding relationship; here they are simply worn together as a two-piece ritual. One stone carries " + ASSOC[pair[0]] + ". The other carries " + ASSOC[pair[1]] + ". The set is a tangible daily reminder for the focus you are practicing. It is adult jewelry, priced at $68, which is $12 below the $80 set price.",
    role: "Element Role: " + cap(pair[0]) + " & " + cap(pair[1]) + " Nourishing Pair",
    tags: ["A two-piece daily ritual", "Balance you can wear", "Adult jewelry"],
    wear: WEAR,
    materials: MATERIALS + " This set includes " + first.name + " and " + second.name + ".",
    shipping: SHIPPING
  });
}
function registerCoreStacks() {
  [["wood", "fire"], ["fire", "earth"], ["earth", "metal"], ["metal", "water"], ["water", "wood"]].forEach((pair) => ensureStack(pair[0], pair[1]));
}
function dominantOf(scores, season) {
  const max = Math.max(...CYCLE.map((key) => scores[key]));
  const tied = CYCLE.filter((key) => scores[key] === max);
  return tied.includes(season) ? season : tied[0];
}
function invitedPair(dominant, scores) {
  const index = CYCLE.indexOf(dominant);
  const child = CYCLE[(index + 1) % 5];
  const ranked = CYCLE.filter((key) => key !== dominant).slice().sort((a, b) => scores[a] - scores[b] || CYCLE.indexOf(a) - CYCLE.indexOf(b));
  const low = ranked[0];
  if (low === child) return [child, CYCLE[(index + 4) % 5]];
  return [child, low];
}
function computeProfile(input) {
  const year = Number(input.year);
  const month = Number(input.month);
  const stem = STEMS[mod(year - 4, 10)];
  const branch = BRANCH_ELEMENT[mod(year - 4, 12)];
  const season = SEASON[month];
  const raw = { wood: 8, fire: 8, earth: 8, metal: 8, water: 8 };
  raw[stem.element] += 18;
  raw[branch] += 10;
  raw[season] += 20;
  if ([1, 4, 7, 10].includes(month)) raw.earth += 6;
  const focusBoost = {
    personality: { [stem.element]: 8 },
    abundance: { metal: 6, earth: 4 },
    "love-harmony": { fire: 6, wood: 4 },
    career: { metal: 5, fire: 5 },
    "focus-learning": { water: 6, wood: 4 },
    "calm-grounding": { earth: 6, water: 4 }
  }[input.focus] || {};
  Object.keys(focusBoost).forEach((key) => { raw[key] += focusBoost[key]; });
  const styleBoost = { crystal: { water: 6 }, metal: { metal: 6 }, jade: { wood: 6 }, earth: { earth: 6 } }[input.style] || {};
  Object.keys(styleBoost).forEach((key) => { raw[key] += styleBoost[key]; });
  const scores = toHundred(raw);
  const dominant = dominantOf(scores, season);
  const nourishing = invitedPair(dominant, scores);
  const bundle = ensureStack(nourishing[0], nourishing[1]);
  return {
    scores,
    dominant,
    nourishing,
    zodiac: cap(stem.element) + " " + ANIMALS[mod(year - 4, 12)],
    season,
    focus: input.focus,
    style: input.style,
    bundle
  };
}
function buildReport(profile) {
  const n1 = profile.nourishing[0];
  const n2 = profile.nourishing[1];
  const p1 = P1[profile.dominant];
  const p2 = cap(n1) + " is the element your " + cap(profile.dominant) + " strength traditionally feeds. It is associated with " + ASSOC[n1] + ". " + cap(n2) + " is the quieter element this profile invites beside it, associated with " + ASSOC[n2] + ". For " + FOCUS_LABEL[profile.focus] + ", " + FOCUS_LINE[profile.focus];
  const pieceA = catalog[ELEMENT_SKU[n1]].name;
  const pieceB = catalog[ELEMENT_SKU[n2]].name;
  const withName = (name) => (/^the /i.test(name) ? name : "the " + name);
  const p3 = "We paired " + withName(pieceA) + " with " + withName(pieceB) + " in " + profile.bundle.name + ". Put them on as a tangible daily ritual reminder for the focus you chose. The set is $68, $12 below the $80 set price.";
  const text = [p1, p2, p3].join(" ");
  return { paragraphs: [p1, p2, p3], text, words: wordCount(text) };
}

function rawAffinity(scores, id) {
  if (id === "love") return 0.55 * scores.fire + 0.45 * scores.wood;
  if (id === "career") return 0.55 * scores.metal + 0.45 * scores.fire;
  if (id === "abundance") return 0.55 * scores.earth + 0.45 * scores.metal;
  if (id === "annual") return 0.40 * scores.fire + 0.35 * scores.earth + 0.25 * scores.wood;
  if (id === "vitality") return 0.55 * scores.water + 0.45 * scores.wood;
  return 0.55 * scores.water + 0.45 * scores.earth;
}
function computeSixDimensions(profile, day = 0) {
  const dayN = Number(day) || 0;
  const scored = AXES.map((axis, axisIndex) => {
    let raw = rawAffinity(profile.scores, axis.id);
    if (FOCUS_AXIS[profile.focus] === axis.id) raw -= 3.2;
    if (dayN >= 1 && dayN <= 31) raw += ((dayN + axisIndex * 7) % 5 - 2) * 0.6;
    return { axis, axisIndex, rawHundredths: Math.round(raw * 100) };
  });
  const ranked = scored.slice().sort((a, b) => a.rawHundredths - b.rawHundredths || a.axisIndex - b.axisIndex);
  const bands = [
    { base: 46, span: 8, status: "FOCUS AREA" },
    { base: 56, span: 8, status: "FOCUS AREA" },
    { base: 66, span: 5, status: "STEADY" },
    { base: 74, span: 5, status: "STEADY" },
    { base: 81, span: 5, status: "STRENGTH" },
    { base: 87, span: 5, status: "STRENGTH" }
  ];
  const byId = {};
  ranked.forEach((item, rank) => {
    const fractionTenths = mod(Math.round(item.rawHundredths / 10), 10);
    const band = bands[rank];
    // The calibration bands are in tenths. Round the final score only once.
    const score = Math.round((band.base * 10 + fractionTenths * band.span) / 10) / 10;
    let sku = item.axis.sku;
    if (item.axis.id === "steadiness") sku = profile.scores.wood <= profile.scores.earth ? "grove" : "warm-ground";
    byId[item.axis.id] = {
      id: item.axis.id,
      label: item.axis.label,
      score,
      status: band.status,
      baseline: BASELINE,
      sku,
      keepsakeSku: item.axis.keepsake
    };
  });
  return AXES.map((axis) => byId[axis.id]);
}
function companionFor(profile) {
  const primary = profile.nourishing[0];
  if (primary === "earth" || primary === "metal") return "desk-stone";
  if (primary === "fire" || primary === "wood") return "silk-charm";
  return "linen-pouch";
}
function applyPaired() {
  Object.keys(PAIRED).forEach((id) => {
    if (catalog[id]) Object.assign(catalog[id], PAIRED[id]);
  });
}

registerSingles();
registerCoreStacks();
applyPaired();
const CORE_IDS = Object.keys(catalog).slice();
const SHOP_IDS = CORE_IDS.filter((id) => catalog[id].kind === "jewelry" || catalog[id].kind === "stack");
const SHELF_HIDDEN = "stack-wood-water";


let wishes = new Set();
let currentProfile = null;
let activeFilter = "all";

const MATERIAL_LINE = {
  wood: "Recommended material: green aventurine.",
  fire: "Recommended material: red agate.",
  earth: "Recommended material: tiger's eye.",
  metal: "Recommended material: citrine with a matte bronze bead.",
  water: "Recommended material: obsidian."
};
const MEDIA = {
  "golden-vault": ["./assets/prod-citrine-pixiu.jpg", "./assets/worn-wrist-warm.jpg"],
  "red-agate": ["./assets/prod-fire-agate.jpg", "./assets/worn-wrist-warm.jpg"],
  "rose-quartz": ["./assets/prod-rose-moonstone.jpg", "./assets/worn-wrist-warm.jpg"],
  "still-water": ["./assets/prod-amethyst-calm.jpg", "./assets/worn-wrist-dark.jpg"],
  "quiet-desk": ["./assets/prod-obsidian-shield.jpg", "./assets/worn-wrist-dark.jpg"],
  grove: ["./assets/prod-wood-aventurine.jpg", "./assets/worn-wrist-warm.jpg"],
  "warm-ground": ["./assets/prod-obsidian-shield.jpg", "./assets/worn-wrist-dark.jpg"],
  "deep-current": ["./assets/prod-obsidian-shield.jpg", "./assets/worn-wrist-dark.jpg"],
  "desk-stone": ["./assets/keepsake-desk-stone.jpg", "./assets/keepsake-desk-stone.jpg"],
  "silk-charm": ["./assets/keepsake-silk-charm.jpg", "./assets/keepsake-silk-charm.jpg"],
  "linen-pouch": ["./assets/prod-amethyst-calm.jpg", "./assets/prod-bundle-duo.jpg"],
  "intention-card": ["./assets/prod-bundle-duo.jpg", "./assets/prod-bundle-duo.jpg"]
};
Object.keys(STACK_NAMES).forEach((id) => {
  MEDIA[id] = ["./assets/prod-bundle-duo.jpg", "./assets/worn-wrist-warm.jpg"];
});
const IMAGE_DESCRIPTION = {
  "prod-citrine-pixiu.jpg": "Golden bead bracelet with a round accent bead on stone and linen",
  "prod-obsidian-shield.jpg": "Black and brown bead bracelet on pale stone",
  "prod-rose-moonstone.jpg": "Pale pink and white bead bracelet with a lotus charm on stone",
  "prod-amethyst-calm.jpg": "Purple and blue bead bracelet beside a ceramic dish",
  "prod-bundle-duo.jpg": "Green bead bracelet and red cord bracelet beside a blank card on stone",
  "prod-wood-aventurine.jpg": "Green aventurine bead bracelet with a bronze spacer on stone and linen",
  "prod-fire-agate.jpg": "Red agate bead bracelet with a crimson cord on sandstone and linen",
  "keepsake-desk-stone.jpg": "Green-gold crystal point on a brushed brass stand in a walnut tray",
  "keepsake-silk-charm.jpg": "Crimson silk knot charm with a jade bead and bronze ring beside a blank card",
  "worn-wrist-warm.jpg": "Pale crystal bracelet and fine red cord worn with a linen sleeve",
  "worn-wrist-dark.jpg": "Black and gold-brown bead bracelets worn with a charcoal sleeve"
};
const HEART_PATH = "M12 19s-7-4.4-7-9a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 4.6-7 9-7 9z";
const HEART = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none"><path stroke="#F5F1EB" stroke-width="3.5" d="' + HEART_PATH + '"></path><path class="heart-ink" stroke="currentColor" stroke-width="1.25" d="' + HEART_PATH + '"></path></svg>';

function mediaFor(id) {
  if (MEDIA[id]) return MEDIA[id];
  return ["./assets/prod-bundle-duo.jpg", "./assets/worn-wrist-warm.jpg"];
}
function imageDescription(src) {
  return IMAGE_DESCRIPTION[src.split("/").pop()];
}
function priceLine(product) {
  if (product.save) return money(product.price) + ' <span class="save">· Pair Save $' + product.save + "</span>";
  return money(product.price);
}
function matchIds(profile) {
  const ids = new Set();
  if (!profile) return ids;
  ids.add(profile.bundle.id);
  profile.nourishing.forEach((el) => ids.add(ELEMENT_SKU[el]));
  (profile.dims || []).filter((dim) => dim.status === "FOCUS AREA").forEach((dim) => {
    ids.add(dim.sku);
    ids.add(dim.keepsakeSku);
  });
  return ids;
}
function matchesElement(product, el) {
  if (product.elements && product.elements.includes(el)) return true;
  if (product.element === el) return true;
  if (product.also && product.also.includes(el)) return true;
  return false;
}
function idsForFilter(filter) {
  if (filter === "match") return [...matchIds(currentProfile)].filter((id) => catalog[id]);
  if (filter === "keepsakes") return KEEPSAKE_IDS.slice();
  if (String(filter).indexOf("el-") === 0) {
    const el = filter.slice(3);
    return CORE_IDS.filter((id) => matchesElement(catalog[id], el));
  }
  if (filter === "all") return SHOP_IDS.filter((id) => id !== SHELF_HIDDEN);
  if (filter === "Five Elements") return CORE_IDS.filter((id) => catalog[id].intention === "Five Elements");
  return SHOP_IDS.filter((id) => catalog[id].intention === filter);
}
function cardHtml(id) {
  const product = catalog[id];
  const pics = mediaFor(product.id);
  const wished = wishes.has(product.id) ? "true" : "false";
  const matched = currentProfile && matchIds(currentProfile).has(product.id);
  const flag = matched ? '<p class="match-line">Matches your profile</p>' : "";
  return '<article class="card"><button class="card-open" type="button" data-action="open" data-id="' + esc(product.id) + '" aria-label="View ' + esc(product.name) + '"></button>' +
    '<div class="card-media"><img class="primary-img" src="' + pics[0] + '" alt="' + esc(imageDescription(pics[0])) + '">' +
    (pics[1] === pics[0] ? "" : '<img class="hover-img" src="' + pics[1] + '" alt="' + esc(imageDescription(pics[1])) + '" aria-hidden="true">') +
    '<button class="wish" type="button" data-action="wish" data-id="' + esc(product.id) + '" aria-pressed="' + wished + '" aria-label="Keep ' + esc(product.name) + '">' + HEART + "</button></div>" +
    flag + "<h3>" + esc(product.name) + "</h3><p class=\"mantra\">" + esc(product.mantra) + "</p><p class=\"price\">" + priceLine(product) + "</p></article>";
}
function renderElementRail() {
  const host = document.getElementById("element-rail");
  if (!host) return;
  if (!host.firstElementChild) {
    host.innerHTML = ELEMENT_GUIDE.map((row) =>
      '<button type="button" data-action="element-filter" data-el="' + row[0] + '"><strong>' + esc(row[1]) + "</strong><span>" + esc(row[2]) + "</span></button>"
    ).join("");
  }
  host.querySelectorAll("button").forEach((button) => {
    button.setAttribute("aria-pressed", String(activeFilter === "el-" + button.dataset.el));
  });
}
function renderChips() {
  const chips = [["all", "All"], ["Wealth", "Wealth"], ["Protection", "Protection"], ["Love", "Love"], ["Calm & Clarity", "Calm & Clarity"], ["Career & Focus", "Career & Focus"], ["Five Elements", "Five Elements"], ["keepsakes", "Keepsakes"]];
  if (currentProfile) chips.unshift(["match", "My Profile Match (" + matchIds(currentProfile).size + ")"]);
  document.getElementById("shop-chips").innerHTML = chips.map((chip) => {
    return '<button class="chip" type="button" data-action="filter" data-filter="' + esc(chip[0]) + '" aria-pressed="' + (chip[0] === activeFilter ? "true" : "false") + '">' + esc(chip[1]) + "</button>";
  }).join("");
}
function renderKeepsakes() {
  const host = document.getElementById("keep-grid");
  if (host) host.innerHTML = KEEPSAKE_IDS.map((id) => cardHtml(id)).join("");
}
function renderShop(filter) {
  activeFilter = filter;
  const title = document.getElementById("shop-title");
  if (filter === "all") title.textContent = "Curated Pieces";
  else if (filter === "match") title.textContent = "My Profile Match";
  else if (filter === "keepsakes") title.textContent = "Keepsakes";
  else if (String(filter).indexOf("el-") === 0) title.textContent = cap(filter.slice(3));
  else title.textContent = filter;
  const ids = idsForFilter(filter);
  document.getElementById("shop-count").textContent = ids.length + (ids.length === 1 ? " piece" : " pieces");
  document.getElementById("shop-grid").innerHTML = ids.length
    ? ids.map((id) => cardHtml(id)).join("")
    : '<p class="empty">No pieces in this edit yet.</p>';
  const tip = document.getElementById("element-tip");
  if (tip) {
    const show = String(filter).indexOf("el-") === 0;
    tip.hidden = !show;
    tip.textContent = show ? ELEMENT_SHOP[filter.slice(3)] : "";
  }
  const note = document.getElementById("match-note");
  if (note) {
    if (currentProfile) {
      note.hidden = false;
      const prefix = filter === "match" ? "Showing pieces matched to your " : "Profile matches are marked for your ";
      note.textContent = prefix + currentProfile.zodiac + " profile · Focus: " + FOCUS_PUBLIC[currentProfile.focus];
    } else note.hidden = true;
  }
  renderChips();
  renderElementRail();
  renderKeepsakes();
}
function applyFilter(filter) {
  const restoreChip = document.activeElement?.dataset.action === "filter";
  renderShop(filter);
  if (restoreChip) document.querySelector("#shop-chips [aria-pressed='true']")?.focus({ preventScroll: true });
}
function point(index) {
  const angle = (-90 + index * 72) * Math.PI / 180;
  return { x: 50 + Math.cos(angle) * 36, y: 50 + Math.sin(angle) * 36 };
}
function shorten(a, b, pad) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy) || 1;
  return {
    x1: a.x + (dx / len) * pad,
    y1: a.y + (dy / len) * pad,
    x2: b.x - (dx / len) * pad,
    y2: b.y - (dy / len) * pad
  };
}
function drawCycle(active) {
  const host = document.getElementById("cycle");
  const box = host.getBoundingClientRect();
  const pad = box.width ? (52 / box.width) * 100 : 12;
  const pts = CYCLE.map((_, i) => point(i));
  host.querySelectorAll(".node").forEach((btn) => {
    const index = CYCLE.indexOf(btn.dataset.el);
    btn.style.left = pts[index].x + "%";
    btn.style.top = pts[index].y + "%";
    btn.setAttribute("aria-pressed", btn.dataset.el === active ? "true" : "false");
  });
  const paths = [];
  for (let i = 0; i < 5; i += 1) {
    const next = (i + 1) % 5;
    const on = CYCLE[i] === active;
    const seg = shorten(pts[i], pts[next], pad);
    paths.push('<path d="M' + seg.x1.toFixed(2) + " " + seg.y1.toFixed(2) + " L" + seg.x2.toFixed(2) + " " + seg.y2.toFixed(2) + '" fill="none" stroke="#C8923E" stroke-width="' + (on ? "1.2" : "0.45") + '" stroke-opacity="' + (on ? "1" : "0.28") + '" marker-end="url(#ah)"></path>');
  }
  for (let i = 0; i < 5; i += 1) {
    const next = (i + 2) % 5;
    const on = CYCLE[i] === active;
    const seg = shorten(pts[i], pts[next], pad);
    paths.push('<path d="M' + seg.x1.toFixed(2) + " " + seg.y1.toFixed(2) + " L" + seg.x2.toFixed(2) + " " + seg.y2.toFixed(2) + '" fill="none" stroke="#F5F1EB" stroke-width="' + (on ? "0.9" : "0.4") + '" stroke-dasharray="1.6 1.3" stroke-opacity="' + (on ? "0.95" : "0.35") + '"></path>');
  }
  const compass = '<circle cx="50" cy="50" r="44" fill="none" stroke="rgba(245,241,235,0.12)" stroke-dasharray="0.8 1.1"></circle><circle cx="50" cy="50" r="35" fill="none" stroke="rgba(245,241,235,0.12)" stroke-dasharray="0.5 1.2"></circle>';
  document.getElementById("cycle-svg").innerHTML = '<defs><marker id="ah" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#C8923E"></path></marker></defs>' + compass + paths.join("");
  const info = ELEMENT_COPY[active];
  const product = catalog[ELEMENT_SKU[active]];
  const stone = { wood: "Green aventurine", fire: "Red agate", earth: "Tiger's eye", metal: "Citrine", water: "Obsidian" }[active];
  const activeMark = document.getElementById("mark-active");
  const nourishMark = document.getElementById("mark-nourish");
  const balanceMark = document.getElementById("mark-balance");
  if (activeMark) activeMark.textContent = info.name + " Active";
  if (nourishMark) nourishMark.textContent = "Nourish → " + info.nourishes;
  if (balanceMark) balanceMark.textContent = "Balance · " + info.balances;
  document.getElementById("cycle-copy").innerHTML = '<p class="element-kicker">Selected Element: ' + esc(info.name) + "</p><p>" + esc(info.nourishText) + "</p><p>" + esc(info.balanceText) + '</p><p class="element-stone">Recommended Stone: ' + esc(stone + " · " + product.name + " · " + money(product.price)) + "</p>";
}
function showView(view, scrollId, route = scrollId || view, focus = false) {
  document.querySelectorAll("[data-view-panel]").forEach((panel) => {
    panel.classList.toggle("on", panel.dataset.viewPanel === view);
  });
  const menu = document.getElementById("nav-panel");
  menu.classList.remove("open");
  const menuBtn = document.querySelector("[data-action='menu']");
  if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");
  const panel = document.querySelector("[data-view-panel].on");
  const target = scrollId ? document.getElementById(scrollId) : panel.querySelector("h1");
  if (focus && target) {
    const heading = target.matches("h1, h2") ? target : target.querySelector("h2");
    if (heading) {
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }
  }
  if (scrollId && target) {
    target.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
  } else {
    window.scrollTo(0, 0);
  }
  try {
    if (location.hash !== "#" + route) history.replaceState(null, "", "#" + route);
  } catch (err) { /* file pages */ }
}
function scrollBehavior() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
}
function openOverlay(id) {
  const current = document.querySelector("dialog[open]");
  const next = document.getElementById(id);
  if (current === next) return;
  if (current) current.close();
  else lastFocus = document.activeElement;
  next.showModal();
  document.body.classList.add("lock");
}
function closeOverlays() {
  const current = document.querySelector("dialog[open]");
  if (!current) return;
  current.close();
  document.body.classList.remove("lock");
  const target = lastFocus && lastFocus.isConnected ? lastFocus : document.querySelector(".bag-btn");
  target.focus({ preventScroll: true });
  lastFocus = null;
}
function subtotal() {
  return cart.reduce((sum, line) => sum + catalog[line.id].price * line.qty, 0);
}
function renderCart() {
  const count = cart.reduce((sum, line) => sum + line.qty, 0);
  document.getElementById("cart-count").textContent = String(count);
  const sum = subtotal();
  document.getElementById("meter-fill").style.width = Math.min(100, (sum / 75) * 100) + "%";
  const note = document.getElementById("meter-note");
  if (sum < 50) note.textContent = "Add " + moneyExact(Math.max(0, 50 - sum)) + " for free U.S. shipping.";
  else if (sum < 75) note.textContent = "Free U.S. shipping is unlocked. Add " + moneyExact(75 - sum) + " for a white crystal chip pouch.";
  else note.textContent = "Free U.S. shipping and a white crystal chip pouch are in this bag.";
  document.getElementById("cart-lines").innerHTML = cart.map((line) => {
    const product = catalog[line.id];
    return '<div class="cart-line"><div><strong>' + esc(product.name) + '</strong><p class="age">' + esc(product.age) + '</p><div class="qty"><button type="button" data-action="qty" data-id="' + esc(product.id) + '" data-dir="-1" aria-label="Decrease quantity for ' + esc(product.name) + '">−</button><span>' + line.qty + '</span><button type="button" data-action="qty" data-id="' + esc(product.id) + '" data-dir="1" aria-label="Increase quantity for ' + esc(product.name) + '">+</button></div></div><div>' + moneyExact(product.price * line.qty) + "</div></div>";
  }).join("") || "<p>Your bag is empty.</p>";
  const gift = sum >= 75 ? '<div class="cart-line gift"><div><strong>White Crystal Chip Pouch</strong><p>Gift · a jewelry-rest custom. Not for the body.</p></div><div>$0.00</div></div>' : "";
  document.getElementById("cart-lines").insertAdjacentHTML("beforeend", gift);
  const hasCard = cart.some((line) => line.id === "intention-card");
  document.getElementById("cart-suggest").innerHTML = hasCard ? "" : '<div class="cart-line"><div><strong>Embossed Intention Card</strong><p>Gift-box upgrade · $4.99</p></div><button class="btn primary" type="button" data-action="add" data-id="intention-card">Add</button></div>';
  const shipping = sum === 0 ? 0 : (sum >= 50 ? 0 : 5.95);
  document.getElementById("cart-totals").innerHTML = "<div><span>Subtotal</span><span>" + moneyExact(sum) + "</span></div><div><span>U.S. shipping</span><span>" + (shipping === 0 ? (sum >= 50 ? "Free" : "—") : moneyExact(shipping)) + "</span></div><div><strong>Total</strong><strong>" + moneyExact(sum + shipping) + "</strong></div>";
  try { localStorage.setItem(STORE.cart, JSON.stringify(cart)); } catch (err) { /* private mode */ }
}
function addToCart(id, quiet) {
  if (!catalog[id]) return;
  const fromCartSuggestion = document.activeElement?.closest("#cart-suggest");
  const line = cart.find((item) => item.id === id);
  if (line) line.qty += 1;
  else cart.push({ id, qty: 1 });
  renderCart();
  if (fromCartSuggestion) document.querySelector('#cart [data-action="qty"][data-id="' + id + '"][data-dir="1"]')?.focus();
  if (quiet) return;
  openOverlay("cart");
}
function setQty(id, dir) {
  const line = cart.find((item) => item.id === id);
  if (!line) return;
  line.qty += dir;
  if (line.qty <= 0) cart = cart.filter((item) => item.id !== id);
  renderCart();
  const replacement = document.querySelector('#cart [data-id="' + id + '"][data-dir="' + dir + '"]');
  (replacement || document.querySelector("#cart .qty button") || document.querySelector("#cart [autofocus]")).focus();
}
function pairOptions(product) {
  if (product.kind === "stack") return [catalog[product.pieces[0]], product];
  if (product.kind === "keepsake") return [product];
  const pairId = Object.keys(STACK_NAMES).find((id) => catalog[id] && catalog[id].pieces && catalog[id].pieces.includes(product.id));
  return pairId ? [product, catalog[pairId]] : [product];
}
function keepsakeOfferId(product) {
  if (product.id === "intention-card") return "silk-charm";
  if (product.element === "fire" || product.element === "wood") return "silk-charm";
  if (product.elements && (product.elements.includes("fire") || product.elements.includes("wood"))) return "silk-charm";
  return "intention-card";
}
function openPdp(id, options, fromChoice = false) {
  const product = catalog[id];
  if (!product) return;
  options = options || pairOptions(product);
  const pics = mediaFor(product.id);
  const panels = [
    ["The Story & Five Elements Meaning", product.story],
    ["How to Wear", product.wear],
    ["Natural Materials & Adult 14+", product.materials],
    ["U.S. Shipping & 30-Day Returns", product.shipping]
  ];
  const thumbs = pics[0] === pics[1]
    ? ""
    : '<div class="thumbs">' + pics.map((src, index) => '<button type="button" data-action="photo" data-src="' + src + '" aria-pressed="' + (index === 0) + '"><img src="' + src + '" alt="' + esc(imageDescription(src)) + '"></button>').join("") + '</div>';
  const choices = options.map((item) => {
    const label = item.kind === "stack" ? "Nourishing pair " + money(item.price) + " · Save $12" : "This piece " + money(item.price);
    return '<button class="choice-btn" type="button" data-action="pick" data-id="' + esc(item.id) + '" aria-pressed="' + (item.id === product.id) + '">' + esc(label) + "</button>";
  }).join("");
  const dialog = document.getElementById("pdp");
  dialog.innerHTML =
    '<button class="text-btn pdp-close" type="button" data-action="close-overlays" autofocus>Close</button>' +
    '<div class="pdp-gallery"><div class="pdp-photo"><img id="pdp-hero" src="' + pics[0] + '" alt="' + esc(imageDescription(pics[0])) + '"></div>' + thumbs + "</div>" +
    '<div class="pdp-info"><p class="eyebrow">' + esc(product.intention) + '</p>' +
    '<h2 id="pdp-title">' + esc(product.name) + "</h2><p class=\"mantra\">" + esc(product.mantra) + "</p>" +
    '<p class="price" id="pdp-price">' + priceLine(product) + (product.compareAt ? '<span class="fine"> Compared with the $80 set price.</span>' : "") + "</p>" +
    '<p class="age">' + esc(product.age) + "</p>" +
    '<div class="paired"><p class="eyebrow">Best Paired For</p><p class="paired-role">' + esc(product.role || ("Element Role: " + cap(product.element))) + '</p><p class="paired-tags">' + esc((product.tags || ["Daily intention", "Mindful wear", "Adult ritual"]).join(" · ")) + "</p></div>" +
    '<p class="fine">Best paired for the rhythm above. Illustrative prototype photography.</p>' +
    '<div class="choice-row">' + choices + "</div>" +
    '<button class="btn primary wide" id="pdp-add" type="button" data-action="add" data-id="' + esc(product.id) + '">Add to bag</button>' +
    panels.map((panel, index) => '<div class="acc"><button class="acc-btn" type="button" data-action="acc" aria-controls="pdp-panel-' + index + '" aria-expanded="' + (index === 0) + '"><span>' + esc(panel[0]) + '</span><span aria-hidden="true">' + (index === 0 ? "–" : "+") + '</span></button><div id="pdp-panel-' + index + '" class="acc-panel' + (index === 0 ? " open" : "") + '"><p>' + esc(panel[1]) + "</p></div></div>").join("") +
    (function () {
      const extra = catalog[keepsakeOfferId(product)];
      return '<div class="pair-row"><span>Pair with a Keepsake · ' + esc(extra.name) + " · " + money(extra.price) + '</span><button class="btn line" type="button" data-action="add-quiet" data-id="' + esc(extra.id) + '">+ Add</button></div><p id="pdp-add-status" class="fine" role="status"></p>';
    })() +
    "</div>";
  if (fromChoice) dialog.querySelector('[data-action="pick"][aria-pressed="true"]').focus({ preventScroll: true });
  else openOverlay("pdp");
}
function setQuizStep(step, focus = false) {
  quizStep = step;
  document.querySelectorAll(".step").forEach((node) => node.classList.toggle("on", Number(node.dataset.step) === step));
  document.querySelectorAll("#quiz-steps li").forEach((node, index) => {
    const current = index === step - 1;
    node.classList.toggle("now", current);
    if (current) node.setAttribute("aria-current", "step");
    else node.removeAttribute("aria-current");
  });
  const bar = document.getElementById("quiz-bar");
  if (bar) bar.style.width = (step / 3 * 100) + "%";
  if (focus) {
    const activeStep = document.querySelector(".step.on");
    (activeStep.querySelector("input:checked") || activeStep.querySelector("select, input")).focus();
  }
}
function quizHint(text) {
  document.getElementById("quiz-hint").textContent = text || "";
}
function polar(index, value) {
  const angle = (-90 + index * 60) * Math.PI / 180;
  const radius = (value / 10) * 112;
  return { x: 180 + Math.cos(angle) * radius, y: 180 + Math.sin(angle) * radius };
}
function radarSvg(dims, interactive) {
  let rings = "";
  for (let i = 5; i >= 1; i -= 1) {
    const fill = i % 2 ? "rgba(245,241,235,0.08)" : "rgba(245,241,235,0.03)";
    const edge = i === 5 ? ' stroke="rgba(245,241,235,0.22)" stroke-dasharray="2 2"' : "";
    rings += '<circle cx="180" cy="180" r="' + (22.4 * i).toFixed(1) + '" fill="' + fill + '"' + edge + '></circle>';
  }
  let spokes = "";
  for (let i = 0; i < 6; i += 1) {
    const edge = polar(i, 10);
    spokes += '<line x1="180" y1="180" x2="' + edge.x.toFixed(2) + '" y2="' + edge.y.toFixed(2) + '" stroke="rgba(245,241,235,0.35)" stroke-dasharray="2 2"></line>';
  }
  let numbers = "";
  [0, 2, 4, 6, 8, 10].forEach((value) => {
    const y = 180 - (value / 10) * 112;
    numbers += '<text x="188" y="' + (y + 3).toFixed(1) + '" fill="#A9A29A" font-size="9">' + value + "</text>";
  });
  const names = ["Love", "Career", "Abundance", "2027 Rhythm", "Vitality", "Steadiness"].map((text, index) => {
    const angle = (-90 + index * 60) * Math.PI / 180;
    const x = 180 + Math.cos(angle) * 132;
    const y = 180 + Math.sin(angle) * 132;
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    const anchor = cos > 0.4 ? "start" : cos < -0.4 ? "end" : "middle";
    const dy = sin < -0.6 ? "-0.15em" : sin > 0.6 ? "0.85em" : "0.35em";
    return '<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" dy="' + dy + '" text-anchor="' + anchor + '" fill="#D5CFC7" font-size="10.5">' + esc(text) + "</text>";
  }).join("");
  const basePts = dims.map((_, index) => polar(index, BASELINE));
  const youPts = dims.map((dim, index) => polar(index, dim.score));
  const baseDots = basePts.map((point) => '<circle cx="' + point.x.toFixed(2) + '" cy="' + point.y.toFixed(2) + '" r="2.6" fill="#F5F1EB"></circle>').join("");
  const youMarks = youPts.map((point, index) => {
    const halo = dims[index].status === "FOCUS AREA"
      ? '<circle class="radar-halo" cx="' + point.x.toFixed(2) + '" cy="' + point.y.toFixed(2) + '" r="7" fill="none" stroke="#C8923E" stroke-width="1"></circle>'
      : "";
    return '<g class="radar-mark" style="--i:' + index + '">' + halo +
      '<circle class="radar-pip" cx="' + point.x.toFixed(2) + '" cy="' + point.y.toFixed(2) + '" r="3.2" fill="#C8923E"></circle></g>';
  }).join("");
  const vertices = interactive ? dims.map((dim, index) => {
    const point = youPts[index];
    return '<button class="radar-vertex" type="button" data-action="axis" data-axis="' + dim.id + '" aria-pressed="false" aria-controls="dim-' + dim.id + '" aria-label="' + esc(dim.label + " · " + dim.score.toFixed(1)) + '" style="left:' + (point.x / 3.6) + '%;top:' + (point.y / 3.6) + '%"></button>';
  }).join("") : "";
  const poly = (points) => points.map((point) => point.x.toFixed(2) + "," + point.y.toFixed(2)).join(" ");
  return '<div class="radar-plot"><svg class="radar-svg" viewBox="0 0 360 360" role="img" aria-label="Six-dimension balance radar">' +
    '<g class="radar-grid">' + rings + spokes + numbers + names + "</g>" +
    '<g class="radar-base"><polygon points="' + poly(basePts) + '" fill="none" stroke="#F5F1EB" stroke-width="1.25" stroke-opacity="0.72"></polygon>' + baseDots + "</g>" +
    '<g class="radar-you"><polygon points="' + poly(youPts) + '" fill="rgba(200,146,62,0.30)" stroke="#C8923E" stroke-width="1.8"></polygon></g>' +
    youMarks + "</svg>" + vertices + "</div>";
}
function radarFrame(dims, interactive) {
  const legend = '<div class="radar-legend"><span><i class="legend-dot" style="background:#C8923E"></i><i class="legend-line" style="background:#C8923E"></i> Your Balance</span><span><i class="legend-dot" style="background:#F5F1EB"></i><i class="legend-line" style="background:#F5F1EB"></i> Harmony Baseline (7.2)</span></div>';
  const buttons = interactive
    ? '<div class="axis-btns">' + dims.map((dim) => '<button type="button" data-action="axis" data-axis="' + dim.id + '" aria-pressed="false">' + esc(dim.label) + " · " + dim.score.toFixed(1) + "</button>").join("") + "</div>"
    : "";
  return '<div class="radar-frame' + (interactive ? " play" : "") + '"><div class="radar-head"><h3>Six-Dimension Balance Profile</h3><span class="axis-count">6 / 6 Axes</span></div>' + legend + radarSvg(dims, interactive) + buttons + "</div>";
}
function statusClass(status) {
  if (status === "FOCUS AREA") return "focus";
  if (status === "STRENGTH") return "strength";
  return "steady";
}
function offerLabel(total, card, companion) {
  if (!card && !companion) return "Add complete set ($68)";
  const extras = [card && "card", companion && "keepsake"].filter(Boolean).join(" + ");
  return "Add set + " + extras + " (" + money(total) + (total >= 75 ? " · Unlocks free pouch" : "") + ")";
}
function readQuiz() {
  const month = Number(document.getElementById("birth-month").value);
  const year = Number(document.getElementById("birth-year").value);
  const dayValue = document.getElementById("birth-day").value;
  const day = dayValue ? Number(dayValue) : 0;
  const focus = (document.querySelector('input[name="focus"]:checked') || {}).value;
  const style = (document.querySelector('input[name="style"]:checked') || {}).value;
  return { month, year, day, focus, style };
}
function toneLine(profile) {
  const lead = cap(profile.dominant);
  const first = cap(profile.nourishing[0]);
  const second = cap(profile.nourishing[1]);
  return lead + " leads this profile, and that " + ASSOC[profile.dominant] + " is already a strength. " + first + " and " + second + " sit beside it as a daily anchor when the pace needs a clearer outer rhythm.";
}
function renderResult(profile) {
  const report = buildReport(profile);
  const dims = computeSixDimensions(profile, profile.day || 0);
  profile.dims = dims;
  currentProfile = profile;
  const companionId = companionFor(profile);
  const companion = catalog[companionId];
  const pics = mediaFor(profile.bundle.id);
  const bars = CYCLE.map((key) => '<div class="bar-row"><span>' + cap(key) + '</span><div class="track" role="meter" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + profile.scores[key] + '" aria-label="' + cap(key) + '"><span style="width:' + profile.scores[key] + '%"></span></div><span>' + profile.scores[key] + "</span></div>").join("");
  const cards = dims.map((dim) => {
    const piece = catalog[dim.sku];
    const keepsake = catalog[dim.keepsakeSku];
    const copy = INSIGHT[dim.id];
    return '<article class="dim-card" data-axis="' + dim.id + '" id="dim-' + dim.id + '"><div class="dim-top"><div><h3 tabindex="-1">' + esc(dim.label) + '</h3><p class="dim-score">' + dim.score.toFixed(1) + " / 10 vs 7.2 Baseline</p></div><span class=\"status " + statusClass(dim.status) + '">' + esc(dim.status) + "</span></div><p>" + esc(copy[0]) + "</p><p>" + esc(copy[1]) + '</p><p class="solution">Ritual Solution: ' + esc(piece.name) + " · " + money(piece.price) + '</p><div class="dim-actions"><button class="btn line" type="button" data-action="open" data-id="' + esc(piece.id) + '">View Piece →</button><button class="btn primary" type="button" data-action="add" data-id="' + esc(piece.id) + '">Add</button></div><button class="text-btn keepsake-link" type="button" data-action="open" data-id="' + esc(keepsake.id) + '">Keepsake: ' + esc(keepsake.name) + " · " + money(keepsake.price) + '</button></article>';
  }).join("");
  const topFocus = dims.filter((dim) => dim.status === "FOCUS AREA").sort((a, b) => a.score - b.score || a.id.localeCompare(b.id))[0];
  const matchPiece = topFocus ? catalog[topFocus.sku] : null;
  const matchSrc = matchPiece ? mediaFor(matchPiece.id)[0] : "";
  const matchReason = topFocus?.id === "steadiness"
    ? (matchPiece.id === "grove" ? "Green aventurine" : "Tiger's eye") + " is a tangible reminder to choose one steady next step."
    : INSIGHT[topFocus?.id]?.[1];
  const matchCaption = ["quiet-desk", "warm-ground"].includes(matchPiece?.id) ? '<figcaption>Illustrative photo</figcaption>' : "";
  const matchCard = matchPiece
    ? '<aside class="quick-match-card"><figure><img src="' + matchSrc + '" alt="' + esc(imageDescription(matchSrc) || matchPiece.name) + '" width="88" height="110">' + matchCaption + '</figure><div><p class="eyebrow">Instant Crystal Match · Addresses ' + esc(topFocus.label) + '</p><h3>' + esc(matchPiece.name) + '</h3><p class="price">' + money(matchPiece.price) + '</p><p>' + esc(matchReason) + '</p><div class="quick-actions"><button class="btn primary" type="button" data-action="add" data-id="' + esc(matchPiece.id) + '">Add to bag (' + money(matchPiece.price) + ')</button><button class="btn line" type="button" data-action="open" data-id="' + esc(matchPiece.id) + '">View Piece →</button></div><button class="pair-jump" type="button" data-action="scroll-pair">Or explore the $68 Nourishing Pair below ↓</button></div></aside>'
    : "";
  const result = document.getElementById("quiz-result");
  result.hidden = false;
  result.innerHTML = '<div class="report-top">' + radarFrame(dims, true) + '<div class="report"><p class="eyebrow">Five Elements Balance Profile</p><h2 tabindex="-1">' + esc(profile.zodiac) + " Profile · Dominant: " + esc(cap(profile.dominant)) + " · Nourishing Pair Needed: " + esc(cap(profile.nourishing[0])) + " &amp; " + esc(cap(profile.nourishing[1])) + "</h2><div class=\"bars\">" + bars + "</div><p>" + esc(toneLine(profile)) + "</p>" + matchCard + "</div></div>" +
    '<p class="eyebrow" style="margin-top:28px">Six-Dimension Insights &amp; Curated Ritual Solutions</p><div class="dim-grid">' + cards + "</div>" +
    '<div class="report-bottom" id="report-bottom"><div><h3 class="serif" style="font-size:28px;font-weight:400">2027 Fire Goat Seasonal Rhythm &amp; Daily Anchor</h3>' +
    '<div class="report-copy">' + report.paragraphs.map((paragraph) => "<p>" + esc(paragraph) + "</p>").join("") + "</div>" +
    "<p>For the 2027 Fire Goat year, let a warmer daily pace be a cultural note you choose, not a verdict.</p><p>Explore all pieces matched to your Five Elements balance below.</p>" +
    '<div class="save-row"><button class="btn line" type="button" data-action="explore-match">Explore Matched Pieces ↓</button><button class="text-btn" type="button" data-action="save-local">Save profile on this device</button><button class="text-btn" type="button" data-action="retake">Retake</button></div><p class="hint" id="save-hint" role="status"></p></div>' +
    '<aside class="offer"><img src="' + pics[0] + '" alt="' + esc(imageDescription(pics[0])) + '"><h3 tabindex="-1">' + esc(profile.bundle.name) + '</h3><p class="price">' + priceLine(profile.bundle) + '</p><p class="fine">Compared with the $80 set price. Illustrative photography.</p>' +
    '<div class="checks"><label class="check" for="card-check"><input id="card-check" type="checkbox" data-action="offer-sync"> ' + esc(catalog["intention-card"].name) + " · $4.99</label>" +
    '<label class="check" for="companion-check"><input id="companion-check" type="checkbox" data-sku="' + esc(companion.id) + '" data-action="offer-sync"> ' + esc(companion.name) + " · " + money(companion.price) + "</label></div>" +
    '<button class="btn primary wide" id="offer-add" type="button" data-action="add-set" data-id="' + esc(profile.bundle.id) + '">Add complete set ($68)</button></aside></div>' +
    '<p class="legal">' + esc(AGE_NOTICE) + "</p>" +
    '<p class="legal">' + esc(DISCLAIMER) + "</p>";
  result.dataset.words = String(report.words);
  document.getElementById("quiz-form").hidden = true;
  document.querySelector(".quiz-card").classList.add("done");
  renderShop(activeFilter);
  result.querySelector("h2").focus({ preventScroll: true });
  result.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
}
function fillYears() {
  const select = document.getElementById("birth-year");
  let html = '<option value="">Year</option>';
  for (let year = 2012; year >= 1940; year -= 1) html += '<option value="' + year + '">' + year + "</option>";
  select.innerHTML = html;
  const day = document.getElementById("birth-day");
  if (!day) return;
  let days = '<option value="">Day (optional)</option>';
  for (let n = 1; n <= 31; n += 1) days += '<option value="' + n + '">' + n + "</option>";
  day.innerHTML = days;
}
function paintSampleRadar() {
  const host = document.getElementById("sample-radar");
  if (!host) return;
  const sample = computeProfile({ year: 1994, month: 11, focus: "abundance", style: "crystal" });
  host.innerHTML = radarFrame(computeSixDimensions(sample, 0), false);
}
function syncOffer() {
  const button = document.getElementById("offer-add");
  if (!button) return;
  let total = 68;
  const card = document.getElementById("card-check");
  const companion = document.getElementById("companion-check");
  if (card && card.checked) total += catalog["intention-card"].price;
  if (companion && companion.checked) total += catalog[companion.dataset.sku].price;
  button.textContent = offerLabel(Math.round(total * 100) / 100, card.checked, companion.checked);
}
function focusAxis(axisId) {
  document.querySelectorAll(".dim-card").forEach((card) => card.classList.toggle("hot", card.dataset.axis === axisId));
  document.querySelectorAll('[data-action="axis"]').forEach((btn) => btn.setAttribute("aria-pressed", String(btn.dataset.axis === axisId)));
  const card = document.getElementById("dim-" + axisId);
  card.querySelector("h3").focus({ preventScroll: true });
  card.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
}
function toggleWish(id) {
  if (wishes.has(id)) wishes.delete(id);
  else wishes.add(id);
  try { localStorage.setItem(STORE.wishes, JSON.stringify([...wishes])); } catch (err) { /* private mode */ }
  document.querySelectorAll('[data-action="wish"][data-id="' + id + '"]').forEach((btn) => {
    btn.setAttribute("aria-pressed", wishes.has(id) ? "true" : "false");
  });
}
function setBandFace(stage, face) {
  stage.dataset.face = face;
  stage.querySelector(".band-hit").setAttribute("aria-label", face === "back" ? stage.dataset.backLabel : stage.dataset.frontLabel);
}
function stopBandFlip(stage) {
  stage.getAnimations({ subtree: true }).forEach((animation) => animation.cancel());
}
async function flipStage(stage) {
  if (stage.dataset.hovered === "true" || stage.matches(":focus-within") || !stage.getClientRects().length) return;
  const toBack = stage.dataset.face !== "back";
  const outFace = stage.querySelector(toBack ? ".flip-front" : ".flip-back");
  const inFace = stage.querySelector(toBack ? ".flip-back" : ".flip-front");
  const upright = { transform: "perspective(900px) rotateX(0deg)" };
  // Keep an opaque slice visible at the handoff, even in software rendering.
  const outgoing = outFace.animate([upright, { transform: "perspective(900px) rotateX(68deg)" }], {
    duration: 230, easing: "ease-in", fill: "forwards"
  });
  try {
    await outgoing.finished;
  } catch {
    return; // Pointer, focus, or reduced motion interrupted the fold.
  }
  setBandFace(stage, toBack ? "back" : "front");
  outgoing.cancel();
  inFace.animate([{ transform: "perspective(900px) rotateX(-68deg)" }, upright], {
    duration: 340, easing: "cubic-bezier(0.22, 1, 0.36, 1)"
  });
}
function startBand() {
  const stages = [...document.querySelectorAll(".flip-stage")];
  stages.forEach((stage) => {
    stage.addEventListener("pointerenter", (event) => {
      if (event.pointerType === "mouse" || event.pointerType === "pen") {
        stage.dataset.hovered = "true";
        stopBandFlip(stage);
      }
    });
    stage.addEventListener("pointerleave", () => { stage.dataset.hovered = "false"; });
    stage.addEventListener("focusin", () => stopBandFlip(stage));
  });
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let timer;
  let staggered = [];
  const arm = () => {
    window.clearInterval(timer);
    staggered.forEach((id) => window.clearTimeout(id));
    staggered = [];
    if (motion.matches) {
      stages.forEach((stage) => {
        stopBandFlip(stage);
        setBandFace(stage, "front");
      });
      return;
    }
    timer = window.setInterval(() => {
      staggered = stages.map((stage, index) => window.setTimeout(() => flipStage(stage), index * 180));
    }, 2800);
  };
  if (motion.addEventListener) motion.addEventListener("change", arm);
  arm();
}
function bind() {
  document.addEventListener("click", (event) => {
    const el = event.target.closest("[data-action]");
    if (event.target.matches("dialog[open]")) {
      const box = event.target.getBoundingClientRect();
      if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) closeOverlays();
    }
    if (!el) return;
    const action = el.dataset.action;
    if (action === "nav") {
      event.preventDefault();
      closeOverlays();
      if (el.dataset.filter) applyFilter(el.dataset.filter);
      showView(el.dataset.view || "home", el.dataset.scroll || null, (el.hash || "#home").slice(1), true);
      if (el.dataset.focus) {
        const node = document.getElementById(el.dataset.focus);
        if (node) node.focus({ preventScroll: true });
      }
    } else if (action === "menu") {
      const panel = document.getElementById("nav-panel");
      const open = !panel.classList.contains("open");
      panel.classList.toggle("open", open);
      el.setAttribute("aria-expanded", open ? "true" : "false");
    } else if (action === "open-cart") {
      renderCart();
      openOverlay("cart");
    } else if (action === "close-overlays") {
      closeOverlays();
    } else if (action === "add") {
      addToCart(el.dataset.id);
    } else if (action === "add-quiet") {
      addToCart(el.dataset.id, true);
      document.getElementById("pdp-add-status").textContent = catalog[el.dataset.id].name + " added to your bag.";
    } else if (action === "add-set") {
      addToCart(el.dataset.id, true);
      const box = document.getElementById("card-check");
      const companion = document.getElementById("companion-check");
      if (box && box.checked) addToCart("intention-card", true);
      if (companion && companion.checked) addToCart(companion.dataset.sku, true);
      openOverlay("cart");
    } else if (action === "axis") {
      focusAxis(el.dataset.axis);
    } else if (action === "scroll-pair") {
      const offer = document.querySelector("#report-bottom .offer");
      offer.querySelector("h3").focus({ preventScroll: true });
      offer.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
    } else if (action === "explore-match") {
      applyFilter("match");
      showView("home", "shop", "shop", true);
    } else if (action === "element-filter") {
      applyFilter("el-" + el.dataset.el);
      showView("home", "shop");
    } else if (action === "open") {
      openPdp(el.dataset.id);
    } else if (action === "wish") {
      event.preventDefault();
      event.stopPropagation();
      toggleWish(el.dataset.id);
    } else if (action === "qty") {
      setQty(el.dataset.id, Number(el.dataset.dir));
    } else if (action === "filter") {
      applyFilter(el.dataset.filter);
    } else if (action === "band") {
      const stage = el.closest(".flip-stage");
      if (stage && stage.dataset.face === "back") openPdp(el.dataset.sku);
      else {
        applyFilter(el.dataset.filter);
        showView("home", "shop", "shop", true);
      }
    } else if (action === "acc") {
      const panel = el.nextElementSibling;
      const open = !panel.classList.contains("open");
      panel.classList.toggle("open", open);
      el.setAttribute("aria-expanded", open ? "true" : "false");
      el.lastElementChild.textContent = open ? "–" : "+";
    } else if (action === "photo") {
      const hero = document.getElementById("pdp-hero");
      hero.src = el.dataset.src;
      hero.alt = imageDescription(el.dataset.src);
      document.querySelectorAll("[data-action='photo']").forEach((btn) => btn.setAttribute("aria-pressed", btn === el ? "true" : "false"));
    } else if (action === "pick") {
      if (el.getAttribute("aria-pressed") === "true") return;
      const options = Array.from(document.querySelectorAll("#pdp [data-action='pick']"), (btn) => catalog[btn.dataset.id]);
      openPdp(el.dataset.id, options, true);
    } else if (action === "checkout") {
      const sum = subtotal();
      const shipping = sum === 0 ? 0 : (sum >= 50 ? 0 : 5.95);
      document.getElementById("check-copy").textContent = sum === 0
        ? "Your bag is empty, so there is nothing to preview."
        : "Bag total " + moneyExact(sum + shipping) + " before any live-store tax. " + (sum >= 75 ? "The white crystal chip pouch is included." : "") + " No card is charged. Shopify checkout is not connected.";
      openOverlay("checkout");
    } else if (action === "back-bag") {
      openOverlay("cart");
      document.querySelector("[data-action='checkout']").focus();
    } else if (action === "quiz-next") {
      const data = readQuiz();
      if (quizStep === 1 && (!data.month || !data.year)) quizHint("Choose a birth month and a birth year.");
      else if (quizStep === 1 && (data.year > 2012 || data.year < 1940)) quizHint("Our jewelry is sold as Adult Jewelry (Ages 14+). Choose 2012 or earlier.");
      else if (quizStep === 2 && !data.focus) quizHint("Choose one focus.");
      else { quizHint(""); setQuizStep(quizStep + 1, true); }
    } else if (action === "quiz-back") {
      quizHint("");
      setQuizStep(Math.max(1, quizStep - 1), true);
    } else if (action === "save-local") {
      const payload = { report: document.querySelector("#quiz-result .report-copy").innerText, savedAt: new Date().toISOString() };
      try {
        localStorage.setItem(STORE.profile, JSON.stringify(payload));
        renderSavedProfile();
        document.getElementById("save-hint").textContent = "Saved on this device. Read it under Privacy.";
      } catch (err) {
        document.getElementById("save-hint").textContent = "This browser did not store the note.";
      }
    } else if (action === "retake") {
      currentProfile = null;
      const result = document.getElementById("quiz-result");
      result.hidden = true;
      result.innerHTML = "";
      document.getElementById("quiz-form").hidden = false;
      document.querySelector(".quiz-card").classList.remove("done");
      renderShop("all");
      setQuizStep(1, true);
      document.getElementById("quiz").scrollIntoView({ behavior: scrollBehavior() });
    } else if (action === "element") {
      activeElement = el.dataset.el;
      drawCycle(activeElement);
    } else if (action === "soon") {
      const note = document.getElementById("soon-note");
      note.textContent = "Search and accounts arrive with the live store. This preview only walks the bag and the profile.";
    }
  });
  document.querySelectorAll("dialog").forEach((dialog) => {
    dialog.addEventListener("cancel", (event) => {
      event.preventDefault();
      closeOverlays();
    });
    dialog.addEventListener("keydown", (event) => {
      if (event.key !== "Tab") return;
      const controls = Array.from(dialog.querySelectorAll("button:not([disabled])")).filter((el) => el.getClientRects().length);
      const edge = event.shiftKey ? controls[0] : controls.at(-1);
      if (document.activeElement !== edge) return;
      event.preventDefault();
      (event.shiftKey ? controls.at(-1) : controls[0]).focus();
    });
  });
  document.addEventListener("change", (event) => {
    if (event.target && event.target.dataset && event.target.dataset.action === "offer-sync") syncOffer();
  });
  document.addEventListener("keydown", (event) => {
    const axis = event.target.closest('[data-action="axis"]');
    const offset = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    if (axis && offset) {
      event.preventDefault();
      const controls = [...axis.parentElement.querySelectorAll('[data-action="axis"]')];
      controls[mod(controls.indexOf(axis) + offset, controls.length)].focus();
    }
    const menu = document.getElementById("nav-panel");
    if (event.key === "Escape" && !document.querySelector("dialog[open]") && menu.classList.contains("open")) {
      menu.classList.remove("open");
      const button = document.querySelector("[data-action='menu']");
      button.setAttribute("aria-expanded", "false");
      button.focus();
    }
  });
  document.getElementById("quiz-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const data = readQuiz();
    if (quizStep !== 3 || !data.month || !data.year || !data.focus) return;
    if (!data.style) { quizHint("Choose a finish."); return; }
    quizHint("");
    const profile = computeProfile(data);
    profile.day = data.day || 0;
    renderResult(profile);
  });
  document.getElementById("to-top").addEventListener("click", () => {
    document.querySelector("[data-view-panel].on h1").focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: scrollBehavior() });
  });
  window.addEventListener("scroll", () => {
    document.getElementById("to-top").hidden = window.scrollY < 600;
  }, { passive: true });
  window.addEventListener("resize", () => drawCycle(activeElement));
  window.addEventListener("hashchange", routeHash);
}
function routeHash() {
  const id = (location.hash || "#home").replace("#", "");
  if (["heritage", "care", "privacy"].includes(id)) showView(id);
  else if (id === "gifts" || id === "keepsakes") { showView("home", "keepsakes", id); }
  else if (id === "bestsellers") { applyFilter("all"); showView("home", "shop", id); }
  else showView("home", ["quiz", "shop", "elements", "keepsakes"].includes(id) ? id : null);
}
function renderSavedProfile() {
  let note;
  try { note = JSON.parse(localStorage.getItem(STORE.profile) || "null"); } catch (err) { return; }
  if (!note || typeof note.report !== "string" || !note.report.trim()) return;
  document.getElementById("saved-profile-copy").textContent = note.report;
  document.getElementById("saved-profile").hidden = false;
}
function init() {
  fillYears();
  paintSampleRadar();
  drawCycle(activeElement);
  try {
    const saved = JSON.parse(localStorage.getItem(STORE.cart) || "[]");
    if (Array.isArray(saved)) {
      cart = saved.filter((line) => {
        if (!line || typeof line.id !== "string" || !Number.isSafeInteger(line.qty) || line.qty <= 0) return false;
        if (Object.hasOwn(catalog, line.id)) return true;
        const [, first, second] = /^stack-(wood|fire|earth|metal|water)-(wood|fire|earth|metal|water)$/.exec(line.id) || [];
        if (!first || first === second || stackId(first, second) !== line.id) return false;
        ensureStack(first, second);
        return true;
      });
    }
  } catch (err) { cart = []; }
  try {
    const kept = JSON.parse(localStorage.getItem(STORE.wishes) || "[]");
    if (Array.isArray(kept)) wishes = new Set(kept.filter((id) => typeof id === "string" && Object.hasOwn(catalog, id)));
  } catch (err) { wishes = new Set(); }
  renderShop("all");
  renderSavedProfile();
  renderCart();
  bind();
  startBand();
  if (location.hash) routeHash();
}

if (typeof document === "undefined") {
  const sample = computeProfile({ year: 1994, month: 11, focus: "abundance", style: "crystal" });
  const report = buildReport(sample);
  const fails = [];
  if (sample.zodiac !== "Wood Dog") fails.push("zodiac " + sample.zodiac);
  if (sample.dominant !== "water" || sample.scores.water !== 33) fails.push("dominant " + sample.dominant);
  if (sample.nourishing.join("/") !== "wood/fire") fails.push("pair " + sample.nourishing.join("/"));
  const sum = CYCLE.reduce((total, key) => total + sample.scores[key], 0);
  if (sum !== 100) fails.push("sum " + sum);
  if (sample.bundle.name !== "The Grove & Ember Nourishing Stack" || sample.bundle.price !== 68 || sample.bundle.save !== 12) fails.push("bundle");
  if (report.words < 110 || report.words > 155) fails.push("words " + report.words);
  const dims = computeSixDimensions(sample);
  const jewelryN = CORE_IDS.filter((id) => catalog[id].kind === "jewelry").length;
  const coreStacks = CORE_IDS.filter((id) => catalog[id].kind === "stack").length;
  const keepsakeN = CORE_IDS.filter((id) => catalog[id].kind === "keepsake").length;
  if (jewelryN !== 8 || coreStacks !== 5 || keepsakeN !== 4) fails.push("catalog " + jewelryN + "/" + coreStacks + "/" + keepsakeN);
  const days = Array.from({ length: 32 }, (_, day) => day);
  const companions = new Set();
  let radarCases = 0;
  for (const year of [1940, 1950, 1988, 2001, 2012]) {
    for (const month of [1, 6, 11]) {
      for (const focus of Object.keys(FOCUS_LABEL)) {
        for (const style of ["crystal", "metal", "jade", "earth"]) {
          const profile = computeProfile({ year, month, focus, style });
          const caseId = [year, month, focus, style].join("/");
          const total = CYCLE.reduce((count, key) => count + profile.scores[key], 0);
          if (total !== 100 || profile.nourishing[0] === profile.nourishing[1]) fails.push("case " + caseId);
          companions.add(companionFor(profile));
          for (const day of days) {
            const six = computeSixDimensions(profile, day || undefined);
            const low = six.filter((dim) => dim.status === "FOCUS AREA" && dim.score < 7.2).length;
            const mid = six.filter((dim) => dim.status === "STEADY").length;
            const high = six.filter((dim) => dim.status === "STRENGTH" && dim.score > 7.2).length;
            const axesMatch = six.length === AXES.length && six.every((dim, index) => dim.id === AXES[index].id);
            const scoresMatch = six.every((dim) =>
              dim.score >= 4.2 && dim.score <= 9.2 && Number(dim.score.toFixed(1)) === dim.score &&
              dim.baseline === 7.2 && catalog[dim.sku]?.kind === "jewelry" && catalog[dim.keepsakeSku]?.kind === "keepsake"
            );
            if (!axesMatch || !scoresMatch || low !== 2 || mid !== 2 || high !== 2) fails.push("radar " + caseId + "/" + day);
            radarCases += 1;
          }
        }
      }
    }
  }
  if (companions.size !== 3) fails.push("companion coverage " + [...companions].join("/"));
  const sampleDims = dims.map((dim) => dim.id + ":" + dim.score + ":" + dim.status).join(", ");
  console.log(fails.length ? "FAIL " + fails.join("; ") : "PASS");
  console.log(JSON.stringify({
    scores: sample.scores,
    dominant: sample.dominant,
    nourishing: sample.nourishing,
    zodiac: sample.zodiac,
    bundle: sample.bundle.name,
    words: report.words,
    radarCases,
    radar: sampleDims
  }, null, 2));
  console.log(report.text);
  process.exit(fails.length ? 1 : 0);
} else {
  document.addEventListener("DOMContentLoaded", init);
}
