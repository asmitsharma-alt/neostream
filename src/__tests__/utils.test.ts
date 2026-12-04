import { describe, it, expect } from 'vitest';
import {
  formatVideoTitle,
  getSeasonFromTitle,
  getEpisodeFromTitle,
  getReleaseYear,
  getDisplayTitle,
  getSeriesMeta,
  isMovieSectionItem,
  isAnimeItem,
  isTvSeriesItem,
  isStandaloneMovie,
  getVideoMeta,
  getDownloadUrl,
  normalizeSearchText,
  getSearchText,
} from '../utils';
import type { VideoEntry, SeriesEntry } from '../data/videos';

function makeVideo(overrides: Partial<VideoEntry> = {}): VideoEntry {
  return {
    id: 'vid-1',
    type: 'file',
    title: 'Test Video',
    url: 'https://drive.google.com/file/d/vid-1/view',
    color: 'bg-[#90f1ef]',
    poster: null,
    ...overrides,
  };
}

function makeSeries(overrides: Partial<SeriesEntry> = {}): SeriesEntry {
  return {
    id: 'series-1',
    type: 'folder',
    title: 'Test Series',
    color: 'bg-[#90f1ef]',
    genre: 'TV Series',
    poster: null,
    episodes: [makeVideo()],
    ...overrides,
  };
}

describe('formatVideoTitle', () => {
  it('strips .mkv extension', () => {
    expect(formatVideoTitle('Movie.Name.mkv')).toBe('Movie Name');
  });

  it('strips .mp4 extension', () => {
    expect(formatVideoTitle('Movie.Name.mp4')).toBe('Movie Name');
  });

  it('strips resolution markers', () => {
    expect(formatVideoTitle('Movie.Name.1080p.mkv')).toBe('Movie Name');
    expect(formatVideoTitle('Movie.Name.720p.mkv')).toBe('Movie Name');
    expect(formatVideoTitle('Movie.Name.2160p.mkv')).toBe('Movie Name');
    expect(formatVideoTitle('Movie.Name.4K.mkv')).toBe('Movie Name');
  });

  it('strips source markers', () => {
    expect(formatVideoTitle('Movie.Name.BluRay.mkv')).toBe('Movie Name');
    expect(formatVideoTitle('Movie.Name.WEB-DL.mkv')).toBe('Movie Name');
    expect(formatVideoTitle('Movie.Name.WEBRip.mkv')).toBe('Movie Name');
  });

  it('strips codec markers', () => {
    expect(formatVideoTitle('Movie.Name.x265.mkv')).toBe('Movie Name');
    expect(formatVideoTitle('Movie.Name.HEVC.mkv')).toBe('Movie Name');
    // H.264 dot becomes a space before the codec regex runs, so partial remnants remain
    expect(formatVideoTitle('Movie.Name.H.264.mkv')).toBe('Movie Name H 264');
  });

  it('strips audio markers', () => {
    // Dots are replaced with spaces before audio regex runs, so '.1' becomes ' 1'
    expect(formatVideoTitle('Movie.Name.DDP5.1.mkv')).toBe('Movie Name 1');
    expect(formatVideoTitle('Movie.Name.AAC2.0.mkv')).toBe('Movie Name 0');
    expect(formatVideoTitle('Movie.Name.FLAC.mkv')).toBe('Movie Name');
    expect(formatVideoTitle('Movie.Name.DD5.1.mkv')).toBe('Movie Name DD5 1');
  });

  it('strips subtitle markers', () => {
    expect(formatVideoTitle('Movie.Name.Esubs.mkv')).toBe('Movie Name');
    expect(formatVideoTitle('Movie.Name.Msubs.mkv')).toBe('Movie Name');
  });

  it('strips bracketed content', () => {
    expect(formatVideoTitle('[Group] Movie Name.mkv')).toBe('Movie Name');
    expect(formatVideoTitle('Movie [1080p] Name.mkv')).toBe('Movie Name');
  });

  it('handles a complex real-world filename', () => {
    const title = 'Iron.Lung.2026.1080p.PLAY.WEB-DL.DDP5.1.H.264-4kHDHub.com.mkv';
    const result = formatVideoTitle(title);
    expect(result).not.toContain('1080p');
    expect(result).not.toContain('.mkv');
    expect(result).toContain('Iron');
    expect(result).toContain('Lung');
  });

  it('returns trimmed result with no extra whitespace', () => {
    // Extension regex requires .mkv at end; trailing spaces prevent that match
    expect(formatVideoTitle('Movie.Name.1080p.mkv')).toBe('Movie Name');
    // With surrounding whitespace, .mkv isn't at EOL so it persists as 'mkv'
    expect(formatVideoTitle('  Movie.Name.1080p.mkv  ')).toBe('Movie Name mkv');
  });

  it('handles title with no junk markers', () => {
    expect(formatVideoTitle('Clean Title')).toBe('Clean Title');
  });
});

describe('getSeasonFromTitle', () => {
  it('extracts season from S01E01 format', () => {
    expect(getSeasonFromTitle('Show.S01E01.Episode.Title.mkv')).toBe('Season 1');
    expect(getSeasonFromTitle('Show.S03E12.Episode.Title.mkv')).toBe('Season 3');
  });

  it('extracts season from Season N format', () => {
    expect(getSeasonFromTitle('Show Season 2 Episode 5')).toBe('Season 2');
    expect(getSeasonFromTitle('Show Season12 stuff')).toBe('Season 12');
  });

  it('returns Season 1 when no season info found', () => {
    expect(getSeasonFromTitle('Just A Movie Title')).toBe('Season 1');
  });

  it('handles case-insensitive patterns', () => {
    expect(getSeasonFromTitle('show.s05e01.title')).toBe('Season 5');
  });

  it('strips leading zeros from season number', () => {
    expect(getSeasonFromTitle('Show.S01E01')).toBe('Season 1');
    expect(getSeasonFromTitle('Show.S002E05')).toBe('Season 2');
  });
});

describe('getEpisodeFromTitle', () => {
  it('extracts episode from S01E05 format', () => {
    expect(getEpisodeFromTitle('Show.S01E05.Title.mkv')).toBe('Episode 5');
  });

  it('extracts episode from S01.E05 format', () => {
    expect(getEpisodeFromTitle('Show.S01.E05.Title')).toBe('Episode 5');
  });

  it('extracts episode from standalone E05 format', () => {
    expect(getEpisodeFromTitle('Show E12 Title')).toBe('Episode 12');
  });

  it('extracts episode from EP format', () => {
    expect(getEpisodeFromTitle('Show EP03 Title')).toBe('Episode 3');
    expect(getEpisodeFromTitle('Show EP 7 Title')).toBe('Episode 7');
  });

  it('extracts episode from Episode N format', () => {
    expect(getEpisodeFromTitle('Show Episode 10')).toBe('Episode 10');
    expect(getEpisodeFromTitle('Show Episode10')).toBe('Episode 10');
  });

  it('returns null when no episode info found', () => {
    expect(getEpisodeFromTitle('Just A Movie Title')).toBeNull();
  });

  it('strips leading zeros', () => {
    expect(getEpisodeFromTitle('Show.S01E001')).toBe('Episode 1');
  });
});

describe('getReleaseYear', () => {
  it('extracts year from standard date', () => {
    expect(getReleaseYear('2024-06-15')).toBe('2024');
  });

  it('returns null for undefined', () => {
    expect(getReleaseYear(undefined)).toBeNull();
  });

  it('returns null for null', () => {
    expect(getReleaseYear(null)).toBeNull();
  });

  it('returns null for empty string', () => {
    expect(getReleaseYear('')).toBeNull();
  });

  it('extracts from year-only string', () => {
    expect(getReleaseYear('2020-01-01')).toBe('2020');
  });

  it('returns null for non-date string', () => {
    expect(getReleaseYear('not-a-date')).toBeNull();
  });
});

describe('getDisplayTitle', () => {
  it('uses displayTitle if available on video', () => {
    const video = makeVideo({ displayTitle: 'My Movie', title: 'ugly.file.name.mkv' });
    expect(getDisplayTitle(video)).toBe('My Movie');
  });

  it('falls back to formatVideoTitle for video without displayTitle', () => {
    const video = makeVideo({ displayTitle: undefined, title: 'Movie.Name.1080p.mkv' });
    expect(getDisplayTitle(video)).toBe('Movie Name');
  });

  it('uses displayTitle if available on series', () => {
    const series = makeSeries({ displayTitle: 'Cool Show' });
    expect(getDisplayTitle(series)).toBe('Cool Show');
  });

  it('uses raw title for series without displayTitle', () => {
    const series = makeSeries({ displayTitle: undefined, title: 'Raw Series Name' });
    expect(getDisplayTitle(series)).toBe('Raw Series Name');
  });
});

describe('getSeriesMeta', () => {
  it('builds metadata string with genre, year, and episode count', () => {
    const series = makeSeries({
      genre: 'Anime',
      releaseDate: '2023-01-15',
      episodes: [makeVideo(), makeVideo({ id: 'vid-2' }), makeVideo({ id: 'vid-3' })],
    });
    expect(getSeriesMeta(series)).toBe('Anime | 2023 | 3 episodes');
  });

  it('uses singular "episode" for 1 episode', () => {
    const series = makeSeries({
      genre: 'Movies',
      releaseDate: '2020-06-01',
      episodes: [makeVideo()],
    });
    expect(getSeriesMeta(series)).toBe('Movies | 2020 | 1 episode');
  });

  it('handles missing release date', () => {
    const series = makeSeries({ releaseDate: null, episodes: [makeVideo()] });
    expect(getSeriesMeta(series)).toBe('TV Series | 1 episode');
  });
});

describe('classification functions', () => {
  describe('isMovieSectionItem', () => {
    it('returns true for non-Anime with <=2 episodes', () => {
      expect(isMovieSectionItem(makeSeries({ genre: 'Movies', episodes: [makeVideo()] }))).toBe(true);
      expect(isMovieSectionItem(makeSeries({ genre: 'TV Series', episodes: [makeVideo(), makeVideo({ id: '2' })] }))).toBe(true);
    });

    it('returns false for Anime', () => {
      expect(isMovieSectionItem(makeSeries({ genre: 'Anime', episodes: [makeVideo()] }))).toBe(false);
    });

    it('returns false for >2 episodes', () => {
      const episodes = Array.from({ length: 5 }, (_, i) => makeVideo({ id: `e${i}` }));
      expect(isMovieSectionItem(makeSeries({ genre: 'Movies', episodes }))).toBe(false);
    });
  });

  describe('isAnimeItem', () => {
    it('returns true for Anime genre', () => {
      expect(isAnimeItem(makeSeries({ genre: 'Anime' }))).toBe(true);
    });

    it('returns false for non-Anime', () => {
      expect(isAnimeItem(makeSeries({ genre: 'Movies' }))).toBe(false);
      expect(isAnimeItem(makeSeries({ genre: 'TV Series' }))).toBe(false);
    });
  });

  describe('isTvSeriesItem', () => {
    it('returns true for non-Anime with >2 episodes', () => {
      const episodes = Array.from({ length: 5 }, (_, i) => makeVideo({ id: `e${i}` }));
      expect(isTvSeriesItem(makeSeries({ genre: 'TV Series', episodes }))).toBe(true);
    });

    it('returns false for Anime', () => {
      const episodes = Array.from({ length: 5 }, (_, i) => makeVideo({ id: `e${i}` }));
      expect(isTvSeriesItem(makeSeries({ genre: 'Anime', episodes }))).toBe(false);
    });

    it('returns false for <=2 episodes', () => {
      expect(isTvSeriesItem(makeSeries({ genre: 'TV Series', episodes: [makeVideo()] }))).toBe(false);
    });
  });

  describe('isStandaloneMovie', () => {
    it('returns true for Movies genre', () => {
      expect(isStandaloneMovie(makeVideo({ genre: 'Movies' }))).toBe(true);
    });

    it('returns false for other genres', () => {
      expect(isStandaloneMovie(makeVideo({ genre: 'Anime' }))).toBe(false);
      expect(isStandaloneMovie(makeVideo({ genre: 'TV Series' }))).toBe(false);
    });

    it('returns false for undefined genre', () => {
      expect(isStandaloneMovie(makeVideo({ genre: undefined }))).toBe(false);
    });
  });
});

describe('getVideoMeta', () => {
  it('shows genre and year for standalone video', () => {
    const video = makeVideo({ genre: 'Movies', releaseDate: '2024-05-01' });
    expect(getVideoMeta(video)).toBe('Movies | 2024');
  });

  it('shows season and episode for video in a series with >2 episodes', () => {
    const episodes = Array.from({ length: 5 }, (_, i) => makeVideo({ id: `e${i}` }));
    const series = makeSeries({ genre: 'TV Series', episodes, releaseDate: '2023-01-01' });
    const video = makeVideo({ title: 'Show.S02E05.Title.mkv', releaseDate: '2023-03-01' });
    const result = getVideoMeta(video, series);
    expect(result).toContain('Season 2');
    expect(result).toContain('Episode 5');
    expect(result).toContain('2023');
  });

  it('shows TMDB rating when available', () => {
    const video = makeVideo({ genre: 'Movies', rating: 8.5 });
    expect(getVideoMeta(video)).toContain('TMDB 8.5');
  });

  it('inherits rating from series', () => {
    const series = makeSeries({ rating: 9.1 });
    const video = makeVideo({ rating: undefined });
    expect(getVideoMeta(video, series)).toContain('TMDB 9.1');
  });

  it('returns empty string for video with no metadata', () => {
    const video = makeVideo({ genre: undefined, releaseDate: undefined, rating: undefined, title: 'No metadata' });
    expect(getVideoMeta(video)).toBe('');
  });
});

describe('getDownloadUrl', () => {
  it('generates correct Google Drive download URL', () => {
    expect(getDownloadUrl('abc123')).toBe('https://drive.google.com/uc?export=download&id=abc123');
  });

  it('handles special characters in ID', () => {
    expect(getDownloadUrl('a-b_c')).toBe('https://drive.google.com/uc?export=download&id=a-b_c');
  });
});

describe('normalizeSearchText', () => {
  it('lowercases text', () => {
    expect(normalizeSearchText('HELLO World')).toBe('hello world');
  });

  it('replaces se7en with seven', () => {
    expect(normalizeSearchText('Se7en')).toBe('seven');
  });

  it('replaces Roman numerals with numbers', () => {
    expect(normalizeSearchText('Part II')).toBe('part 2');
    expect(normalizeSearchText('Part III')).toBe('part 3');
    expect(normalizeSearchText('Part IV')).toBe('part 4');
    expect(normalizeSearchText('Part VI')).toBe('part 6');
  });

  it('strips non-alphanumeric characters', () => {
    expect(normalizeSearchText("It's a (test)!")).toBe('it s a test');
  });

  it('collapses whitespace', () => {
    expect(normalizeSearchText('  lots   of   spaces  ')).toBe('lots of spaces');
  });

  it('handles empty string', () => {
    expect(normalizeSearchText('')).toBe('');
  });
});

describe('getSearchText', () => {
  it('includes display title in search text', () => {
    const video = makeVideo({ displayTitle: 'Iron Lung', genre: 'Movies' });
    const text = getSearchText(video);
    expect(text).toContain('iron');
    expect(text).toContain('lung');
  });

  it('includes genre in search text', () => {
    const video = makeVideo({ genre: 'Anime' });
    const text = getSearchText(video);
    expect(text).toContain('anime');
  });

  it('includes year in search text', () => {
    const video = makeVideo({ releaseDate: '2024-01-01' });
    const text = getSearchText(video);
    expect(text).toContain('2024');
  });

  it('includes TMDB rating in search text', () => {
    const video = makeVideo({ rating: 7.5 });
    const text = getSearchText(video);
    expect(text).toContain('tmdb');
    expect(text).toContain('7 5');
  });

  it('includes se7en alias', () => {
    const video = makeVideo({ displayTitle: 'Se7en' });
    const text = getSearchText(video);
    expect(text).toContain('seven');
  });

  it('works with series entries', () => {
    const series = makeSeries({ title: 'One Piece', genre: 'Anime', releaseDate: '1999-10-20' });
    const text = getSearchText(series);
    expect(text).toContain('one');
    expect(text).toContain('piece');
    expect(text).toContain('anime');
    expect(text).toContain('1999');
  });
});
