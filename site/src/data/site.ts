export const BRAND = {
  // Provisional demonstration identity — replace with confirmed registered business name.
  name: "THE SOUTH AUSTRALIAN JOURNEY",
  shortName: "The South Australian Journey",
  tagline: "Discover More. Travel Deeper. Experience South Australia.",
  region: "SOUTH AUSTRALIA | AUSTRALIA",
  provisionalNote:
    "Provisional brand identity for demonstration purposes. Final registered business name to be confirmed by the owner.",
  // Public contact details intentionally withheld until owner approval.
  contactPlaceholder: "Business contact details to be confirmed by the operator",
  emailPlaceholder: "Enquiries via the form below",
};

export const NAV = [
  { label: "Home", href: "/" },
  { label: "Our Story", href: "/our-story" },
  { label: "The Journey", href: "/the-journey" },
  { label: "Itinerary", href: "/itinerary" },
  { label: "Destinations", href: "/destinations" },
  { label: "Experiences", href: "/experiences" },
  { label: "Gallery", href: "/gallery" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export const PRIMARY_NAV = NAV.slice(0, 7);

export interface ExperienceStep {
  title: string;
  place?: string;
  description: string;
  image: string;
  alt: string;
  note?: string;
}

export interface ItineraryDay {
  number: number;
  day: string;
  title: string;
  routeTitle: string;
  shortTitle: string;
  routeStops: string[];
  description: string;
  heroImage: string;
  heroAlt: string;
  steps: ExperienceStep[];
  breaks: { morning: string; lunch: string };
  accommodation?: { name: string; note: string; image: string; alt: string };
  closing?: string;
  theme: "light" | "dark";
}

export const ITINERARY: ItineraryDay[] = [
  {
    number: 1,
    day: "MONDAY",
    title: "Where the Journey Begins",
    shortTitle: "Adelaide to Port Augusta",
    routeTitle: "Adelaide to Port Augusta",
    routeStops: ["Adelaide", "Auburn", "Martindale Hall", "Seven Hills Cellar", "Port Augusta"],
    description:
      "Begin your South Australian adventure with a journey through historic landmarks, beautiful countryside and remarkable regional destinations.",
    heroImage: "/images/clare-valley-vineyards.jpg",
    heroAlt: "Rolling vineyards and countryside of the Clare Valley, South Australia",
    theme: "light",
    breaks: { morning: "Morning break: 30 minutes", lunch: "Lunch: 60 minutes" },
    steps: [
      {
        title: "Strange Concept, Auburn",
        place: "Auburn",
        description: "The first scheduled stop of the journey, in the historic town of Auburn.",
        image: "/images/auburn.jpg",
        alt: "Historic stone buildings in Auburn, South Australia",
        note: "First scheduled stop",
      },
      {
        title: "Martindale Hall",
        place: "Mintaro · Clare Valley",
        description:
          "Step inside one of South Australia's most distinctive historic estates, admired for its grand Georgian architecture and period character.",
        image: "/images/martindale-hall.jpg",
        alt: "The sandstone facade of Martindale Hall at Mintaro",
      },
      {
        title: "Seven Hills Cellar Picnic Grounds",
        place: "Sevenhill · Clare Valley",
        description: "Lunch in picturesque surroundings among the vineyards and historic cellars of the Clare Valley.",
        image: "/images/sevenhill-vineyard.jpg",
        alt: "Sevenhill Cellars vineyard and picnic grounds in the Clare Valley",
        note: "Scheduled lunch stop",
      },
      {
        title: "Wadlata Outback Centre",
        place: "Port Augusta",
        description: "Discover the region's fascinating outback heritage and stories at Port Augusta's celebrated interpretive centre.",
        image: "/images/wadlata-outback-centre.jpg",
        alt: "Wadlata Outback Centre in Port Augusta, South Australia",
      },
      {
        title: "Check-in · Port Augusta",
        place: "Port Augusta",
        description: "Check in at accommodation in Port Augusta at the conclusion of the day's journey.",
        image: "/images/flinders-sunset.jpg",
        alt: "Warm evening light over the South Australian landscape near Port Augusta",
        note: "Final activity",
      },
    ],
  },
  {
    number: 2,
    day: "TUESDAY",
    title: "Into the Heart of the Eyre Peninsula",
    shortTitle: "Port Augusta to Port Lincoln",
    routeTitle: "Port Augusta to Port Lincoln",
    routeStops: ["Port Augusta", "Cowell", "Cummins", "Korinya Farmgate", "Port Lincoln"],
    description:
      "Continue the journey towards Port Lincoln while discovering regional art, rural hospitality and authentic agricultural experiences.",
    heroImage: "/images/cowell-silo-art.jpg",
    heroAlt: "Painted silo art at Cowell on the Eyre Peninsula",
    theme: "dark",
    breaks: { morning: "Morning break: 30 minutes", lunch: "Lunch: 60 minutes" },
    steps: [
      {
        title: "Cowell Silo Art",
        place: "Cowell",
        description: "Discover the impressive regional silo artwork and local art that bring colour to the Eyre Peninsula landscape.",
        image: "/images/cowell-silo-art-detail.jpg",
        alt: "Large-scale mural painted on the grain silos at Cowell",
      },
      {
        title: "The Lunch Room Cafe",
        place: "Cowell",
        description: "Scheduled morning break in Cowell.",
        image: "/images/bakery-pastry.jpg",
        alt: "Freshly prepared cafe fare and pastry",
        note: "Scheduled morning break",
      },
      {
        title: "5 Loaves Bakery, Cummins",
        place: "Cummins",
        description: "Scheduled lunch stop at this much-loved local bakery in Cummins.",
        image: "/images/cummins-bakery.jpg",
        alt: "Five Loaves Bakery in Cummins, South Australia",
        note: "Scheduled lunch stop",
      },
      {
        title: "Korinya Farmgate",
        place: "Cummins district",
        description: "A farm tour providing an opportunity to discover regional agricultural life firsthand.",
        image: "/images/korinya-farm.jpg",
        alt: "Korinya Farmgate on the Eyre Peninsula",
      },
      {
        title: "Recreational Activity",
        place: "Eyre Peninsula",
        description: "Allow time for a recreational experience along the way.",
        image: "/images/eyre-coastline-1.jpg",
        alt: "Coastal landscape on the Eyre Peninsula",
      },
      {
        title: "Pizza Dinner",
        place: "Port Lincoln",
        description: "Enjoy pizza dinner before departure.",
        image: "/images/regional-dining.jpg",
        alt: "Inviting regional dining setting",
      },
    ],
    accommodation: {
      name: "Marina Hotel, Port Lincoln Apartments",
      note: "Two-night stay. Final accommodation arrangements and inclusions to be confirmed with the operator.",
      image: "/images/marina-hotel.jpg",
      alt: "Marina Hotel, Port Lincoln Apartments",
    },
  },
  {
    number: 3,
    day: "WEDNESDAY",
    title: "Coastal Beauty and the Flavours of the Eyre Peninsula",
    shortTitle: "Port Lincoln & Coffin Bay",
    routeTitle: "Port Lincoln, Boston Bay and Coffin Bay",
    routeStops: ["Port Lincoln", "Boston Bay", "Coffin Bay", "Port Lincoln"],
    description:
      "Enjoy a beautiful day exploring Port Lincoln, regional wine experiences and the renowned seafood experiences of Coffin Bay.",
    heroImage: "/images/coffin-bay-oysters.jpg",
    heroAlt: "Aerial view of Coffin Bay oyster farms and turquoise water",
    theme: "light",
    breaks: { morning: "Morning break: 30 minutes", lunch: "Lunch: 60 minutes" },
    steps: [
      {
        title: "Port Lincoln Foreshore",
        place: "Port Lincoln",
        description: "A short walk to enjoy the foreshore statues and surrounding Boston Bay scenery.",
        image: "/images/port-lincoln-foreshore.jpg",
        alt: "Makybe Diva statue overlooking the water on the Port Lincoln foreshore",
      },
      {
        title: "Boston Bay Winery",
        place: "Boston Bay",
        description: "A winery tour overlooking the bay and vineyards of the Eyre Peninsula.",
        image: "/images/boston-bay-winery.jpg",
        alt: "Aerial view of Boston Bay Winery among vines beside the bay",
      },
      {
        title: "HQ Restaurant, Coffin Bay",
        place: "Coffin Bay",
        description: "Lunch at the renowned Coffin Bay restaurant, celebrated for local seafood.",
        image: "/images/hq-dining.jpg",
        alt: "Dining at HQ Restaurant, Coffin Bay",
        note: "Scheduled lunch stop",
      },
      {
        title: "Coffin Bay Oyster Tour",
        place: "Coffin Bay",
        description: "Discover the local oyster industry and enjoy a distinctive coastal experience.",
        image: "/images/coffin-bay-oyster-tasting.jpg",
        alt: "Fresh Coffin Bay oysters being served with lemon",
      },
      {
        title: "Return to Marina Hotel",
        place: "Port Lincoln",
        description: "Return to accommodation for a short rest.",
        image: "/images/marina-hotel-suite.jpg",
        alt: "Interior of Marina Hotel, Port Lincoln Apartments",
      },
      {
        title: "Dinner",
        place: "Port Lincoln",
        description: "Dinner after the rest period.",
        image: "/images/seafood-platter.jpg",
        alt: "Fresh regional seafood platter",
      },
    ],
    accommodation: {
      name: "Marina Hotel, Port Lincoln Apartments",
      note: "Second night at Marina Hotel, Port Lincoln Apartments. Final accommodation arrangements and inclusions to be confirmed with the operator.",
      image: "/images/marina-hotel.jpg",
      alt: "Marina Hotel, Port Lincoln Apartments waterfront",
    },
  },
  {
    number: 4,
    day: "THURSDAY",
    title: "Discover the Agricultural and Industrial Heartland",
    shortTitle: "Port Lincoln to Whyalla",
    routeTitle: "Port Lincoln to Whyalla",
    routeStops: ["Port Lincoln", "Cleve", "Iron Knob", "Whyalla"],
    description:
      "Explore the fascinating history, creativity and regional character of South Australia's agricultural and industrial communities.",
    heroImage: "/images/cleve-mural.jpg",
    heroAlt: "Colourful mural on a wall in Cleve, South Australia",
    theme: "dark",
    breaks: { morning: "Morning break: 30 minutes", lunch: "Lunch: 60 minutes" },
    steps: [
      {
        title: "Cleve",
        place: "Cleve",
        description: "Morning break with time to discover the wall mural and iron sculptures in the main street.",
        image: "/images/cleve-mural-2.jpg",
        alt: "Regional wall mural in the main street of Cleve",
        note: "Scheduled morning break",
      },
      {
        title: "Iron Knob Museum",
        place: "Iron Knob",
        description: "Enjoy a picnic lunch and discover the region's mining and industrial heritage.",
        image: "/images/iron-knob-heritage.jpg",
        alt: "Iron Knob landscape and historic mining heritage sign",
        note: "Scheduled lunch — 60 minutes",
      },
      {
        title: "Hummock Hill Lookout",
        place: "Whyalla",
        description: "Take in the remarkable surrounding views across Whyalla and Spencer Gulf.",
        image: "/images/hummock-hill.jpg",
        alt: "Panoramic view across the water from Hummock Hill Lookout in Whyalla",
      },
      {
        title: "Native-Inspired BBQ Dinner",
        place: "Whyalla",
        description: "Enjoy the final evening dinner experience.",
        image: "/images/bbq-gathering.jpg",
        alt: "Outdoor gathering around a regional barbecue fire",
      },
    ],
  },
  {
    number: 5,
    day: "FRIDAY",
    title: "The Final Chapter of an Extraordinary Journey",
    shortTitle: "Whyalla to Adelaide",
    routeTitle: "Whyalla to Adelaide",
    routeStops: ["Whyalla", "Port Pirie", "Lochiel", "Adelaide"],
    description:
      "Complete the journey through South Australia's industrial heritage, beautiful waterfront scenery and remarkable regional landscapes before returning to Adelaide.",
    heroImage: "/images/lochiel-pink-lake.jpg",
    heroAlt: "Distinctive pink waters of Lochiel Pink Lake, South Australia",
    theme: "light",
    breaks: { morning: "Morning break: 30 minutes", lunch: "Lunch: 60 minutes" },
    steps: [
      {
        title: "Whyalla Steelworks",
        place: "Whyalla",
        description: "Morning tour of the steelworks, a defining chapter in South Australia's industrial story.",
        image: "/images/whyalla-steelworks.jpg",
        alt: "Whyalla Steelworks industrial landscape at golden hour",
      },
      {
        title: "Lunch",
        place: "En route",
        description: "Scheduled lunch stop.",
        image: "/images/picnic-vineyard.jpg",
        alt: "Relaxed regional lunch setting",
        note: "Scheduled lunch — 60 minutes",
      },
      {
        title: "Port Pirie Foreshore",
        place: "Port Pirie",
        description: "Afternoon stop opposite the foreshore to enjoy the waterfront scenery.",
        image: "/images/port-pirie-foreshore.jpg",
        alt: "Port Pirie foreshore and waterfront along Spencer Gulf",
      },
      {
        title: "Pink Lake at Lochiel",
        place: "Lochiel",
        description: "A quick stop to admire the distinctive landscape of Lochiel's pink lake.",
        image: "/images/lochiel-pink-lake-aerial.jpg",
        alt: "Aerial view of the pink salt lake at Lochiel",
      },
      {
        title: "Return to Adelaide",
        place: "Adelaide",
        description: "Expected arrival approximately 6:00 PM.",
        image: "/images/adelaide.jpg",
        alt: "Adelaide city skyline at sunset across the River Torrens",
        note: "Expected arrival approx. 6:00 PM",
      },
    ],
    closing:
      "Five days. Four nights. Countless discoveries. Thank you for being part of a journey through the remarkable heart of South Australia.",
  },
];

export interface Destination {
  slug: string;
  name: string;
  region: string;
  day: number | string;
  dayLabel: string;
  experience: string;
  description: string;
  image: string;
  alt: string;
  lat: number;
  lng: number;
}

export const DESTINATIONS: Destination[] = [
  {
    slug: "auburn", name: "Auburn", region: "Clare Valley", day: 1, dayLabel: "Monday",
    experience: "Strange Concept, Auburn",
    description: "A charming historic town of sandstone buildings and tree-lined streets, and the first scheduled stop of the journey.",
    image: "/images/auburn.jpg", alt: "Historic sandstone buildings in Auburn, South Australia",
    lat: -34.0336, lng: 138.6717,
  },
  {
    slug: "martindale-hall", name: "Martindale Hall", region: "Mintaro · Clare Valley", day: 1, dayLabel: "Monday",
    experience: "Historic estate visit",
    description: "A grand Georgian-style mansion celebrated for its architectural character and historic presence in the Clare Valley.",
    image: "/images/martindale-hall.jpg", alt: "Martindale Hall historic mansion at Mintaro",
    lat: -34.0325, lng: 138.5796,
  },
  {
    slug: "seven-hills-cellar", name: "Seven Hills Cellar", region: "Sevenhill · Clare Valley", day: 1, dayLabel: "Monday",
    experience: "Lunch at the picnic grounds",
    description: "Historic cellars, vineyards and picturesque picnic grounds setting the tone for a relaxed lunch in the valley.",
    image: "/images/sevenhill-cellars.jpg", alt: "Sevenhill Cellars historic building in the Clare Valley",
    lat: -33.9740, lng: 138.6305,
  },
  {
    slug: "port-augusta", name: "Port Augusta", region: "Upper Spencer Gulf", day: 1, dayLabel: "Monday",
    experience: "Wadlata Outback Centre & overnight stay",
    description: "Where the outback meets the sea, Port Augusta introduces the region's stories at Wadlata and hosts the first night of the journey.",
    image: "/images/wadlata-outback-centre.jpg", alt: "Wadlata Outback Centre in Port Augusta",
    lat: -32.4906, lng: 137.7725,
  },
  {
    slug: "cowell", name: "Cowell", region: "Eyre Peninsula", day: 2, dayLabel: "Tuesday",
    experience: "Cowell Silo Art & morning break",
    description: "A coastal regional town transformed by remarkable silo artwork, with a scheduled morning break at The Lunch Room Cafe.",
    image: "/images/cowell-silo-art-detail.jpg", alt: "Cowell Silo Art mural on the Eyre Peninsula",
    lat: -33.6868, lng: 136.8932,
  },
  {
    slug: "cummins", name: "Cummins", region: "Eyre Peninsula", day: 2, dayLabel: "Tuesday",
    experience: "Lunch at 5 Loaves Bakery",
    description: "A welcoming agricultural community and the scheduled lunch stop at 5 Loaves Bakery.",
    image: "/images/cummins-bakery.jpg", alt: "Five Loaves Bakery in Cummins, South Australia",
    lat: -34.2605, lng: 135.7497,
  },
  {
    slug: "korinya-farmgate", name: "Korinya Farmgate", region: "Cummins district · Eyre Peninsula", day: 2, dayLabel: "Tuesday",
    experience: "Guided farm tour",
    description: "An authentic agricultural experience offering an insight into regional farming life on the Eyre Peninsula.",
    image: "/images/korinya-farmgate.jpg", alt: "Korinya Farmgate sign amidst golden canola fields",
    lat: -34.2450, lng: 135.7200,
  },
  {
    slug: "port-lincoln", name: "Port Lincoln", region: "Eyre Peninsula", day: "2–3", dayLabel: "Tuesday & Wednesday",
    experience: "Foreshore walk & two-night stay",
    description: "The seafood capital of the Eyre Peninsula, with a beautiful foreshore, working harbour and two nights at Marina Hotel, Port Lincoln Apartments.",
    image: "/images/port-lincoln-bay.jpg", alt: "Aerial view of Port Lincoln and Boston Bay",
    lat: -34.6500, lng: 135.8577,
  },
  {
    slug: "boston-bay", name: "Boston Bay", region: "Port Lincoln · Eyre Peninsula", day: 3, dayLabel: "Wednesday",
    experience: "Boston Bay Winery tour",
    description: "Sheltered blue waters and vineyard slopes home to Boston Bay Winery, offering a memorable regional wine experience.",
    image: "/images/boston-bay-winery.jpg", alt: "Boston Bay Winery overlooking vines and the bay",
    lat: -34.6835, lng: 135.8060,
  },
  {
    slug: "coffin-bay", name: "Coffin Bay", region: "Eyre Peninsula", day: 3, dayLabel: "Wednesday",
    experience: "HQ Restaurant lunch & Coffin Bay Oyster Tour",
    description: "Renowned for pristine waters and world-famous oysters, Coffin Bay brings together coastal beauty and exceptional local flavour.",
    image: "/images/coffin-bay-oysters.jpg", alt: "Coffin Bay oyster farms from above",
    lat: -34.6161, lng: 135.3170,
  },
  {
    slug: "cleve", name: "Cleve", region: "Eyre Peninsula", day: 4, dayLabel: "Thursday",
    experience: "Morning break · murals & iron sculptures",
    description: "A creative regional town where the main street features a striking wall mural and distinctive iron sculptures.",
    image: "/images/cleve-mural.jpg", alt: "Large wall mural in Cleve, South Australia",
    lat: -33.8300, lng: 135.7600,
  },
  {
    slug: "iron-knob", name: "Iron Knob", region: "Middleback Ranges", day: 4, dayLabel: "Thursday",
    experience: "Iron Knob Museum & picnic lunch",
    description: "A place of deep mining heritage, where the Iron Knob Museum shares the story of the iron ore that helped build South Australia.",
    image: "/images/iron-knob-heritage.jpg", alt: "Iron Knob landscape and mining heritage",
    lat: -32.7233, lng: 137.1400,
  },
  {
    slug: "whyalla", name: "Whyalla", region: "Upper Spencer Gulf", day: "4–5", dayLabel: "Thursday & Friday",
    experience: "Hummock Hill Lookout & Whyalla Steelworks tour",
    description: "A city of industrial significance and sweeping gulf views, from Hummock Hill Lookout to the morning steelworks tour.",
    image: "/images/hummock-hill.jpg", alt: "View across Spencer Gulf from Hummock Hill, Whyalla",
    lat: -32.8787, lng: 137.5687,
  },
  {
    slug: "port-pirie", name: "Port Pirie", region: "Upper Spencer Gulf", day: 5, dayLabel: "Friday",
    experience: "Port Pirie Foreshore stop",
    description: "An afternoon stop opposite the foreshore, taking in the calm waterfront scenery of Spencer Gulf.",
    image: "/images/port-pirie-foreshore.jpg", alt: "Port Pirie foreshore along Spencer Gulf",
    lat: -33.1769, lng: 138.0117,
  },
  {
    slug: "lochiel-pink-lake", name: "Lochiel Pink Lake", region: "Lochiel", day: 5, dayLabel: "Friday",
    experience: "Scenic quick stop",
    description: "A remarkable natural colour phenomenon and a fittingly memorable final stop before the return to Adelaide.",
    image: "/images/lochiel-pink-lake.jpg", alt: "The distinctive pink lake at Lochiel, South Australia",
    lat: -33.1650, lng: 138.0430,
  },
];

export const ROUTE_POINTS = [
  { name: "Adelaide", lat: -34.9285, lng: 138.6007, day: 1 },
  { name: "Auburn", lat: -34.0336, lng: 138.6717, day: 1 },
  { name: "Seven Hills Cellar", lat: -33.9740, lng: 138.6305, day: 1 },
  { name: "Port Augusta", lat: -32.4906, lng: 137.7725, day: 1 },
  { name: "Cowell", lat: -33.6868, lng: 136.8932, day: 2 },
  { name: "Cummins", lat: -34.2605, lng: 135.7497, day: 2 },
  { name: "Port Lincoln", lat: -34.6500, lng: 135.8577, day: 2 },
  { name: "Boston Bay", lat: -34.6835, lng: 135.8060, day: 3 },
  { name: "Coffin Bay", lat: -34.6161, lng: 135.3170, day: 3 },
  { name: "Cleve", lat: -33.8300, lng: 135.7600, day: 4 },
  { name: "Iron Knob", lat: -32.7233, lng: 137.1400, day: 4 },
  { name: "Whyalla", lat: -32.8787, lng: 137.5687, day: 4 },
  { name: "Port Pirie", lat: -33.1769, lng: 138.0117, day: 5 },
  { name: "Lochiel Pink Lake", lat: -33.1650, lng: 138.0430, day: 5 },
  { name: "Adelaide (Return)", lat: -34.9285, lng: 138.6007, day: 5 },
];

export const HIGHLIGHTS = [
  {
    title: "Coastal Beauty",
    description: "Turquoise bays, dramatic cliffs and the unforgettable coastline of the Eyre Peninsula.",
    image: "/images/eyre-coastline-2.jpg",
    alt: "Aerial view of rugged Eyre Peninsula coastline and turquoise water",
  },
  {
    title: "Food and Wine",
    description: "Clare Valley cellars, Boston Bay wines and the renowned oysters of Coffin Bay.",
    image: "/images/coffin-bay-oyster-tasting.jpg",
    alt: "Fresh Coffin Bay oysters with lemon",
  },
  {
    title: "Regional Heritage",
    description: "Historic estates, outback stories and the characters of South Australia's country towns.",
    image: "/images/martindale-hall-garden.jpg",
    alt: "Martindale Hall historic estate and gardens",
  },
  {
    title: "Art and Culture",
    description: "Cowell's remarkable silo art, Cleve's murals and distinctive regional iron sculptures.",
    image: "/images/cowell-silo-art.jpg",
    alt: "Cowell Silo Art on the Eyre Peninsula",
  },
  {
    title: "Agriculture and Industry",
    description: "A farmgate tour, mining heritage and the impressive industrial story of Whyalla.",
    image: "/images/whyalla-steelworks.jpg",
    alt: "Whyalla Steelworks at golden hour",
  },
  {
    title: "Unique Local Experiences",
    description: "Personally explored places and local moments that take you beyond the conventional route.",
    image: "/images/lochiel-pink-lake-aerial.jpg",
    alt: "Aerial view of Lochiel Pink Lake",
  },
];

export const EXPERIENCE_CATEGORIES = [
  {
    title: "Coastal Experiences",
    description:
      "Walk the Port Lincoln foreshore, discover the oyster waters of Coffin Bay and take in the remarkable Eyre Peninsula coastline.",
    days: "Days 2 & 3",
    image: "/images/eyre-coastline-1.jpg",
    alt: "Eyre Peninsula coastline meeting the Southern Ocean",
    gallery: ["/images/port-lincoln-foreshore.jpg", "/images/coffin-bay-oysters.jpg", "/images/hummock-hill.jpg"],
  },
  {
    title: "Food and Wine",
    description:
      "From Seven Hills Cellar and Boston Bay Winery to HQ Restaurant, local bakeries and fresh Coffin Bay oysters.",
    days: "Days 1, 2 & 3",
    image: "/images/boston-bay-vineyard.jpg",
    alt: "Vineyard rows overlooking Boston Bay",
    gallery: ["/images/sevenhill-vineyard.jpg", "/images/hq-restaurant.jpg", "/images/picnic-vineyard.jpg"],
  },
  {
    title: "Art and Culture",
    description:
      "Cowell Silo Art, the wall murals and iron sculptures of Cleve, and the creative spirit of regional South Australia.",
    days: "Days 2 & 4",
    image: "/images/cowell-silo-art-detail.jpg",
    alt: "Cowell Silo Art mural",
    gallery: ["/images/cleve-mural.jpg", "/images/cleve-silo.jpg", "/images/auburn-history.jpg"],
  },
  {
    title: "Agriculture",
    description:
      "Korinya Farmgate and the broad agricultural landscapes of the Eyre Peninsula heartland.",
    days: "Days 2 & 4",
    image: "/images/korinya-farm.jpg",
    alt: "Korinya Farmgate agricultural experience",
    gallery: ["/images/korinya-livestock.jpg", "/images/clare-valley-landscape.jpg", "/images/bakery-pastry.jpg"],
  },
  {
    title: "Industrial Heritage",
    description:
      "The Iron Knob Museum and a morning tour of Whyalla Steelworks reveal a defining chapter of South Australian history.",
    days: "Days 4 & 5",
    image: "/images/whyalla-steelworks.jpg",
    alt: "Whyalla Steelworks industrial heritage",
    gallery: ["/images/iron-knob-heritage.jpg", "/images/iron-knob-history.jpg", "/images/whyalla-industrial.jpg"],
  },
  {
    title: "Scenic Discovery",
    description:
      "Hummock Hill Lookout, Lochiel Pink Lake and the sweeping country roads between them.",
    days: "Days 4 & 5",
    image: "/images/lochiel-pink-lake-aerial.jpg",
    alt: "Pink salt lake at Lochiel from above",
    gallery: ["/images/hummock-hill-lookout.jpg", "/images/country-road-sunset.jpg", "/images/port-pirie-waterfront.jpg"],
  },
];

export const GALLERY = [
  { src: "/images/eyre-waves.jpg", title: "The Eyre Peninsula Coast", category: "Coastal South Australia", day: "The Five-Day Journey", wide: true },
  { src: "/images/clare-valley-vineyards.jpg", title: "Clare Valley Vineyards", category: "Landscapes", day: "Day 1" },
  { src: "/images/martindale-hall.jpg", title: "Martindale Hall", category: "Art and Heritage", day: "Day 1" },
  { src: "/images/coffin-bay-oyster-tasting.jpg", title: "Coffin Bay Oysters", category: "Food and Wine", day: "Day 3" },
  { src: "/images/cowell-silo-art.jpg", title: "Cowell Silo Art", category: "Art and Heritage", day: "Day 2" },
  { src: "/images/port-lincoln-bay.jpg", title: "Port Lincoln & Boston Bay", category: "Coastal South Australia", day: "Days 2–3", wide: true },
  { src: "/images/picnic-vineyard.jpg", title: "A Regional Lunch Setting", category: "Food and Wine", day: "Day 1" },
  { src: "/images/korinya-farmgate.jpg", title: "Korinya Farmgate", category: "Regional Experiences", day: "Day 2" },
  { src: "/images/cleve-mural-2.jpg", title: "Cleve Main Street Mural", category: "Art and Heritage", day: "Day 4" },
  { src: "/images/lochiel-pink-lake-aerial.jpg", title: "Lochiel Pink Lake", category: "Landscapes", day: "Day 5" },
  { src: "/images/boston-bay-winery.jpg", title: "Boston Bay Winery", category: "Food and Wine", day: "Day 3" },
  { src: "/images/hummock-hill.jpg", title: "Hummock Hill Lookout", category: "Landscapes", day: "Day 4" },
  { src: "/images/outback-road.jpg", title: "Country Roads of South Australia", category: "Landscapes", day: "The Five-Day Journey" },
  { src: "/images/seafood-platter.jpg", title: "Coastal Seafood", category: "Food and Wine", day: "Day 3" },
  { src: "/images/whyalla-steelworks.jpg", title: "Whyalla Industrial Heritage", category: "Regional Experiences", day: "Days 4–5", wide: true },
  { src: "/images/auburn.jpg", title: "Historic Auburn", category: "Regional Experiences", day: "Day 1" },
  { src: "/images/coffin-bay-oysters.jpg", title: "Oyster Beds at Coffin Bay", category: "Coastal South Australia", day: "Day 3" },
  { src: "/images/adelaide.jpg", title: "Return to Adelaide", category: "The Five-Day Journey", day: "Day 5" },
];

export const GALLERY_CATEGORIES = [
  "All",
  "Landscapes",
  "Coastal South Australia",
  "Food and Wine",
  "Art and Heritage",
  "Regional Experiences",
  "The Five-Day Journey",
];

export const FAQS = [
  {
    q: "How long is the touring experience?",
    a: "The planned journey is five days and four nights.",
  },
  {
    q: "Where does the tour begin?",
    a: "The journey departs from Adelaide, South Australia.",
  },
  {
    q: "Where does the tour finish?",
    a: "The planned return to Adelaide is approximately 6 PM on Friday.",
  },
  {
    q: "Which destinations are included?",
    a: "The journey includes destinations throughout the Clare Valley, Port Augusta and Eyre Peninsula, including Port Lincoln, Coffin Bay and Whyalla.",
  },
  {
    q: "Is accommodation included?",
    a: "The itinerary currently identifies accommodation in Port Augusta and a two-night stay at Marina Hotel, Port Lincoln Apartments. Final accommodation arrangements and inclusions should be confirmed with the operator.",
  },
  {
    q: "Are meals included?",
    a: "The itinerary identifies a number of planned dining and meal stops. Please enquire for confirmation of the final meal inclusions.",
  },
  {
    q: "Can I find out the tour dates?",
    a: "Please contact us to enquire about available departure dates.",
  },
  {
    q: "How can I register my interest?",
    a: "Submit an enquiry through the website's enquiry form.",
  },
];

export const VIDEOS = {
  hero: { src: "/video/hero.mp4", poster: "/video/hero-poster.jpg" },
  destinations: { src: "/video/destinations.mp4", poster: "/video/destinations-poster.jpg" },
  flavours: { src: "/video/flavours.mp4", poster: "/video/flavours-poster.jpg" },
  stories: { src: "/video/stories.mp4", poster: "/video/stories-poster.jpg" },
};
