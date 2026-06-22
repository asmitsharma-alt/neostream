/**
 * Shared title-cleaning utilities used by both the frontend app and build scripts.
 * Consolidates the duplicated regex chains that strip quality markers, codecs,
 * audio tags, subtitle markers, and file extensions from raw video filenames.
 */

const FILE_EXT_RE = /\.(mkv|mp4|avi|mov)$/i;
const RESOLUTION_RE = /\s+1080p|\s+720p|\s+480p|\s+2160p|\s+4K/gi;
const SOURCE_RE = /\s+BluRay|\s+WEB[-\s]?DL|\s+WEBRip|\s+AMZN|\s+NF|\s+DSNP|\s+CRAV|\s+HMAX|\s+MAX/gi;
const CODEC_RE = /\s+10Bit|\s+x265|\s+HEVC|\s+H\.264|\s+X264|\s+x264/gi;
const AUDIO_RE = /\s+DDP\d+\.?\d*|\s+AAC\d?\.?\d*|\s+FLAC|\s+DD5\.1|\s+EAC3|\s+Dual Audio|\s+Multi Audio|\s+Multi/gi;
const SUBS_RE = /\s+Esubs|\s+Msubs|\s+ESubs|\s+Subs/gi;
const BRACKETS_RE = /\[.*?\]/g;
const BRACES_RE = /\{.*?\}/g;
const MULTI_SPACE_RE = /\s+/g;

/** Strip release/encoding noise from a filename to produce a human-readable title. */
export function formatVideoTitle(raw: string): string {
  return raw
    .replace(FILE_EXT_RE, '')
    .replace(/\./g, ' ')
    .replace(RESOLUTION_RE, '')
    .replace(SOURCE_RE, '')
    .replace(CODEC_RE, '')
    .replace(AUDIO_RE, '')
    .replace(SUBS_RE, '')
    .replace(BRACKETS_RE, '')
    .replace(MULTI_SPACE_RE, ' ')
    .trim();
}

/**
 * Extended cleaning for TMDB search queries — removes more markers than
 * formatVideoTitle and also extracts the release year.
 */
export function cleanTitleForSearch(raw: string): { query: string; year: string | null } {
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
    .replace(MULTI_SPACE_RE, ' ')
    .trim();

  let year: string | null = null;
  const yearMatch = cleaned.match(/(19\d{2}|20\d{2})/);
  if (yearMatch) {
    year = yearMatch[1];
    cleaned = cleaned.replace(year, '').trim();
  }

  return { query: cleaned, year };
}
