export const stationeryActivities = [
  { id: "writing", title: "Write & Journal", detail: "Pens, pencils and notebooks", match: /\b(pens?|pencils?|notebooks?|journals?|writing|diar(?:y|ies))\b/i },
  { id: "drawing", title: "Draw & Colour", detail: "Markers, crayons and sketchbooks", match: /\b(markers?|crayons?|sketchbooks?|drawing|colou?ring|highlighters?)\b/i },
  { id: "school", title: "Pack for School", detail: "Kits and pencil-case essentials", match: /\b(kits?|stationery sets?|pencil cases?|sharpeners?|erasers?|rulers?)\b/i },
  { id: "desk", title: "Style Your Desk", detail: "Mirrors and desk accessories", match: /\b(mirrors?|desk|organi[sz]ers?|pen holders?)\b/i },
] as const;

export type StationeryActivity = (typeof stationeryActivities)[number];

export function matchesStationeryActivity(
  product: { name: string; category?: string | null; available: boolean },
  activity: StationeryActivity,
) {
  return product.available && activity.match.test(`${product.name} ${product.category ?? ""}`);
}
