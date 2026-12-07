export const SITE_NAME = "iD BAKHCHANE";
export const SITE_DESCRIPTION =
  "Premium Moroccan Saffron from the heart of Taliouine. Hand-harvested by the Bakhchane Cooperative of local farmers.";

export type NavChild = { label: string; href: string };
export type NavLink = { label: string; href: string; children?: NavChild[] };

export const NAV_LINKS: readonly NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Heritage", href: "/heritage" },
  { label: "Products", href: "/products" },
  {
    label: "Blog",
    href: "/blog",
    children: [
      { label: "In Cosmetics", href: "/blog?category=in-cosmetics" },
      { label: "In Medicine", href: "/blog?category=in-medicine" },
      { label: "In the Kitchen", href: "/blog?category=in-the-kitchen" },
      { label: "Saffron Knowledge", href: "/blog?category=saffron-knowledge" },
    ],
  },
  { label: "Contact", href: "/contact" },
] as const;

/* Routes whose first viewport is a dark image: the header renders in light ink over them. */
export const DARK_HERO_ROUTES = ['/', '/about', '/heritage', '/contact'] as const;
export const isDarkHero = (pathname: string) => {
  // strip the /fr or /es prefix: a localized page has the same hero as its
  // English original, so the header must treat them identically
  const path = pathname.replace(/^\/(?:fr|es)(?=\/|$)/, '') || '/';
  return (DARK_HERO_ROUTES as readonly string[]).includes(path) || path.startsWith('/blog/');
};

export const CONTACT_INFO = {
  phone: "+212 611 714 711",
  email: "contact@saffronmorocco.com",
  whatsapp: "https://wa.me/212611714711",
  address: [
    "Douar Ighri, Commune Sidi Hsaine",
    "Taliouine, Morocco",
  ],
  googleMaps: "https://www.google.com/maps/place/COOPIRATIVA+ID+BAKHCHANE/@30.4698792,-7.7299441,15z/data=!4m15!1m8!3m7!1s0xdba77423ef11ccf:0xf0f65afeb31d3586!2sIghri!3b1!8m2!3d30.4713532!4d-7.7185712!16s%2Fg%2F1v44rsfk!3m5!1s0xdba77cf39b7dc11:0xa565161396552e21!8m2!3d30.4711324!4d-7.7170078!16s%2Fg%2F11mvg2vnb6",
} as const;

export const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://instagram.com/idbakhchane", platform: "instagram" },
  { label: "Facebook", href: "https://facebook.com/idbakhchane", platform: "facebook" },
  { label: "WhatsApp", href: CONTACT_INFO.whatsapp, platform: "whatsapp" },
] as const;

const BASE = "/images";

export const IMAGE_URLS = {
  heroVideo: `${BASE}/herogif.mp4`,
  heroPoster: `${BASE}/hero-saffron-threads.webp`,
  harvestHands: `${BASE}/saffron-harvest-hands.webp`,
  bowlDark: `${BASE}/saffron-flower-macro.webp`,
  saffronFlower: `${BASE}/saffron-crocus-flower.webp`,
  product1: `${BASE}/saffron-bowl-dark.webp`,
  product2: `${BASE}/saffron-bowl-dark.webp`,
  product3: `${BASE}/saffron-bowl-dark.webp`,
  taliouineVillage: `${BASE}/taliouine-village.webp`,
  taliouinePanorama: `${BASE}/taliouine-panorama.webp`,
  moroccoMap: `${BASE}/morocco-map.png`,
  taliouineMap: `${BASE}/taliouine-map.png`,
  moroccoPremium: `${BASE}/morocco-map-premium2.webp`,
  // same render with the black backdrop cut out (transparent), for light sections
  moroccoCutout: `${BASE}/morocco-map-cutout.webp`,
  qualityLab: `${BASE}/labo.webp`,
  productsHero: `${BASE}/hero-products.webp`,
  iconManual: '/manual_precision_icon_v2_png_1776039248513-removebg-preview.png',
  iconQuality: '/quality_lab_icon_v2_png_1776039259987-removebg-preview.png',
  iconCommunity: '/community_icon_v2_png_1776039270588-removebg-preview.png',
  iconOrganic: '/organic_leaf_icon_v2_png_1776039283063-removebg-preview.png',
  iconPrecision: `${BASE}/precision-icon2.webp`,
  logoColor: `${BASE}/logo-color.webp`,
  logoWhite: `${BASE}/logo-white.webp`,
  logoBranding: `${BASE}/sfBranding%20Logo.png`,
  certAop: `${BASE}/logo-color.webp`,
  certOrganic: `${BASE}/logo-color.webp`,
  certIndh: `${BASE}/logo-color.webp`,
  heritageOrigin: `${BASE}/The Heritage-The Origin.webp`,
  heritageOrigin2: `${BASE}/The Heritage-The Origin2.webp`,
  aboutHero: `${BASE}/aromatic-saffron-still-life-composition.webp`,
  aboutBotany: `${BASE}/saffron-botany-arrangement.webp`,
  aboutTerroir: `${BASE}/aromatic-saffron-still-life-arrangement (1).webp`,
  aboutHarvest: `${BASE}/close-up-hand-with-saffron.webp`,
  aboutHarvestDetail: `${BASE}/close-up-hand-with-saffron (1).webp`,
  aboutPurity: `${BASE}/close-up-utensils-full-saffron.webp`,
  blogSkincare: `${BASE}/aromatic-saffron-still-life-arrangement.webp`,
  teaCollection: `${BASE}/teacollection.png`,
  giftBundle: `${BASE}/gift-bundle.png`,
  teaBagDetail: `${BASE}/tea-bag-detail.png`,
} as const;
