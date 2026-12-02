import { HomeType } from "../types";
export interface TemplateOption {
  label: string;
  cost: number;
}
export interface TemplateItem {
  name: string;
  room: string;
  extraRooms?: number;
  priority: 1 | 2 | 3 | 4;
  cost: number;
  ownedKey?: string;
  coveredByFurnished?: boolean;
  onlyForTypes?: HomeType[];
  skipForTypes?: HomeType[];
  scale?: "person" | "bedroom" | "room" | "singleBed" | "doubleBed" | "bed";
  workBoost?: boolean;
  options?: TemplateOption[];
  onlyIf?: {
    worksFromHome?: boolean;
    hasPet?: boolean;
    hasGarden?: boolean;
    hasBalcony?: boolean;
    minPeople?: number;
  };
  onlyIfAny?: { hasGarden?: boolean; hasBalcony?: boolean };
  quantityEditable?: boolean;
}

export const BASE_TEMPLATE: TemplateItem[] = [
  { name: "Single bed and mattress", room: "Bedroom", priority: 1, cost: 22000, ownedKey: "mattress", coveredByFurnished: true, scale: "singleBed", quantityEditable: true,},
  { name: "Double bed and mattress", room: "Bedroom", priority: 1, cost: 40000, ownedKey: "mattress", coveredByFurnished: true, scale: "doubleBed", quantityEditable: true,},
  { name: "Bedding set", room: "Bedroom", priority: 1, cost: 1500, ownedKey: "bedding", scale: "bed", quantityEditable: true, },
  { name: "Wardrobe", room: "Bedroom", priority: 2, cost: 10000, ownedKey: "wardrobe", coveredByFurnished: true, scale: "person", quantityEditable: true,},
  { name: "Curtains", room: "Bedroom", priority: 2, cost: 2000, scale: "room", extraRooms:1, quantityEditable: true, },
  { name: "Bedside lamp", room: "Bedroom", priority: 3, cost: 1000, scale: "bedroom", quantityEditable: true, },
  { name: "Rug", room: "Bedroom", priority: 4, cost: 1500, scale: "room", extraRooms:2, quantityEditable: true, },
  { name: "Pillow", room:"Bedroom", priority:1, cost:430, scale:"person", quantityEditable:true,},

  { name: "Refrigerator", room: "Kitchen", priority: 1, cost: 35000, ownedKey: "fridge", coveredByFurnished: true },
  { name: "Oven", room: "Kitchen", priority: 2, cost: 8000, ownedKey: "oven", coveredByFurnished: true },
  { name: "Kitchenware set", room: "Kitchen", priority: 1, cost: 15000, ownedKey: "kitchenware" },
  { name: "Kettle", room: "Kitchen", priority: 3, cost: 700 },
  { name: "Dining table and chairs", room: "Kitchen", priority: 2, cost: 13000, skipForTypes: ["studio"] },
  { name: "Folding table and chairs", room: "Kitchen", priority: 2, cost: 4000, onlyForTypes: ["studio"] },
  { name: "Microwave", room: "Kitchen", priority: 3, cost: 4000 },
  { name: "Dishwasher", room: "Kitchen", priority: 2, cost: 25000, ownedKey: "dishwasher", coveredByFurnished: true},

  { name: "Sofa", room: "Living room", priority: 2, cost: 15000, ownedKey: "sofa", coveredByFurnished: true, options: [{ label: "single", cost: 12000 }, { label: "set", cost: 55000 }] },
  { name: "Television", room: "Living room", priority: 3, cost: 12000, ownedKey: "Television" },
  { name: "TV unit", room: "Living room", priority: 3, cost: 8000 },
  { name: "Coffee table", room: "Living room", priority: 4, cost: 3000, skipForTypes: ["studio"] },
  { name: "Storage shelves", room: "Living room", priority: 3, cost: 1500, onlyForTypes: ["studio"] },

  { name: "Washing machine", room: "Bathroom", priority: 1, cost: 28000, ownedKey: "washing machine", coveredByFurnished: true },
  { name: "Towels", room: "Bathroom", priority: 1, cost: 300, scale: "person", quantityEditable: true, },
  { name: "Bath mat", room: "Bathroom", priority: 2, cost: 700 },
  { name: "Laundry basket", room: "Bathroom", priority: 3, cost: 500 },

  { name: "Cleaning supplies", room: "General", priority: 1, cost: 800 },
  { name: "Light bulbs", room: "General", priority: 1, cost: 600, scale: "room", extraRooms:3, quantityEditable: true, },
  { name: "Trash bins", room: "General", priority: 2, cost: 500 },
  { name: "Vacuum cleaner", room: "General", priority: 2, cost: 4000 },
  { name: "Iron", room: "General", priority: 3, cost: 4000 },
  { name: "Ironing board", room: "General", priority: 4, cost: 2000 },
  { name: "tool kit", room: "General", priority: 3, cost: 2500 },
  { name: "ladder", room: "General", priority: 4, cost: 2000 },


  { name: "Desk", room: "Workspace", priority: 3, cost: 2500, ownedKey: "desk", workBoost: true },
  { name: "Office chair", room: "Workspace", priority: 3, cost: 4500, workBoost: true, onlyIf: { worksFromHome: true } },

  { name: "Outdoor table and chairs", room: "Outdoor", priority: 4, cost: 5000, onlyIfAny: { hasGarden: true , hasBalcony: true } },
  { name: "Plant pots", room: "Outdoor", priority: 4, cost: 800, onlyIfAny: { hasGarden: true, hasBalcony: true } },
  { name: "Garden hose and tools", room: "Outdoor", priority: 2, cost: 2000, onlyIf: { hasGarden: true } },
  { name: "Swing Bench" , room: "Outdoor", priority: 4, cost: 4200, onlyIf: { hasGarden: true } },

  { name: "Food and water bowls", room: "Pet", priority: 1, cost: 300, onlyIf: { hasPet: true } },
  { name: "Pet bed", room: "Pet", priority: 4, cost: 800, onlyIf: { hasPet: true } },
  { name: "Carrier", room: "Pet", priority: 4, cost: 900, onlyIf: { hasPet: true } },
  { name: "Pet toys", room: "Pet", priority: 4, cost: 400, onlyIf: { hasPet: true } },
  { name: "Lint roller", room: "Pet", priority: 4, cost: 300, onlyIf: { hasPet: true } },
];



