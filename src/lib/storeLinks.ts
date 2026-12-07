import { Linking } from "react-native";

export interface Store {
  id: string;
  label: string;
  searchUrl: (query: string) => string;
}

export const STORES: Store[] = [
  {
    id: "trendyol",
    label: "Trendyol",
    searchUrl: (q) => `https://www.trendyol.com/sr?q=${q}`,
  },
  {
    id: "hepsiburada",
    label: "Hepsiburada",
    searchUrl: (q) => `https://www.hepsiburada.com/ara?q=${q}`,
  },
  {
    id: "ikea",
    label: "IKEA",
    searchUrl: (q) => `https://www.ikea.com.tr/arama?k=${q}`,
    },
  {
    id: "englishhome",
    label: "English Home",
    searchUrl: (q) => `https://www.englishhome.com/Arama?1&kelime=${q}&personaclick_search_query=${q}&personaclick_input_query=${q}`,
  },
  {
    id: "arcelik",
    label: "Arçelik",
    searchUrl: (q) => `https://www.arcelik.com.tr/search?text=${q}`,
  },
  {
    id: "beko",
    label: "Beko",
    searchUrl: (q) => `https://www.beko.com.tr/search?text=${q}`,
  },
  {
    id: "bosch",
    label: "Bosch",
    searchUrl: (q) => `https://www.bosch-home.com.tr/tr/search?term=${q}&empathyOrigin=search_box&tab=shop`,
  },

  {
    id: "mediamarkt",
    label: "Media Markt",
    searchUrl: (q) => `https://www.mediamarkt.com.tr/tr/search.html?query=${q}&searchFeatures%5B0%5D%5Bname%5D=suggest&searchFeatures%5B0%5D%5Bvalue%5D=1`,
  },
  {
    id: "teknosa",
    label: "Teknosa",
    searchUrl: (q) => `https://www.teknosa.com/arama/?s=${q}`,
  },
  {
    id: "koctas",
    label: "Koçtaş",
    searchUrl: (q) => `https://www.koctas.com.tr/search?q=${q}&sp=${q}`,
  },
];

export function openStore(store: Store, searchTerm: string) {
  const term = searchTerm.trim();

  if (!term) {
    console.warn("search term is empty!");
    return;
  }

  const url = store.searchUrl(encodeURIComponent(term));

  console.log("Search term:", term);
  console.log("URL:", url);

  Linking.openURL(url).catch((error) => {
    console.error("Store couldn't open:", error);
  });
}


type StoreRule = {
  keywords: string[];
  stores: string[];
};

const STORE_RULES: StoreRule[] = [
  {
    keywords: [
      "towel",
      "bedding",
      "pillow",
      "rug",
      "bath mat",
      "basket",
      "ironing board",
    ],
    stores: [
      "englishhome",
      "ikea",
      "trendyol",
      "hepsiburada",
      "koctas",
    ],
  },
  {
    keywords: [
      "sofa",
      "curtain",
      "bed and mattress",
      "wardrobe",
      "desk",
      "table",
      "trash",
      "dining table",
      "chair",
      "tv stand",
      "shelf",
      "wardrobe",
      "bookcase",
      "shoe rack",
      "mirror",
      "lamp",
      "bulb",
      "tv unit",
      "plant",
      "swing",
      "ladder",
      "storage shelves"

    ],
    stores: [
      "ikea",
      "trendyol",
      "hepsiburada",
      "koctas",
    ],
  },
  {
    keywords: [
      "desk organizer",
      "desk organiser",
      "cable organizer",
      "cable management",
      "laptop stand",
      "monitor stand",
      "wrist rest",
      "masa düzenleyici",
      "kablo düzenleyici",
      "laptop yükseltici",
      "monitör standı",
      "bilek desteği",
    ],
    stores: ["ikea", "trendyol", "hepsiburada"],
  },
  {
    keywords: [
      "ergonomic cushion",
      "seat cushion",
      "lumbar cushion",
      "ortopedik minder",
      "sandalye minderi",
      "bel minderi",
    ],
    stores: ["englishhome", "ikea", "trendyol", "hepsiburada"],
  },
  {
    keywords: ["kitchenware", "mutfak eşyası", "mutfak gereci"],
    stores: ["trendyol", "hepsiburada", "englishhome", "koctas"],
  },
  {
    keywords: [
      "refrigerator",
      "fridge",
      "washing machine",
      "dishwasher",
      "oven",
      "vacuum",
      "kettle",
      "microwave",
    ],
    stores: [
      "arcelik",
      "beko",
      "bosch",
      "trendyol",
      "hepsiburada",
      "koctas",
    ],
  },
  {
    keywords: [
      "tv",
      "vacuum",
    ],
    stores: [
      "trendyol",
      "hepsiburada",
      "mediamarkt",
      "teknosa",
    ],
  },
  {
    keywords: [
      "food",
      "pet",
      "evcil hayvan",
      "mama kabı",
      "su kabı",
      "tarama tarağı",
      "tüy tarağı",
      "pet brush",
      "grooming brush",
      "garden",
      "tool",
      "carrier",
      "roller",
      "bahçe",
      "alet takımı",
      "taşıma çantası",
      "tüy toplayıcı",
    ],
    stores: ["trendyol", "hepsiburada", "koctas"],
  },
  {
    keywords: ["iron"],
    stores: [
      "trendyol",
      "hepsiburada",
      "koctas",
      "arcelik",
      "beko",
      "englishhome",
    ],
  },
  {
    keywords: [
      "cleaning",
    ],
    stores: [
      "trendyol",
      "hepsiburada",
    ],
  }
];

function keywordMatches(text: string, keyword: string): boolean {
  const escaped = keyword.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`\\b${escaped}s?\\b`).test(text);
}

export function storesFor(name: string, isAI: boolean = false): Store[] {
  const lower = name.toLowerCase();

  let bestRule: { keywords: string[]; stores: string[] } | null = null;
  let bestLength = 0;

  for (const rule of STORE_RULES) {
    for (const keyword of rule.keywords) {
      if (keyword.length > bestLength && keywordMatches(lower, keyword)) {
        bestRule = rule;
        bestLength = keyword.length;
      }
    }
  }

  const ids = bestRule ? bestRule.stores : [];

  const storeIds = ids.length
    ? ids
    : isAI
      ? ["trendyol", "hepsiburada"]
      : STORES.map((s) => s.id);

  return storeIds
    .map((id) => STORES.find((s) => s.id === id))
    .filter((s): s is Store => s !== undefined);
}
