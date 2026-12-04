/**
 * Shared season/episode extraction from raw filenames.
 * Used by both the frontend and build scripts.
 */

/** Extract a season label (e.g. "Season 2") from a raw title string. */
export function getSeasonFromTitle(title: string): string {
  const sMatch = title.match(/S(\d+)/i);
  if (sMatch) return `Season ${parseInt(sMatch[1], 10)}`;
  const seasonMatch = title.match(/Season\s*(\d+)/i);
  if (seasonMatch) return `Season ${parseInt(seasonMatch[1], 10)}`;
  return 'Season 1';
}

/** Extract an episode label (e.g. "Episode 5") from a raw title, or null if none found. */
export function getEpisodeFromTitle(title: string): string | null {
  const match = title.match(/S\d+\.?E(\d+)|S\d+\s*E(\d+)|\bE(\d+)\b|EP\s*(\d+)|Episode\s*(\d+)/i);
  const episode = match?.[1] || match?.[2] || match?.[3] || match?.[4] || match?.[5];
  return episode ? `Episode ${parseInt(episode, 10)}` : null;
}

/** Numeric sort key combining season and episode for ordering. */
export function getEpisodeSortKey(title: string): number {
  const m = title.match(/S(\d+)E(\d+)|S(\d+)\s*E(\d+)|E(\d+)|EP\s*(\d+)|Episode\s*(\d+)/i);
  if (m) {
    const season = parseInt(m[1] || m[3] || '1', 10);
    const ep = parseInt(m[2] || m[4] || m[5] || m[6] || m[7] || '0', 10);
    return season * 1000 + ep;
  }
  return 0;
}

/** Extract year from a date string (YYYY-MM-DD or similar). */
export function getReleaseYear(date?: string | null): string | null {
  if (!date) return null;
  const year = date.match(/^\d{4}/)?.[0];
  return year || null;
}

/** Sort season labels numerically. */
export function sortSeasons(seasons: string[]): string[] {
  return [...seasons].sort((a, b) => {
    const numA = parseInt(a.replace(/\D/g, '')) || 0;
    const numB = parseInt(b.replace(/\D/g, '')) || 0;
    return numA - numB;
  });
}
