import fs from 'fs';
import axios from 'axios';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const TMDB_API_KEY = process.env.TMDB_API_KEY;

if (!TMDB_API_KEY || TMDB_API_KEY === 'YOUR_TMDB_API_KEY_HERE') {
  console.error("❌ ERROR: Missing TMDB_API_KEY in .env file.");
  console.error("Please add your key: TMDB_API_KEY=your_key_here");
  process.exit(1);
}

const VIDEOS_PATH = path.resolve(__dirname, '../src/data/videos.ts');

// Title-cleaning regex patterns shared with src/utils/titleCleaner.ts
const FILE_EXT_RE = /\.(mkv|mp4|avi|mov)$/i;
const RESOLUTION_RE = /\s+1080p|\s+720p|\s+480p|\s+2160p|\s+4K/gi;
const SOURCE_RE = /\s+BluRay|\s+WEB[-\s]?DL|\s+WEBRip|\s+AMZN|\s+NF|\s+DSNP|\s+CRAV|\s+HMAX|\s+MAX/gi;
const CODEC_RE = /\s+10Bit|\s+x265|\s+HEVC|\s+H\.264|\s+X264|\s+x264/gi;
const AUDIO_RE = /\s+DDP\d+\.?\d*|\s+AAC\d?\.?\d*|\s+FLAC|\s+DD5\.1|\s+EAC3|\s+Dual Audio|\s+Multi Audio|\s+Multi/gi;
const SUBS_RE = /\s+Esubs|\s+Msubs|\s+ESubs|\s+Subs/gi;
const BRACKETS_RE = /\[.*?\]/g;
const BRACES_RE = /\{.*?\}/g;

function cleanTitleForSearch(raw) {
  let cleaned = raw
    .replace(FILE_EXT_RE, '')
    .replace(/\./g, ' ')
    .replace(RESOLUTION_RE, '')
    .replace(SOURCE_RE, '')
    .replace(CODEC_RE, '')
    .replace(AUDIO_RE, '')
    .replace(SUBS_RE, '')
    .replace(BRACKETS_RE, '')
    .replace(BRACES_RE, '')
    .replace(/\s+/g, ' ')
    .trim();
  
  // Extract Year if present
  let year = null;
  const yearMatch = cleaned.match(/(19\d{2}|20\d{2})/);
  if (yearMatch) {
    year = yearMatch[1];
    cleaned = cleaned.replace(year, '').trim();
  }
  
  return { query: cleaned, year };
}

async function searchTMDB(query, year) {
  try {
    const url = `https://api.tmdb.org/3/search/multi`;
    const response = await axios.get(url, {
      params: {
        api_key: TMDB_API_KEY,
        query: query,
        year: year,
        include_adult: false,
        language: 'en-US'
      }
    });
    
    const results = response.data.results;
    if (results && results.length > 0) {
      // Prioritize exact year matches or just take the first
      const bestMatch = results[0];
      return bestMatch.title || bestMatch.name; // movies use title, tv uses name
    }
  } catch (err) {
    if (err.response) {
      console.error(`TMDB Error for "${query}": ${err.response.status} -`, err.response.data);
      if (err.response.status === 401) {
         console.error("❌ Fatal Error: Invalid TMDB API Key.");
         process.exit(1);
      }
    } else {
      console.error(`TMDB Error for "${query}":`, err.message);
    }
  }
  return null;
}

async function main() {
  console.log("Reading videos.ts...");
  let content = fs.readFileSync(VIDEOS_PATH, 'utf-8');
  
  // Find all titles in the file using regex
  const titleRegex = /"title":\s*"([^"]+)"/g;
  let match;
  
  const updates = [];
  
  while ((match = titleRegex.exec(content)) !== null) {
    const fullMatch = match[0];
    const rawTitle = match[1];
    
    // Skip if it looks like it's already a clean title (no .mkv, no 1080p etc)
    if (!rawTitle.match(/\.(mkv|mp4|avi|mov)$/i) && !rawTitle.match(/1080p|720p|x265|x264/i)) {
      continue;
    }

    const { query, year } = cleanTitleForSearch(rawTitle);
    console.log(`Searching TMDB for: "${query}" ${year ? `(${year})` : ''} ...`);
    
    const tmdbTitle = await searchTMDB(query, year);
    if (tmdbTitle) {
      // Escape quotes
      const safeTitle = tmdbTitle.replace(/"/g, '\\"');
      console.log(`✅ Found: ${safeTitle}`);
      updates.push({ raw: fullMatch, newTitle: `"title": "${safeTitle}"` });
    } else {
      console.log(`❌ Not found: using fallback clean name for "${rawTitle}"`);
      // Escape quotes
      const safeQuery = query.replace(/"/g, '\\"');
      updates.push({ raw: fullMatch, newTitle: `"title": "${safeQuery}"` });
    }
    
    // Rate limit ourselves to avoid hitting TMDB 40 req/sec limit
    await new Promise(r => setTimeout(r, 200));
  }
  
  console.log(`Found ${updates.length} titles to update.`);
  
  // Create a backup
  fs.writeFileSync(`${VIDEOS_PATH}.backup`, content, 'utf-8');
  console.log("Created backup at videos.ts.backup");
  
  for (const update of updates) {
    content = content.replace(update.raw, update.newTitle);
  }
  
  fs.writeFileSync(VIDEOS_PATH, content, 'utf-8');
  console.log("✅ Successfully updated videos.ts!");
}

main().catch(console.error);
