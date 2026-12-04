import type { VideoEntry, SeriesEntry } from './data/videos';

export function formatVideoTitle(raw: string): string {
  return raw
    .replace(/\.(mkv|mp4|avi|mov)$/i, '')
    .replace(/\./g, ' ')
    .replace(/\s+1080p|\s+720p|\s+480p|\s+2160p|\s+4K/gi, '')
    .replace(/\s+BluRay|\s+WEB[-\s]?DL|\s+WEBRip|\s+AMZN|\s+NF|\s+DSNP|\s+CRAV/gi, '')
    .replace(/\s+10Bit|\s+x265|\s+HEVC|\s+H\.264|\s+X264/gi, '')
    .replace(/\s+DDP\d+\.?\d*|\s+AAC\d?\.?\d*|\s+FLAC|\s+DD5\.1/gi, '')
    .replace(/\s+Esubs|\s+Msubs|\s+ESubs/gi, '')
    .replace(/\[.*?\]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function getSeasonFromTitle(title: string): string {
  const sMatch = title.match(/S(\d+)/i);
  if (sMatch) return `Season ${parseInt(sMatch[1], 10)}`;
  const seasonMatch = title.match(/Season\s*(\d+)/i);
  if (seasonMatch) return `Season ${parseInt(seasonMatch[1], 10)}`;
  return 'Season 1';
}

export function getEpisodeFromTitle(title: string): string | null {
  const match = title.match(/S\d+\.?E(\d+)|S\d+\s*E(\d+)|\bE(\d+)\b|EP\s*(\d+)|Episode\s*(\d+)/i);
  const episode = match?.[1] || match?.[2] || match?.[3] || match?.[4] || match?.[5];
  return episode ? `Episode ${parseInt(episode, 10)}` : null;
}

export function getReleaseYear(date?: string | null): string | null {
  if (!date) return null;
  const year = date.match(/^\d{4}/)?.[0];
  return year || null;
}

export function getDisplayTitle(entry: VideoEntry | SeriesEntry): string {
  return entry.displayTitle || ('episodes' in entry ? entry.title : formatVideoTitle(entry.title));
}

export function getSeriesMeta(series: SeriesEntry): string {
  const parts = [
    series.genre,
    getReleaseYear(series.releaseDate),
    `${series.episodes.length} ${series.episodes.length === 1 ? 'episode' : 'episodes'}`
  ].filter(Boolean);
  return parts.join(' | ');
}

export function isMovieSectionItem(series: SeriesEntry): boolean {
  return series.genre !== 'Anime' && series.episodes.length <= 2;
}

export function isAnimeItem(series: SeriesEntry): boolean {
  return series.genre === 'Anime';
}

export function isTvSeriesItem(series: SeriesEntry): boolean {
  return series.genre !== 'Anime' && series.episodes.length > 2;
}

export function isStandaloneMovie(video: VideoEntry): boolean {
  return video.genre === 'Movies';
}

export function getVideoMeta(video: VideoEntry, series?: SeriesEntry | null): string {
  const parts = [
    series && series.episodes.length > 2 ? getSeasonFromTitle(video.title) : video.genre || series?.genre,
    getEpisodeFromTitle(video.title),
    getReleaseYear(video.releaseDate || series?.releaseDate),
    video.rating || series?.rating ? `TMDB ${video.rating || series?.rating}` : null
  ].filter(Boolean);
  return parts.join(' | ');
}

export function getDownloadUrl(id: string): string {
  return `https://drive.google.com/uc?export=download&id=${id}`;
}

export function normalizeSearchText(value: string): string {
  return value
    .toLowerCase()
    .replace(/\bse7en\b/g, 'seven')
    .replace(/\bvi\b/g, '6')
    .replace(/\biv\b/g, '4')
    .replace(/\biii\b/g, '3')
    .replace(/\bii\b/g, '2')
    .replace(/[^a-z0-9]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function getSearchText(entry: VideoEntry | SeriesEntry): string {
  const title = getDisplayTitle(entry);
  const rawTitle = 'episodes' in entry ? entry.title : entry.title;
  const year = getReleaseYear(entry.releaseDate);
  const rating = entry.rating ? `tmdb ${entry.rating}` : '';
  const aliases = title.toLowerCase().includes('se7en') || title.toLowerCase().includes('seven') ? ' seven se7en ' : '';
  return normalizeSearchText(`${title} ${rawTitle} ${entry.genre || ''} ${year || ''} ${rating} ${aliases}`);
}
