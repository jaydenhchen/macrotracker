import type { Food } from "./types";

// Stations with rotating menus come before the more consistent bars and retail items.
const DAILY_STATIONS: Record<string, readonly string[]> = {
  "hopkins-cafe": ["passport", "sizzle", "root", "nest", "soup"],
  "nolans-on-33rd": ["byob", "nourish", "flattop", "soup"],
  "peabody-institute": ["byo", "chef's table", "carvery", "root", "sizzle", "soup"],
};

export function dailyMenuPriority(food: Food): number {
  const stations = DAILY_STATIONS[food.locationId];
  const station = food.stationName?.trim().toLowerCase();
  if (!stations || !station) return 2;
  const index = stations.indexOf(station);
  return index === 0 ? 0 : index > 0 ? 1 : 2;
}
