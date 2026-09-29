import productsData from "../../Data/Products/products";
import { brandNames } from "../../Data/Products/brands";
import { specsFor } from "../../Data/Products/specs";

export const PAGE_SIZE = 12;

export const PRICE_RANGES = [
  { id: "0-30000", label: "Under ₹30,000", min: 0, max: 30000 },
  { id: "30000-50000", label: "₹30,000 – ₹50,000", min: 30000, max: 50000 },
  { id: "50000-80000", label: "₹50,000 – ₹80,000", min: 50000, max: 80000 },
  { id: "80000-120000", label: "₹80,000 – ₹1,20,000", min: 80000, max: 120000 },
  { id: "120000-", label: "Above ₹1,20,000", min: 120000, max: null },
];

export const SORTS = [
  { id: "featured", label: "Featured" },
  { id: "newest", label: "Newest first" },
  { id: "price-asc", label: "Price: low to high" },
  { id: "price-desc", label: "Price: high to low" },
];

export const BRANDS = Object.keys(brandNames).filter((b) => productsData.some((p) => p.brand === b));
export const YEARS = [...new Set(productsData.map((p) => p.releasedYear))].sort((a, b) => b - a).map(String);

// ---------- RAM & storage, read from the specs ----------

const STORAGE_STEPS = [128, 256, 512, 1024, 2048];
const toGB = (text) => {
  const [, n, unit] = text.match(/(\d+)\s*(GB|TB)?/) || [];
  return unit === "TB" ? Number(n) * 1024 : Number(n);
};

// "128 / 256 / 512 GB" → [128, 256, 512];  "128 GB – 1 TB" → [128, 256, 512, 1024]
const storageSizes = (text) => {
  if (text.includes("–")) {
    const [min, max] = text.split("–").map(toGB);
    return STORAGE_STEPS.filter((gb) => gb >= min && gb <= max);
  }
  const multiplier = /TB\s*$/.test(text) ? 1024 : 1;
  return (text.match(/\d+/g) || []).map((n) => Number(n) * multiplier);
};

// per phone: base RAM and the storage sizes it comes in, as strings of GB ("8", ["128", "256"])
const memory = Object.fromEntries(
  productsData.map((p) => {
    const s = specsFor(p.id);
    return [p.id, s ? { ram: String(toGB(s.ram)), storage: storageSizes(s.storage).map(String) } : { ram: null, storage: [] }];
  })
);
export const memoryOf = (product) => memory[product.id];

const byNumber = (a, b) => Number(a) - Number(b);
export const RAM_OPTIONS = [...new Set(Object.values(memory).map((m) => m.ram).filter(Boolean))].sort(byNumber);
export const STORAGE_OPTIONS = [...new Set(Object.values(memory).flatMap((m) => m.storage))].sort(byNumber);
export const gbLabel = (gb) => (Number(gb) >= 1024 ? `${Number(gb) / 1024} TB` : `${gb} GB`);

// ---------- features, read from the specs ----------

const num = (text, pattern) => Number((text.match(pattern) || [])[1]) || 0;

export const FEATURES = [
  {
    id: "foldable",
    label: "Foldables",
    description: "Phones that open into a small tablet",
    test: (s) => /foldable/i.test(s.display),
  },
  {
    id: "gaming",
    label: "Gaming phones",
    description: "144Hz or faster screens for smooth play",
    test: (s) => num(s.display, /(\d+)Hz/) >= 144,
  },
  {
    id: "zoom",
    label: "Zoom cameras",
    description: "Periscope or 4× and longer telephoto lenses",
    test: (s) => /periscope/i.test(s.rearCamera) || num(s.rearCamera, /(\d+(?:\.\d+)?)× telephoto/) >= 4,
  },
  {
    id: "battery",
    label: "Big battery",
    description: "6000 mAh or more for all-day use",
    test: (s) => num(s.battery, /(\d+) mAh/) >= 6000,
  },
  {
    id: "compact",
    label: "Compact phones",
    description: "6.3-inch screens or smaller, easy one-handed use",
    test: (s) => !/foldable/i.test(s.display) && num(s.display, /^([\d.]+)″/) <= 6.3,
  },
  {
    id: "fastcharge",
    label: "Super-fast charging",
    description: "100W or faster wired charging",
    test: (s) => num(s.battery, /(\d+)W/) >= 100,
  },
];

// which feature ids each phone has
const featureIds = Object.fromEntries(
  productsData.map((p) => {
    const s = specsFor(p.id);
    return [p.id, s ? FEATURES.filter((f) => f.test(s)).map((f) => f.id) : []];
  })
);
export const hasFeature = (product, id) => featureIds[product.id].includes(id);

export const inPriceRange = (price, rangeIds) =>
  rangeIds.length === 0 ||
  rangeIds.some((id) => {
    const range = PRICE_RANGES.find((r) => r.id === id);
    return range && price >= range.min && (range.max === null || price < range.max);
  });

// `skip` leaves one filter group out — used to count the options inside that group
export const applyFilters = (filters, skip) =>
  productsData.filter(
    (p) =>
      (skip === "brand" || filters.brand.length === 0 || filters.brand.includes(p.brand)) &&
      (skip === "price" || inPriceRange(p.price, filters.price)) &&
      (skip === "year" || filters.year.length === 0 || filters.year.includes(String(p.releasedYear))) &&
      (skip === "ram" || !filters.ram?.length || filters.ram.includes(memory[p.id].ram)) &&
      (skip === "storage" || !filters.storage?.length || memory[p.id].storage.some((gb) => filters.storage.includes(gb))) &&
      // features combine with AND: "compact" + "big battery" means both
      (skip === "feature" || !filters.feature?.length || filters.feature.every((id) => featureIds[p.id].includes(id)))
  );

export const sorters = {
  newest: (a, b) => b.releasedYear - a.releasedYear || b.price - a.price,
  "price-asc": (a, b) => a.price - b.price,
  "price-desc": (a, b) => b.price - a.price,
};
