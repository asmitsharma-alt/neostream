import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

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
  if (e.code !== 'ENOENT') {
    console.warn(`Warning: Failed to parse TMDB cache at ${TMDB_CACHE_PATH}, starting fresh:`, e.message);
  }
  tmdbCache = {};
}

function saveTmdbCache() {
  fs.writeFileSync(TMDB_CACHE_PATH, JSON.stringify(tmdbCache, null, 2));
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function normalizeTmdbResult(result, fallbackTitle) {
  const releaseDate = result.release_date || result.first_air_date || null;
  return {
    tmdbId: result.id || null,
    tmdbType: result.media_type || (result.title ? 'movie' : 'tv'),
    tmdbTitle: result.title || result.name || fallbackTitle,
    overview: result.overview || '',
    releaseDate,
    rating: typeof result.vote_average === 'number' ? Number(result.vote_average.toFixed(1)) : null,
    poster: result.poster_path ? `https://image.tmdb.org/t/p/w500${result.poster_path}` : null,
    backdrop: result.backdrop_path ? `https://image.tmdb.org/t/p/w1280${result.backdrop_path}` : null
  };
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
    if (err.name === 'TimeoutError' || err.name === 'AbortError') {
      console.warn(`  TMDB timeout for "${title}" (>${TMDB_TIMEOUT_MS}ms)`);
    } else {
      console.error(`  TMDB error for "${title}":`, err.message);
    }
  }
  return null;
}

function coerceCachedMeta(value, fallbackTitle) {
  if (!value) return null;
  if (typeof value === 'string') {
    return {
      tmdbId: null,
      tmdbType: null,
      tmdbTitle: fallbackTitle,
      overview: '',
      releaseDate: null,
      rating: null,
      poster: value,
      backdrop: null
    };
  }
  return value;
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

function extractSeriesName(filename) {
  let base = filename.replace(/\.(mkv|mp4|avi|mov)$/i, '').replace(/[._]/g, ' ');

  // Pattern: Movie Name (YYYY) or Movie Name YYYY
  let m = base.match(/^(.+?)\s+\(?(19\d{2}|20\d{2})\)?/);
  if (m) return m[1].trim();

  // Pattern: Show Name S01E02 ...  or  Show Name S01.E02 ...
  m = base.match(/^(.+?)(?:\s+S\d+\.?E\d+|\s+E\d+|\s+EP\s*\d+|\s+Episode\s*\d+)/i);
  if (m) return m[1].trim();

  // Pattern: Show Name _ S1E2 ...
  m = base.match(/^(.+?)\s*[_-]\s*S\d*E\d+/i);
  if (m) return m[1].trim();

  return base.trim();
}

function cleanSeriesName(raw) {
  // Fix specific known messy names
  const fixes = {
    'DO5AC9~1': 'Domestic Girlfriend',
    'What IF A Girl Joined Sasta Men Of Culture Part 1': 'Sasta Men of Culture',
    'heavenknowswhat': 'Heaven Knows What',
    'White Nights Drama Full Movie': 'White Nights',
  };
  if (fixes[raw]) return fixes[raw];

  let clean = raw;

  // Strip common quality/audio/release markers from anywhere
  const junkPatterns = [
    /\b(1080p|720p|480p|2160p|4K)\b/gi,
    /\b(BluRay|WEB[-\s]?DL|WEBRip|AMZN|NF|DSNP|CRAV|Hulu)\b/gi,
    /\b(10Bit|x265|HEVC|H\.264|AV1|X264)\b/gi,
    /\b(English|Japanese|Hindi|Korean|Multi|Dual\s+Audio)\b/gi,
    /\b(DDP\d+\.?\d*|AAC\d?\.?\d*|FLAC|DD5\.1|DD\+\s*\d\.\d|Atmos)\b/gi,
    /\b(Esubs|Msubs|ESubs|SSubs|Subbed)\b/gi,
    /\b(MoviesMod|MoviesVerse|MoviesVerse\.Org|4kHdHub|4kHDHub|NOGRP|NTb|LUMiX|PSA|VXT|YTS|RARBG|3XO)\b/gi,
    /\[.*?\]/g,
    /\(.*?\)/g,
    /\b(Extended\s+Cut|Repack|Remastered|Uncensored|Director\'s\s+Cut|IMAX)\b/gi,
    /\b(Dub|Dubbed|Eng\s+Dub|Eng\s+Sub|Hindi\s+Audio|Audio)\b/gi,
    /\b(Srt|Srt-En|Srt-Eng|Eng-En)\b/gi,
  ];

  for (const p of junkPatterns) {
    clean = clean.replace(p, '');
  }

  clean = clean
    .replace(/\s+/g, ' ')
    .replace(/\s+-\s+-\s+/g, ' - ')
    .replace(/^\s*-\s*|\s*-\s*$/g, '')
    .trim();

  // Title case, keep known acronyms
  clean = clean.replace(/\w\S*/g, txt => {
    const lower = txt.toLowerCase();
    const keepUpper = ['ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii', 'ix', 'x', 'dc', 'of', 'the', 'and', 'a', 'an', 'in', 'on', 'at', 'to', 'for', 'with', 'from', 'by'];
    if (keepUpper.includes(lower) && txt !== txt.toUpperCase()) return txt.toLowerCase();
    return txt.charAt(0).toUpperCase() + txt.slice(1).toLowerCase();
  });

  // Fix common title case issues
  clean = clean.replace(/^\w/, c => c.toUpperCase());
  clean = clean.replace(/\s+\w/g, c => c.toUpperCase());
  clean = clean.replace(/^White Nights Drama Full Movie$/i, 'White Nights');

  return clean;
}

function detectGenre(seriesTitle, episodes) {
  const title = seriesTitle.toLowerCase();
  const sample = (episodes[0]?.title || '').toLowerCase();

  // Known anime list
  const animeShows = [
    'overflow', 'my girlfriend is shobitch', "adam's sweet agony", 'domestic girlfriend',
    'more than a married couple but not lovers', 'one piece', 'orb on the movements of the earth',
    'violet evergarden', 'the fragrant flower blooms with dignity', 'deadman wonderland',
    'jujutsu kaisen', 'demon slayer', 'death note', 'future diary', 'one punch man',
    'dr stone', 'dragon ball', 'horimiya', 'solo leveling', 'attack on titan',
    'chainsaw man', 'death parade', 'vinland saga', 'hellsing', 'ponyo',
    'tokyo godfathers', 'the wind rises', 'whisper of the heart', 'colorful',
    'only yesterday', 'ninja scroll', 'perfect blue', 'millenium actress',
    'the boy the mole the fox and the horse', 'grave of the fireflies',
    'your name', 'spirited away', 'howl', 'totoro'
  ];

  // Known TV series
  const tvShows = [
    'daredevil', 'that 70s show', 'game of thrones', 'the boys', 'invincible',
    'euphoria', 'from', 'young sherlock', '56 days', 'prison break',
    'heroes', 'the sopranos', 'ahsoka',
    'breaking bad'
  ];

  // Check by show name
  for (const a of animeShows) {
    if (title.includes(a) || sample.includes(a)) return 'Anime';
  }
  for (const t of tvShows) {
    if (title.includes(t) || sample.includes(t)) return 'TV Series';
  }

  const hasYear = sample.match(/(19\d{2}|20\d{2})/);
  const hasSeason = sample.match(/S\d+E\d+|S\d+\s*E\d+/i);
  const normalizedEpisodeTitles = new Set(episodes.map(e =>
    e.title
      .replace(/\.(mkv|mp4|avi|mov)$/i, '')
      .replace(/\b(1080p|720p|480p|2160p|4K|10Bit|x265|HEVC|H\.264|X264|WEB[-\s]?DL|BluRay)\b/gi, '')
      .replace(/[^a-z0-9]+/gi, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .toLowerCase()
  ));

  // Multiple encodes of the same title are still one movie, not a series.
  if (episodes.length > 1 && !hasSeason && (hasYear || normalizedEpisodeTitles.size <= 2)) return 'Movies';

  // Heuristic: if sample has a year and no season markers → Movies
  // More than one distinct season/episode file under the same cleaned title is a playlist/series.
  if (episodes.length > 1) return 'TV Series';

  if (!hasSeason && hasYear) return 'Movies';

  // Heuristic: Japanese audio + season markers → Anime
  if (sample.includes('japanese') && hasSeason) return 'Anime';

  // Default for season-marked content
  if (hasSeason) return 'TV Series';

  return 'Movies';
}

function extractReleaseDate(seriesTitle, episodes) {
  const source = [seriesTitle, ...episodes.map(e => e.title)].join(' ');
  const year = source.match(/\b(19\d{2}|20\d{2})\b/)?.[1];
  return year ? `${year}-01-01` : null;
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
