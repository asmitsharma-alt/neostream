export function extractSeriesName(filename) {
  let base = filename.replace(/\.(mkv|mp4|avi|mov)$/i, '').replace(/[._]/g, ' ');

  let m = base.match(/^(.+?)\s+\(?(19\d{2}|20\d{2})\)?/);
  if (m) return m[1].trim();

  m = base.match(/^(.+?)(?:\s+S\d+\.?E\d+|\s+E\d+|\s+EP\s*\d+|\s+Episode\s*\d+)/i);
  if (m) return m[1].trim();

  m = base.match(/^(.+?)\s*[_-]\s*S\d*E\d+/i);
  if (m) return m[1].trim();

  return base.trim();
}

export function cleanSeriesName(raw) {
  const fixes = {
    'DO5AC9~1': 'Domestic Girlfriend',
    'What IF A Girl Joined Sasta Men Of Culture Part 1': 'Sasta Men of Culture',
    'heavenknowswhat': 'Heaven Knows What',
    'White Nights Drama Full Movie': 'White Nights',
  };
  if (fixes[raw]) return fixes[raw];

  let clean = raw;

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

  clean = clean.replace(/\w\S*/g, txt => {
    const lower = txt.toLowerCase();
    const keepUpper = ['ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii', 'ix', 'x', 'dc', 'of', 'the', 'and', 'a', 'an', 'in', 'on', 'at', 'to', 'for', 'with', 'from', 'by'];
    if (keepUpper.includes(lower) && txt !== txt.toUpperCase()) return txt.toLowerCase();
    return txt.charAt(0).toUpperCase() + txt.slice(1).toLowerCase();
  });

  clean = clean.replace(/^\w/, c => c.toUpperCase());
  clean = clean.replace(/\s+\w/g, c => c.toUpperCase());
  clean = clean.replace(/^White Nights Drama Full Movie$/i, 'White Nights');

  return clean;
}

export function detectGenre(seriesTitle, episodes) {
  const title = seriesTitle.toLowerCase();
  const sample = (episodes[0]?.title || '').toLowerCase();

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

  const tvShows = [
    'daredevil', 'that 70s show', 'game of thrones', 'the boys', 'invincible',
    'euphoria', 'from', 'young sherlock', '56 days', 'prison break',
    'heroes', 'the sopranos', 'ahsoka',
    'breaking bad'
  ];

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

  if (episodes.length > 1 && !hasSeason && (hasYear || normalizedEpisodeTitles.size <= 2)) return 'Movies';

  if (episodes.length > 1) return 'TV Series';

  if (!hasSeason && hasYear) return 'Movies';

  if (sample.includes('japanese') && hasSeason) return 'Anime';

  if (hasSeason) return 'TV Series';

  return 'Movies';
}

export function extractReleaseDate(seriesTitle, episodes) {
  const source = [seriesTitle, ...episodes.map(e => e.title)].join(' ');
  const year = source.match(/\b(19\d{2}|20\d{2})\b/)?.[1];
  return year ? `${year}-01-01` : null;
}

export function normalizeTmdbResult(result, fallbackTitle) {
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

export function coerceCachedMeta(value, fallbackTitle) {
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
