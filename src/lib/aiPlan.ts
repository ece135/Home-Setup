
import type { Home } from "../types";
import { generatePlan } from "./plan";
import type { NeedDraft } from "./plan";
import { fitToBudget } from "./budgetFit";

const TIMEOUT_MS = 30000;

interface AIItem {
  name: unknown;
  room: unknown;
  priority: unknown;
  estimatedCost: unknown;
  reason: unknown;
  searchTerm: unknown;
}

function normalizeName(name: string): string {
  return name.toLowerCase().replace(/\s+x\d+$/i, "").trim();
}

async function fetchExtras(
  home: Home,
  base: NeedDraft[]
): Promise<NeedDraft[]> {
  const rawBaseUrl =
    process.env.EXPO_PUBLIC_API_URL ||
    "https://home-setup-api.vercel.app";

  const baseUrl = rawBaseUrl.trim().replace(/\/+$/, "");
  const fullUrl = `${baseUrl}/api/plan`;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), TIMEOUT_MS);

  let response: Response;

  try {
    response = await fetch(fullUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        home: {
          type: home.type,
          furnishing: home.furnishing,
          peopleCount: home.peopleCount,
          bedrooms: home.bedrooms,
          livingRooms: home.livingRooms,
          budget: home.budget,
          style: home.style,
          worksFromHome: home.worksFromHome,
          hasPet: home.hasPet,
          hasGarden: home.hasGarden,
          hasBalcony: home.hasBalcony,
          ownedItems: home.ownedItems,
        },
        existingItems: base.map((need) => need.name),
      }),
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timeout);
  }

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`HTTP ${response.status}: ${errorText}`);
  }

  const data = (await response.json()) as {
    items?: AIItem[];
  };

  if (!Array.isArray(data.items)) {
    throw new Error("Invalid AI response.");
  }

  const taken = new Set(
    base.map((need) => normalizeName(need.name))
  );

  const extras: NeedDraft[] = [];

  for (const item of data.items) {
    if (
      typeof item.name !== "string" ||
      typeof item.room !== "string"
    ) {
      console.warn("AI item has invalid name or room:", item);
      continue;
    }

    if (
      typeof item.searchTerm !== "string" ||
      !item.searchTerm.trim()
    ) {
      console.warn(
        "AI item skipped because searchTerm is missing:",
        item.name
      );
      continue;
    }

    const name = item.name.trim();
    const searchTerm = item.searchTerm.trim();

    if (!name) continue;

    const priority = Number(item.priority);
    const cost = Number(item.estimatedCost);

    if (
      !Number.isInteger(priority) ||
      priority < 2 ||
      priority > 4
    ) {
      continue;
    }

    if (!Number.isFinite(cost) || cost <= 0) {
      continue;
    }

    const normalizedName = normalizeName(name);

    if (taken.has(normalizedName)) {
      continue;
    }

    taken.add(normalizedName);

    const draft: NeedDraft = {
      name,
      searchTerm,
      room: item.room.trim() || "General",
      priority: priority as 2 | 3 | 4,
      estimatedCost: cost,
      status: "planned",
      source: "ai",
    };

    if (
      typeof item.reason === "string" &&
      item.reason.trim()
    ) {
      draft.reason = item.reason.trim();
    }

    console.log("AI API ITEM:", item);
    console.log("DRAFT BEFORE SAVE:", draft);

    extras.push(draft);
  }

  return extras;
}

export async function generateAIPlan(
  home: Home
): Promise<NeedDraft[]> {
  const base = generatePlan(home);

  try {
    const extras = await fetchExtras(home, base);
    const combined = [...base, ...extras];

    return fitToBudget(combined, home.budget).drafts;
  } catch (error) {
    console.error(
      "AI suggestions failed, using the template plan:",
      error
    );

    return fitToBudget(base, home.budget).drafts;
  }
}
