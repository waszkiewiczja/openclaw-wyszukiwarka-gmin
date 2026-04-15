import type { SearchResult } from "./types.js";
import { VOIVODESHIPS, DISTRICTS, MUNICIPALITIES } from "./dataset.js";

const voivodeshipsMap = new Map(VOIVODESHIPS.map((v) => [v.id, v]));
const districtsMap = new Map(DISTRICTS.map((d) => [d.id, d]));

function normalize(str: string): string {
  return str
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\u0142/g, "l")
    .replace(/\u0141/g, "l");
}

export function search(query: string, limit: number): SearchResult[] {
  const normalizedQuery = normalize(query);

  if (normalizedQuery.length < 2) {
    return [];
  }

  const results: SearchResult[] = [];

  for (const mun of MUNICIPALITIES) {
    if (normalize(mun.name).includes(normalizedQuery)) {
      const district = districtsMap.get(mun.parent_id);
      const voivodeship = district
        ? voivodeshipsMap.get(district.parent_id)
        : undefined;

      results.push({
        type: "gmina",
        name: mun.name,
        district: district ? district.name : "—",
        voivodeship: voivodeship ? voivodeship.name : "—",
      });
    }

    if (results.length >= limit) break;
  }

  for (const dist of DISTRICTS) {
    if (normalize(dist.name).includes(normalizedQuery)) {
      const voivodeship = voivodeshipsMap.get(dist.parent_id);

      results.push({
        type: "powiat",
        name: dist.name,
        district: dist.name,
        voivodeship: voivodeship ? voivodeship.name : "—",
      });
    }

    if (results.length >= limit) break;
  }

  return results.slice(0, limit);
}

export function listVoivodeships(): Array<{ id: string; name: string }> {
  return VOIVODESHIPS.map((v) => ({ id: v.id, name: v.name }));
}
