import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import {
  extractSeriesName,
  cleanSeriesName,
  detectGenre,
  extractReleaseDate,
  normalizeTmdbResult,
  coerceCachedMeta,
} from './helpers.mjs';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const csvPath = path.join(__dirname, '..', 'Copy of Untitled spreadsheet - Sheet1.csv');
const outputPath = path.join(__dirname, '..', 'src', 'data', 'videos.ts');

const csvContent = fs.readFileSync(csvPath, 'utf-8');
const lines = csvContent.split('\n').filter(line => line.trim());

const colors = ['bg-[#90f1ef]', 'bg-[#ff70a6]', 'bg-[#ffde00]', 'bg-[#cdb4db]', 'bg-[#a2d2ff]', 'bg-[#bde0fe]', 'bg-[#ffafcc]', 'bg-[#ffc8dd]'];

// === TMDB CONFIGURATION ===
// Replace with your actual TMDB API key from https://www.themoviedb.org/settings/api
const TMDB_API_KEY = process.env.TMDB_API_KEY || '';
const SKIP_TMDB_FETCH = process.env.SKIP_TMDB_FETCH === 'true';
const TMDB_CACHE_PATH = path.join(__dirname, '..', 'tmdb-cache.json');
const TMDB_TIMEOUT_MS = 2500;

// Load cached TMDB results
let tmdbCache = {};
try {
  tmdbCache = JSON.parse(fs.readFileSync(TMDB_CACHE_PATH, 'utf-8'));
} catch (e) {
  tmdbCache = {};
}

function saveTmdbCache() {
  fs.writeFileSync(TMDB_CACHE_PATH, JSON.stringify(tmdbCache, null, 2));
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}



async function fetchTMDBMeta(title, genre) {
  const cacheKey = `${title}|${genre}`;
  if (tmdbCache[cacheKey] && typeof tmdbCache[cacheKey] !== 'string') {
    return tmdbCache[cacheKey];
  }
  if (typeof tmdbCache[cacheKey] === 'string') {
    return coerceCachedMeta(tmdbCache[cacheKey], title);
  }

  const cachedByTitle = Object.entries(tmdbCache).find(([key]) => key.startsWith(`${title}|`))?.[1];
  if (cachedByTitle) {
    return coerceCachedMeta(cachedByTitle, title);
  }

  if (!TMDB_API_KEY || SKIP_TMDB_FETCH) return null;

  try {
    // Determine search type based on genre
    const searchType = genre === 'Movies' ? 'movie' : 'tv';
    const url = `https://api.themoviedb.org/3/search/${searchType}?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(title)}&page=1`;
    const res = await fetch(url, { signal: AbortSignal.timeout(TMDB_TIMEOUT_MS) });
    if (!res.ok) {
      console.log(`  TMDB search failed for "${title}": ${res.status}`);
      return null;
    }
    const data = await res.json();
    if (data.results && data.results.length > 0) {
      const meta = normalizeTmdbResult(data.results[0], title);
      tmdbCache[cacheKey] = meta;
      return meta;
    }
    // Fallback: try multi-search if tv/movie search yields nothing
    if (searchType !== 'multi') {
      const multiUrl = `https://api.themoviedb.org/3/search/multi?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(title)}&page=1`;
        const multiRes = await fetch(multiUrl, { signal: AbortSignal.timeout(TMDB_TIMEOUT_MS) });
      if (multiRes.ok) {
        const multiData = await multiRes.json();
        if (multiData.results && multiData.results.length > 0) {
          const meta = normalizeTmdbResult(multiData.results[0], title);
          tmdbCache[cacheKey] = meta;
          return meta;
        }
      }
    }
  } catch (err) {
    console.log(`  TMDB error for "${title}": ${err.message}`);
  }
  return null;
}



// Parse CSV lines
const videos = [];
for (let i = 1; i < lines.length; i++) {
  const line = lines[i].trim();
  if (!line) continue;
  const parts = line.split(',');
  if (parts.length < 4) continue;
  const name = parts[0].trim();
  const type = parts[1].trim();
  const url = parts[2].trim();
  const fileId = parts[3].trim();
  if (/what\s+if\s+a\s+girl\s+joined\s+sasta\s+men\s+of\s+culture\s+part\s+1/i.test(name)) continue;
  if (!fileId || type === 'Folder' || type.startsWith('audio/') || /\.(flac|mp3|m4a|aac|wav|ogg|srt|sub|vtt|zip|rar|7z)$/i.test(name)) continue;
  videos.push({ id: fileId, type: 'file', title: name, url, color: colors[videos.length % colors.length], poster: null });
}









// Filter out junk files (covers, promos, images)
const JUNK_PATTERNS = /promo|cover|\.jpg|\.png|\.jpeg|\.gif|costumes of|enter\s+\w+$|labrinth|set tour|zendaya|interlude|recap|s02e08 - promo|s02e03 - promo|s02e06 - promo|s02e07 - promo|s02e05 - promo|s02e04 - promo/i;
const cleanVideos = videos.filter(v => !JUNK_PATTERNS.test(v.title));

// Group videos by extracted series name
const seriesGroups = new Map();

for (const video of cleanVideos) {
  const rawName = extractSeriesName(video.title);
  const cleanName = cleanSeriesName(rawName);

  if (!seriesGroups.has(cleanName)) {
    seriesGroups.set(cleanName, []);
  }
  seriesGroups.get(cleanName).push(video);
}

// Merge series by keyword: if a series title contains a known keyword,
// merge it into the main series for that keyword
const mergeRules = [
  { pattern: /\beuphoria\b/, target: 'Euphoria' },
  { pattern: /\bdaredevil\b/, target: 'Daredevil Born Again' },
  { pattern: /\binvincible\b/, target: 'Invincible' },
  { pattern: /\bthe boys\b/, target: 'The Boys' },
  { pattern: /\b56 days\b/, target: '56 Days' },
  { pattern: /^from(?:\s|$)|\bfrom\.s\d+/i, target: 'From' },
  { pattern: /\bgame of thrones\b/, target: 'Game Of Thrones' },
  { pattern: /\bwonder man\b/, target: 'Wonder Man' },
  { pattern: /\ba knight of\b/, target: 'A Knight Of The Seven Kingdoms' },
  { pattern: /\ball of us are dead\b/, target: 'All Of Us Are Dead' },
  { pattern: /\bvincenzo\b/, target: 'Vincenzo' },
  { pattern: /\byoung sherlock\b/, target: 'Young Sherlock' },
  { pattern: /\bjujutsu kaisen\b/, target: 'Jujutsu Kaisen' },
  { pattern: /\bone piece\b/, target: 'One Piece' },
  { pattern: /\borb on\b/, target: 'Orb On The Movements Of The Earth' },
  { pattern: /\bviolet evergarden\b/, target: 'Violet Evergarden' },
  { pattern: /\bthe fragrant flower\b/, target: 'The Fragrant Flower Blooms With Dignity' },
  { pattern: /\bdeadman wonderland\b/, target: 'Deadman Wonderland' },
  { pattern: /\boverflow\b/, target: 'Overflow Uncensored' },
  { pattern: /\bshobitch\b/, target: 'My Girlfriend Is Shobitch' },
  { pattern: /\badam\b/, target: "Adam's Sweet Agony" },
  { pattern: /\bdomestic girlfriend\b/, target: 'Domestic Girlfriend' },
  { pattern: /\bmore than a married\b/, target: 'More Than A Married Couple But Not Lovers' },
];

const mergedGroups = new Map();
for (const [name, episodes] of seriesGroups) {
  const lower = name.toLowerCase();
  let targetName = name;
  for (const rule of mergeRules) {
    if (rule.pattern.test(lower)) {
      targetName = rule.target;
      break;
    }
  }
  if (!mergedGroups.has(targetName)) {
    mergedGroups.set(targetName, []);
  }
  mergedGroups.get(targetName).push(...episodes);
}

// Also merge by normalized name similarity for remaining series
const entries = Array.from(mergedGroups.entries());
const normalizedGroups = new Map();
for (const [name, episodes] of entries) {
  const normalized = name.toLowerCase().replace(/[^a-z0-9]/g, '');
  let found = false;
  for (const [existingNorm, existingName] of normalizedGroups) {
    if (normalized === existingNorm || (normalized.includes(existingNorm) && existingNorm.length > 6) || (existingNorm.includes(normalized) && normalized.length > 6)) {
      const existing = mergedGroups.get(existingName) || [];
      mergedGroups.set(existingName, [...existing, ...episodes]);
      mergedGroups.delete(name);
      found = true;
      break;
    }
  }
  if (!found) {
    normalizedGroups.set(normalized, name);
  }
}

// Build series objects with genre
let idx = 0;
const allSeries = [];

// We need to fetch posters async
const mergedEntries = Array.from(mergedGroups.entries());
for (const [name, episodes] of mergedEntries) {
  const genre = detectGenre(name, episodes);

  // Fetch TMDB poster (with delay to respect rate limits)
  let tmdb = null;
  if (TMDB_API_KEY) {
    tmdb = coerceCachedMeta(await fetchTMDBMeta(name, genre), name);
    if (tmdb?.poster) {
      console.log(`  TMDB metadata found: "${name}"`);
    } else {
      console.log(`  No TMDB metadata: "${name}"`);
    }
    await sleep(75);
  }

  const series = {
    id: `series-${name.toLowerCase().replace(/\s+/g, '-')}`,
    type: 'folder',
    title: name,
    displayTitle: tmdb?.tmdbTitle || name,
    color: colors[idx % colors.length],
    genre,
    poster: tmdb?.poster || null,
    backdrop: tmdb?.backdrop || null,
    overview: tmdb?.overview || '',
    releaseDate: tmdb?.releaseDate || extractReleaseDate(name, episodes),
    rating: tmdb?.rating || null,
    episodes
  };

  // Sort episodes
  series.episodes.sort((a, b) => {
    const getEpNum = (t) => {
      const m = t.match(/S(\d+)E(\d+)|S(\d+)\s*E(\d+)|E(\d+)|EP\s*(\d+)|Episode\s*(\d+)/i);
      if (m) {
        const season = parseInt(m[1] || m[3] || 1);
        const ep = parseInt(m[2] || m[4] || m[5] || m[6] || m[7] || m[8] || 0);
        return season * 1000 + ep;
      }
      return 0;
    };
    return getEpNum(a.title) - getEpNum(b.title);
  });

  idx++;

  allSeries.push(series);
}

// Sort series: anime first, then TV, then movies
const genreOrder = { 'Anime': 0, 'TV Series': 1, 'Movies': 2 };
allSeries.sort((a, b) => (genreOrder[a.genre] ?? 3) - (genreOrder[b.genre] ?? 3));

// Build a map from video ID → poster URL via series membership
const videoToPoster = new Map();
for (const series of allSeries) {
  for (const ep of series.episodes) {
    videoToPoster.set(ep.id, {
      poster: series.poster || null,
      backdrop: series.backdrop || null,
      displayTitle: series.displayTitle || series.title,
      overview: series.overview || '',
      releaseDate: series.releaseDate || null,
      rating: series.rating || null,
      genre: series.genre
    });
  }
}

// Augment flat videos with poster
const flatVideos = cleanVideos.map(v => ({
  ...v,
  poster: videoToPoster.get(v.id)?.poster || null,
  backdrop: videoToPoster.get(v.id)?.backdrop || null,
  displayTitle: videoToPoster.get(v.id)?.displayTitle || cleanSeriesName(extractSeriesName(v.title)),
  overview: videoToPoster.get(v.id)?.overview || '',
  releaseDate: videoToPoster.get(v.id)?.releaseDate || extractReleaseDate(cleanSeriesName(extractSeriesName(v.title)), [v]),
  rating: videoToPoster.get(v.id)?.rating || null,
  genre: videoToPoster.get(v.id)?.genre || detectGenre(cleanSeriesName(extractSeriesName(v.title)), [v])
}));

const output = `export interface VideoEntry {
  id: string;
  type: 'file';
  title: string;
  url: string;
  color: string;
  poster: string | null;
  backdrop?: string | null;
  displayTitle?: string;
  overview?: string;
  releaseDate?: string | null;
  rating?: number | null;
  genre?: 'Anime' | 'TV Series' | 'Movies';
}

export interface SeriesEntry {
  id: string;
  type: 'folder';
  title: string;
  color: string;
  genre: 'Anime' | 'TV Series' | 'Movies';
  poster: string | null;
  backdrop?: string | null;
  displayTitle?: string;
  overview?: string;
  releaseDate?: string | null;
  rating?: number | null;
  episodes: VideoEntry[];
}

export const FLAT_VIDEOS: VideoEntry[] = ${JSON.stringify(flatVideos, null, 2)};

export const ALL_SERIES: SeriesEntry[] = ${JSON.stringify(allSeries, null, 2)};

export const GENRES = ['Anime', 'TV Series', 'Movies'] as const;
`;

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, output);

// Save TMDB cache
saveTmdbCache();

console.log(`Generated ${outputPath}`);
console.log(`Videos: ${videos.length}`);
console.log(`Series: ${allSeries.length}`);
if (TMDB_API_KEY) {
  const withPoster = allSeries.filter(s => s.poster).length;
  console.log(`Posters: ${withPoster} / ${allSeries.length}`);
}
console.log('---');
allSeries.forEach(s => console.log(`[${s.genre}] ${s.title} (${s.episodes.length} eps)`));
