import type { SearchResult } from "./types.js";

export function formatResultsAsText(
  query: string,
  results: SearchResult[],
): string {
  const lines: string[] = [];

  if (results.length === 0) {
    lines.push(`Brak wyników dla zapytania "${query}".`);
    return lines.join("\n");
  }

  lines.push(
    `Wyniki wyszukiwania "${query}" (${results.length} ${formatResultWord(results.length)}):`,
    "",
  );

  results.forEach((r, i) => {
    lines.push(
      `${i + 1}. [${r.type}] ${r.name} — pow. ${r.district}, woj. ${r.voivodeship}`,
    );
  });

  return lines.join("\n");
}

export function formatVoivodeshipsAsText(
  voivodeships: Array<{ id: string; name: string }>,
): string {
  const lines = [`Województwa w Polsce (${voivodeships.length}):`, ""];

  voivodeships.forEach((v) => {
    lines.push(`[${v.id}] ${v.name}`);
  });

  return lines.join("\n");
}

function formatResultWord(count: number): string {
  if (count === 1) return "wynik";
  if (count >= 2 && count <= 4) return "wyniki";
  return "wyników";
}
