export const PRODUCTS = [
  {
    slug: "invisible-grill",
    name: "Invisible Grill",
    category: "safety",
    shortDesc: "High-tensile stainless steel cables for unobstructed views with maximum safety.",
  },
  {
    slug: "pleated-mosquito-mesh",
    name: "Pleated Mosquito Mesh",
    category: "insect-protection",
    shortDesc: "Retractable pleated mesh for doors and windows — insect-free ventilation.",
  },
  {
    slug: "crystal-folding-door",
    name: "Crystal Folding Door",
    category: "doors-partitions",
    shortDesc: "Transparent folding partitions for balconies and open spaces.",
  },
  {
    slug: "honeycomb-blinds",
    name: "Honeycomb Blinds",
    category: "blinds",
    shortDesc: "Cellular honeycomb structure for superior insulation and light control.",
  },
  {
    slug: "motorized-screen",
    name: "Motorized Screen",
    category: "blinds",
    shortDesc: "Remote-controlled motorized screens for windows and large openings.",
  },
  {
    slug: "cloth-drying-system-manual",
    name: "Cloth Drying System – Manual",
    category: "drying-systems",
    shortDesc: "Space-saving ceiling-mounted manual cloth drying system.",
  },
  {
    slug: "cloth-drying-system-remote",
    name: "Cloth Drying System – Remote Controlled",
    category: "drying-systems",
    shortDesc: "Motorized remote-controlled ceiling cloth drying system.",
  },
  {
    slug: "pigeon-net",
    name: "Pigeon Net",
    category: "protection-nets",
    shortDesc: "Durable netting to protect balconies and terraces from pigeons.",
  },
  {
    slug: "safety-net",
    name: "Safety Net",
    category: "protection-nets",
    shortDesc: "High-strength safety nets for child safety and fall protection.",
  },
  {
    slug: "sports-net",
    name: "Sports Net",
    category: "sports-nets",
    shortDesc: "Custom sports nets for cricket, football, badminton and more.",
  },
  {
    slug: "turf-net",
    name: "Turf Net",
    category: "sports-nets",
    shortDesc: "Protective netting for turf and landscaped areas.",
  },
  {
    slug: "building-green-safety-net",
    name: "Building Green Safety Net",
    category: "construction-nets",
    shortDesc: "Construction-grade green safety nets for building sites.",
  },
] as const;

export const PRODUCT_CATEGORIES = [
  { slug: "safety", label: "Safety & Security" },
  { slug: "insect-protection", label: "Insect Protection" },
  { slug: "doors-partitions", label: "Doors & Partitions" },
  { slug: "blinds", label: "Blinds & Screens" },
  { slug: "drying-systems", label: "Cloth Drying Systems" },
  { slug: "protection-nets", label: "Protection Nets" },
  { slug: "sports-nets", label: "Sports Nets" },
  { slug: "construction-nets", label: "Construction Nets" },
] as const;

export const BOOKING_PRODUCTS = [
  "Invisible Grill",
  "Pleated Mosquito Mesh",
  "Crystal Folding Door",
  "Motorized Screen",
  "Honeycomb Blinds",
  "Cloth Drying System – Manual/Remote",
  "Pigeon Net",
  "Building Green Net",
  "Turf Net",
  "Safety Net",
  "Sports Net",
  "Other",
] as const;

export const INSTALLATION_TIMELINES = [
  { value: "immediately", label: "Immediately" },
  { value: "7_days", label: "Within 7 days" },
  { value: "15_days", label: "Within 15 days" },
  { value: "30_days", label: "Within 30 days" },
  { value: "1_3_months", label: "Within 1–3 months" },
  { value: "exploring", label: "Just exploring" },
] as const;

export const CUSTOMER_TYPES = [
  { value: "direct", label: "Direct Customer" },
  { value: "dealer", label: "Dealer" },
  { value: "builder", label: "Builder" },
  { value: "architect", label: "Architect" },
  { value: "other", label: "Other" },
] as const;
