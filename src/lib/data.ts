export type PackageTier = {
  id: string;
  name: string;
  priceCents: number;
  summary: string;
  features: string[];
};

export type Template = {
  slug: string;
  name: string;
  category: string;
  style: string;
  colorTags: string[];
  description: string;
  palette: string;
  accent: string;
  motif: "minimal" | "frame" | "editorial" | "heritage" | "monogram" | "botanical" | "celestial" | "coastal" | "ornate";
};

export type InvitationData = {
  id: string;
  slug: string;
  templateSlug: string;
  packageName: string;
  couple: {
    bride: string;
    groom: string;
  };
  event: {
    date: string;
    startTime: string;
    endTime: string;
    venue: string;
    address: string;
    hijriDate?: string;
  };
  parents?: {
    brideSide: string;
    groomSide: string;
  };
  programme?: Array<{
    label: string;
    time: string;
  }>;
  contacts: Array<{
    name: string;
    role: string;
    phone: string;
  }>;
  gift: {
    bank: string;
    accountName: string;
    accountNumber: string;
  };
  bankAccounts?: Array<{
    bank: string;
    accountName: string;
    accountNumber: string;
  }>;
  wishlist?: Array<{
    name: string;
    status: "available" | "reserved";
    actionLabel?: string;
  }>;
  attendance?: {
    attending: number;
    notAttending: number;
  };
  settings: {
    rsvp: boolean;
    wishes: boolean;
    moneyGift: boolean;
    gallery: boolean;
    music: boolean;
  };
  musicUrl: string;
  gallery: string[];
  wishes: Array<{
    guestName: string;
    message: string;
  }>;
  // --- jemputan.me extended fields ---
  eventType?: string;
  language?: "bm" | "en";
  openingStyle?: number;
  effectType?: number;
  greetPhrase?: string;
  invitePhrase?: string;
  dressCode?: string;
  hashtag?: string;
  mapLinks?: {
    googleMaps: string;
    waze: string;
  };
  coordinates?: string;
  coverSettings?: {
    nicksFontSize: number;
    dateFontSize: number;
    eventFontSize: number;
    venueFontSize: number;
    dateText: string;
    venueText: string;
    showText: boolean;
  };
  bodySettings?: {
    namesFontSize: number;
    parentsFontSize: number;
    textFontSize: number;
    titleFontSize: number;
  };
  customColors?: string[];
  fontTypes?: string[];
  gallerySettings?: {
    margin: number;
    effect: string;
    borderRadius: number;
  };
  rsvpConfig?: {
    fields: string[];
    slots: Array<{
      name: string;
      capacity: number;
      paxLimit: number;
    }>;
    type: string;
    guestLimit: number;
    timeLimit: string | null;
    kidAge: number;
    note: string;
  };
  sectionVisibility?: boolean[];
  shareText?: string;
  giftNote?: string;
  giftText?: string;
  externalForm?: string;
  autoscroll?: {
    speed: number;
    delay: number;
  };
  customAssets?: {
    cover: string;
    body: string;
    bg: string;
    footer: string;
    door1: string;
    door2: string;
    seal: string;
    meta: string;
    misc: string;
  };
};

export const packages: PackageTier[] = [
  {
    id: "essential",
    name: "Essential",
    priceCents: 2900,
    summary: "A polished invitation link for the core wedding details.",
    features: ["Opening cover", "Calendar download", "Google Maps and Waze", "Phone and WhatsApp", "Countdown"],
  },
  {
    id: "classic",
    name: "Classic",
    priceCents: 4900,
    summary: "Best for couples who want guest replies and wishes.",
    features: ["Everything in Essential", "RSVP attendance and pax", "Guest wishes", "Programme timeline", "Song link"],
  },
  {
    id: "signature",
    name: "Signature",
    priceCents: 6900,
    summary: "A complete premium invitation with gift and gallery sections.",
    features: ["Everything in Classic", "Photo gallery", "Money gift accounts", "Wishlist reserve buttons", "Custom link"],
  },
];

export const templates: Template[] = [
  {
    slug: "minimal-ivory",
    name: "Minimal Ivory",
    category: "Wedding",
    style: "Minimalist",
    colorTags: ["ivory", "gold", "white"],
    description: "Warm ivory, quiet gold lines, and refined serif typography.",
    palette: "from-stone-50 via-white to-amber-50",
    accent: "text-amber-700",
    motif: "minimal",
  },
  {
    slug: "elegant-jemputan-gold",
    name: "Elegant Jemputan Gold",
    category: "Wedding",
    style: "Ornate",
    colorTags: ["champagne", "gold", "stone"],
    description: "A mobile-first gold invitation inspired by the standalone Jemputan template, with framed borders and soft ceremonial texture.",
    palette: "from-[#f7f6f3] via-[#eee8dc] to-[#d9c8aa]",
    accent: "text-[#9b7a32]",
    motif: "ornate",
  },
  {
    slug: "modern-nikah",
    name: "Modern Nikah",
    category: "Wedding",
    style: "Modern",
    colorTags: ["sage", "cream", "charcoal"],
    description: "Calm sage accents with a contemporary akad nikah structure.",
    palette: "from-emerald-50 via-stone-50 to-white",
    accent: "text-emerald-800",
    motif: "frame",
  },
  {
    slug: "garden-floral",
    name: "Garden Floral",
    category: "Wedding",
    style: "Floral",
    colorTags: ["blush", "green", "white"],
    description: "Soft botanical composition for garden and ballroom receptions.",
    palette: "from-rose-50 via-white to-lime-50",
    accent: "text-rose-700",
    motif: "botanical",
  },
  {
    slug: "luxury-noir",
    name: "Luxury Noir",
    category: "Wedding",
    style: "Luxury",
    colorTags: ["black", "gold"],
    description: "Black-tie contrast, slim gold rules, and a dramatic first screen.",
    palette: "from-zinc-950 via-stone-900 to-amber-950",
    accent: "text-amber-300",
    motif: "frame",
  },
  {
    slug: "soft-sage",
    name: "Soft Sage",
    category: "Wedding",
    style: "Modern",
    colorTags: ["sage", "ivory"],
    description: "Airy spacing and muted green for a simple modern wedding.",
    palette: "from-[#eef5ed] via-white to-stone-100",
    accent: "text-emerald-800",
    motif: "minimal",
  },
  {
    slug: "editorial-blush",
    name: "Editorial Blush",
    category: "Wedding",
    style: "Editorial",
    colorTags: ["blush", "ivory", "charcoal"],
    description: "Magazine-like spacing, warm blush accents, and clean event hierarchy.",
    palette: "from-rose-100 via-white to-stone-100",
    accent: "text-rose-800",
    motif: "editorial",
  },
  {
    slug: "heritage-songket",
    name: "Heritage Songket",
    category: "Wedding",
    style: "Traditional",
    colorTags: ["gold", "emerald", "ivory"],
    description: "A refined traditional direction inspired by Malay wedding textiles.",
    palette: "from-emerald-950 via-emerald-900 to-amber-900",
    accent: "text-amber-200",
    motif: "heritage",
  },
  {
    slug: "pearl-monogram",
    name: "Pearl Monogram",
    category: "Wedding",
    style: "Luxury",
    colorTags: ["pearl", "champagne", "white"],
    description: "Soft pearl surfaces, monogram-ready spacing, and a quiet luxury feel.",
    palette: "from-white via-stone-50 to-yellow-50",
    accent: "text-yellow-700",
    motif: "monogram",
  },
  {
    slug: "celestial-vow",
    name: "Celestial Vow",
    category: "Wedding",
    style: "Modern",
    colorTags: ["midnight", "silver", "white"],
    description: "Midnight contrast, fine constellated lines, and a poetic ceremony mood.",
    palette: "from-slate-950 via-indigo-950 to-stone-950",
    accent: "text-slate-200",
    motif: "celestial",
  },
  {
    slug: "terracotta-majlis",
    name: "Terracotta Majlis",
    category: "Wedding",
    style: "Rustic",
    colorTags: ["terracotta", "cream", "olive"],
    description: "Earthy warmth for intimate receptions, outdoor venues, and rustic styling.",
    palette: "from-orange-100 via-stone-50 to-lime-100",
    accent: "text-orange-800",
    motif: "frame",
  },
  {
    slug: "coastal-serenade",
    name: "Coastal Serenade",
    category: "Wedding",
    style: "Destination",
    colorTags: ["blue", "sand", "white"],
    description: "A breezy destination-card direction for beach, resort, and seaside events.",
    palette: "from-sky-100 via-white to-stone-100",
    accent: "text-sky-800",
    motif: "coastal",
  },
  {
    slug: "botanical-mono",
    name: "Botanical Mono",
    category: "Wedding",
    style: "Minimalist",
    colorTags: ["black", "white", "green"],
    description: "A clean monochrome card with botanical tension and strong readability.",
    palette: "from-neutral-50 via-white to-emerald-50",
    accent: "text-neutral-950",
    motif: "botanical",
  },
  {
    slug: "royal-blue",
    name: "Royal Blue",
    category: "Wedding",
    style: "Luxury",
    colorTags: ["blue", "gold", "white"],
    description: "Formal blue and gold composition for ballroom weddings and grand receptions.",
    palette: "from-blue-950 via-blue-900 to-amber-900",
    accent: "text-amber-200",
    motif: "heritage",
  },
  {
    slug: "watercolor-dawn",
    name: "Watercolor Dawn",
    category: "Wedding",
    style: "Watercolor",
    colorTags: ["peach", "pink", "cream"],
    description: "Soft morning tones with gentle spacing for romantic daytime ceremonies.",
    palette: "from-pink-100 via-orange-50 to-yellow-50",
    accent: "text-pink-800",
    motif: "editorial",
  },
  {
    slug: "akad-minimal",
    name: "Akad Minimal",
    category: "Wedding",
    style: "Islamic",
    colorTags: ["white", "sage", "gold"],
    description: "A calm akad nikah layout with restrained geometry and clear ceremony details.",
    palette: "from-white via-emerald-50 to-amber-50",
    accent: "text-emerald-900",
    motif: "frame",
  },
  {
    slug: "classic-script",
    name: "Classic Script",
    category: "Wedding",
    style: "Classic",
    colorTags: ["cream", "black", "champagne"],
    description: "Traditional serif drama, generous margins, and a timeless invitation feel.",
    palette: "from-stone-100 via-white to-yellow-50",
    accent: "text-stone-950",
    motif: "monogram",
  },
  {
    slug: "motion-serene",
    name: "Motion Serene",
    category: "Wedding",
    style: "Minimalist",
    colorTags: ["bone", "gold", "cream"],
    description: "Animated botanical overlays with minimalist elegance, inspired by gentle motion design.",
    palette: "from-[#f7f6f3] via-white to-[#f0ede8]",
    accent: "text-[#9b7a32]",
    motif: "botanical",
  },
];

export const demoInvitation: InvitationData = {
  id: "demo-invitation",
  slug: "aisyah-hakim",
  templateSlug: "minimal-ivory",
  packageName: "Signature",
  couple: {
    bride: "Aisyah",
    groom: "Hakim",
  },
  event: {
    date: "12 December 2026",
    startTime: "11:00 AM",
    endTime: "4:00 PM",
    venue: "The Glasshouse, Kuala Lumpur",
    address: "Jalan Damai, 50450 Kuala Lumpur, Malaysia",
    hijriDate: "2 Rejab 1448H",
  },
  parents: {
    brideSide: "Puan Mariam Binti Salleh",
    groomSide: "Encik Rahman Bin Yusuf",
  },
  programme: [
    { label: "Guest arrival", time: "11:00 AM" },
    { label: "Lunch reception", time: "12:00 PM" },
    { label: "Bride and groom entrance", time: "12:45 PM" },
    { label: "Photography session", time: "2:30 PM" },
  ],
  contacts: [
    { name: "Puan Mariam", role: "Mother of bride", phone: "60123456789" },
    { name: "Encik Rahman", role: "Father of groom", phone: "60198765432" },
  ],
  gift: {
    bank: "Maybank",
    accountName: "Aisyah Binti Rahman",
    accountNumber: "5122 1335 5570",
  },
  bankAccounts: [
    { bank: "Maybank", accountName: "Aisyah Binti Rahman", accountNumber: "5122 1335 5570" },
    { bank: "Touch 'n Go", accountName: "Aisyah Binti Rahman", accountNumber: "6012 345 6789" },
    { bank: "CIMB", accountName: "Hakim Bin Rahman", accountNumber: "8602 4411 9281" },
  ],
  wishlist: [
    { name: "Philips Hair Dryer BHC010/13", status: "available", actionLabel: "Reserve Now" },
    { name: "Dreamynight Home Clover", status: "available", actionLabel: "Reserve Now" },
    { name: "IKEA Gift Card", status: "available", actionLabel: "Buy Now" },
    { name: "PerySmith Vacuum Cleaner XS20", status: "reserved", actionLabel: "Reserved" },
  ],
  attendance: {
    attending: 77,
    notAttending: 4,
  },
  settings: {
    rsvp: true,
    wishes: true,
    moneyGift: true,
    gallery: true,
    music: false,
  },
  musicUrl: "",
  gallery: [
    "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=80",
  ],
  wishes: [
    { guestName: "Nadia", message: "May your marriage be filled with barakah and tenderness." },
    { guestName: "Amir", message: "Beautiful invitation. Excited to celebrate both of you." },
  ],
  // --- jemputan.me extended defaults ---
  eventType: "Walimatul Urus",
  language: "en",
  openingStyle: 1,
  effectType: 1,
  greetPhrase: "With Joy and Gratitude to Almighty God",
  invitePhrase: "cordially invite\nDato' | Datin | Mr. | Mrs. | Ms.\nto the wedding reception of our beloved",
  dressCode: "",
  hashtag: "#AisyahHakim",
  mapLinks: {
    googleMaps: "https://maps.app.goo.gl/example",
    waze: "https://waze.com/ul/example",
  },
  coordinates: "3.1390,101.6869",
  coverSettings: {
    nicksFontSize: 45,
    dateFontSize: 12,
    eventFontSize: 13,
    venueFontSize: 13,
    dateText: "12 December 2026",
    venueText: "The Glasshouse, KL",
    showText: true,
  },
  bodySettings: {
    namesFontSize: 23,
    parentsFontSize: 20,
    textFontSize: 13,
    titleFontSize: 18,
  },
  customColors: ["#363636", "#000000", "#ffffff", "#737373", "#eeeeee", "#eae0d4", "#443d22", "#f0f0f0"],
  fontTypes: ["serif", "serif", "sans", "serif", "serif", "sans"],
  gallerySettings: {
    margin: 20,
    effect: "coverflow",
    borderRadius: 10,
  },
  rsvpConfig: {
    fields: ["name", "phone", "wishes", "show_pax", "guest_names"],
    slots: [{ name: "Wedding Reception", capacity: 500, paxLimit: 10 }],
    type: "standard",
    guestLimit: 500,
    timeLimit: null,
    kidAge: 0,
    note: "",
  },
  sectionVisibility: [
    true, true, true, true, true, true, true, false,
    true, true, true, true, false, true, false, false, true,
  ],
  shareText: "Bismillahirrahmanirrahim..\n\nWith joy and gratitude, we invite you to the wedding of\n\n*Aisyah & Hakim*\n\n\ud83d\udcc5 12 December 2026\n\nYour presence would be greatly appreciated. Thank you!",
  giftNote: "Your presence is the greatest gift. However, if you wish to give a token of love, we have listed some items below.",
  giftText: "",
  externalForm: "",
  autoscroll: { speed: 240, delay: 20 },
  customAssets: {
    cover: "", body: "", bg: "", footer: "",
    door1: "", door2: "", seal: "", meta: "", misc: "",
  },
};

export function getTemplate(slug: string) {
  return templates.find((template) => template.slug === slug) ?? templates[0];
}

export function formatPrice(priceCents: number) {
  return new Intl.NumberFormat("ms-MY", {
    style: "currency",
    currency: "MYR",
    maximumFractionDigits: 0,
  }).format(priceCents / 100);
}
