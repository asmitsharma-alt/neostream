import { describe, it, expect } from 'vitest';
import {
  extractSeriesName,
  cleanSeriesName,
  detectGenre,
  extractReleaseDate,
  normalizeTmdbResult,
  coerceCachedMeta,
} from '../helpers.mjs';

describe('extractSeriesName', () => {
  it('extracts name before year in parentheses', () => {
    expect(extractSeriesName('The Matrix (1999).mkv')).toBe('The Matrix');
  });

  it('extracts name before year without parentheses', () => {
    expect(extractSeriesName('Inception.2010.1080p.BluRay.mkv')).toBe('Inception');
  });

  it('extracts name before S01E01 pattern', () => {
    expect(extractSeriesName('The.Boys.S03E04.Episode.Title.mkv')).toBe('The Boys');
  });

  it('extracts name before E01 pattern', () => {
    expect(extractSeriesName('Show.Name.E05.Title.mkv')).toBe('Show Name');
  });

  it('extracts name before EP pattern', () => {
    expect(extractSeriesName('Show Name EP03 Title.mkv')).toBe('Show Name');
  });

  it('extracts name before Episode pattern', () => {
    expect(extractSeriesName('Show Name Episode 10.mkv')).toBe('Show Name');
  });

  it('extracts name with dash separator and season pattern', () => {
    // The S-pattern regex matches first; trailing dash remains because it captures "Show Name -"
    expect(extractSeriesName('Show Name - S01E01.mkv')).toBe('Show Name -');
  });

  it('returns full cleaned name when no pattern matches', () => {
    expect(extractSeriesName('Some Random File.mkv')).toBe('Some Random File');
  });

  it('handles dots as separators', () => {
    expect(extractSeriesName('Breaking.Bad.S01E01.Pilot.mkv')).toBe('Breaking Bad');
  });

  it('handles underscores as separators', () => {
    expect(extractSeriesName('Breaking_Bad_S01E01_Pilot.mkv')).toBe('Breaking Bad');
  });

  it('handles S01.E01 dot-separated format', () => {
    // Dots become spaces; S01 E05 has a space not a dot so the S+E pattern doesn't match;
    // falls back to standalone E-pattern, capturing 'Show S01' before ' E05'
    expect(extractSeriesName('Show.S01.E05.Title.mkv')).toBe('Show S01');
  });
});

describe('cleanSeriesName', () => {
  it('returns known fixes for hardcoded names', () => {
    expect(cleanSeriesName('DO5AC9~1')).toBe('Domestic Girlfriend');
    expect(cleanSeriesName('heavenknowswhat')).toBe('Heaven Knows What');
    expect(cleanSeriesName('White Nights Drama Full Movie')).toBe('White Nights');
  });

  it('strips quality markers', () => {
    const result = cleanSeriesName('Movie Name 1080p BluRay');
    expect(result).not.toContain('1080p');
    expect(result).not.toContain('BluRay');
  });

  it('strips codec markers', () => {
    const result = cleanSeriesName('Movie Name x265 HEVC');
    expect(result).not.toContain('x265');
    expect(result).not.toContain('HEVC');
  });

  it('strips language markers', () => {
    const result = cleanSeriesName('Movie Name English Hindi');
    expect(result).not.toContain('English');
    expect(result).not.toContain('Hindi');
  });

  it('strips audio markers', () => {
    const result = cleanSeriesName('Movie Name DDP5.1 Atmos');
    expect(result).not.toContain('DDP5.1');
    expect(result).not.toContain('Atmos');
  });

  it('strips release group markers', () => {
    const result = cleanSeriesName('Movie Name 4kHdHub YTS');
    expect(result).not.toContain('4kHdHub');
    expect(result).not.toContain('YTS');
  });

  it('strips bracketed and parenthesized content', () => {
    expect(cleanSeriesName('Movie [Group] Name (2024)')).not.toContain('[Group]');
    expect(cleanSeriesName('Movie [Group] Name (2024)')).not.toContain('(2024)');
  });

  it('applies title case', () => {
    const result = cleanSeriesName('the dark knight');
    expect(result).toMatch(/Dark/);
    expect(result).toMatch(/Knight/);
  });

  it('handles empty string after stripping', () => {
    const result = cleanSeriesName('1080p BluRay x265');
    expect(typeof result).toBe('string');
  });
});

describe('detectGenre', () => {
  it('detects known anime by title', () => {
    expect(detectGenre('One Piece', [{ title: 'ep1.mkv' }])).toBe('Anime');
    expect(detectGenre('Jujutsu Kaisen', [{ title: 'ep1.mkv' }])).toBe('Anime');
    expect(detectGenre('Death Note', [{ title: 'ep1.mkv' }])).toBe('Anime');
    expect(detectGenre('Attack on Titan', [{ title: 'ep1.mkv' }])).toBe('Anime');
  });

  it('detects known TV series by title', () => {
    expect(detectGenre('The Boys', [{ title: 'ep1.mkv' }])).toBe('TV Series');
    expect(detectGenre('Game of Thrones', [{ title: 'ep1.mkv' }])).toBe('TV Series');
    expect(detectGenre('Breaking Bad', [{ title: 'ep1.mkv' }])).toBe('TV Series');
    expect(detectGenre('Euphoria', [{ title: 'ep1.mkv' }])).toBe('TV Series');
  });

  it('detects anime from episode sample', () => {
    expect(detectGenre('Some Show', [{ title: 'one piece S01E01.mkv' }])).toBe('Anime');
  });

  it('detects TV series from episode sample', () => {
    expect(detectGenre('Some Show', [{ title: 'the boys S01E01.mkv' }])).toBe('TV Series');
  });

  it('detects Movies for single episode with year but no season marker', () => {
    expect(detectGenre('Inception', [{ title: 'Inception.2010.1080p.mkv' }])).toBe('Movies');
  });

  it('detects Movies for multiple encodes of same title', () => {
    const episodes = [
      { title: 'Movie.2020.1080p.x265.mkv' },
      { title: 'Movie.2020.720p.x264.mkv' },
    ];
    expect(detectGenre('Movie', episodes)).toBe('Movies');
  });

  it('detects TV Series for multiple distinct episodes', () => {
    const episodes = [
      { title: 'Show.S01E01.mkv' },
      { title: 'Show.S01E02.mkv' },
      { title: 'Show.S01E03.mkv' },
    ];
    expect(detectGenre('Unknown Show', episodes)).toBe('TV Series');
  });

  it('detects Anime for Japanese audio with season markers', () => {
    const episodes = [{ title: 'show.japanese.S01E01.mkv' }];
    expect(detectGenre('Unknown Anime', episodes)).toBe('Anime');
  });

  it('defaults to TV Series for season-marked content', () => {
    const episodes = [{ title: 'Show.S01E01.mkv' }];
    expect(detectGenre('Random Show', episodes)).toBe('TV Series');
  });

  it('defaults to Movies when no markers at all', () => {
    const episodes = [{ title: 'random file.mkv' }];
    expect(detectGenre('Random', episodes)).toBe('Movies');
  });
});

describe('extractReleaseDate', () => {
  it('extracts year from series title', () => {
    expect(extractReleaseDate('Movie 2020', [])).toBe('2020-01-01');
  });

  it('extracts year from episode titles', () => {
    expect(extractReleaseDate('Movie', [{ title: 'Movie.2019.mkv' }])).toBe('2019-01-01');
  });

  it('returns null when no year found', () => {
    expect(extractReleaseDate('Some Show', [{ title: 'no year here.mkv' }])).toBeNull();
  });

  it('handles years in both title and episodes', () => {
    const result = extractReleaseDate('Show 2015', [{ title: 'Show.2018.mkv' }]);
    expect(result).toBe('2015-01-01');
  });

  it('handles 20th century years', () => {
    expect(extractReleaseDate('Classic 1995', [])).toBe('1995-01-01');
  });

  it('does not match non-year numbers', () => {
    expect(extractReleaseDate('Show S01E05', [{ title: 'ep.mkv' }])).toBeNull();
  });
});

describe('normalizeTmdbResult', () => {
  it('normalizes a movie result', () => {
    const result = normalizeTmdbResult({
      id: 123,
      media_type: 'movie',
      title: 'The Matrix',
      overview: 'A hacker discovers reality is simulated.',
      release_date: '1999-03-31',
      vote_average: 8.7,
      poster_path: '/poster.jpg',
      backdrop_path: '/backdrop.jpg',
    }, 'Fallback Title');

    expect(result).toEqual({
      tmdbId: 123,
      tmdbType: 'movie',
      tmdbTitle: 'The Matrix',
      overview: 'A hacker discovers reality is simulated.',
      releaseDate: '1999-03-31',
      rating: 8.7,
      poster: 'https://image.tmdb.org/t/p/w500/poster.jpg',
      backdrop: 'https://image.tmdb.org/t/p/w1280/backdrop.jpg',
    });
  });

  it('normalizes a TV result with name field', () => {
    const result = normalizeTmdbResult({
      id: 456,
      media_type: 'tv',
      name: 'Breaking Bad',
      overview: 'A chemistry teacher turns to crime.',
      first_air_date: '2008-01-20',
      vote_average: 9.5,
      poster_path: null,
      backdrop_path: null,
    }, 'Fallback');

    expect(result.tmdbTitle).toBe('Breaking Bad');
    expect(result.releaseDate).toBe('2008-01-20');
    expect(result.poster).toBeNull();
    expect(result.backdrop).toBeNull();
  });

  it('uses fallback title when neither title nor name present', () => {
    const result = normalizeTmdbResult({ id: 1 }, 'My Fallback');
    expect(result.tmdbTitle).toBe('My Fallback');
  });

  it('infers media_type from title field', () => {
    const result = normalizeTmdbResult({ title: 'Movie' }, 'Fallback');
    expect(result.tmdbType).toBe('movie');
  });

  it('infers tv type when no title field', () => {
    const result = normalizeTmdbResult({ name: 'Show' }, 'Fallback');
    expect(result.tmdbType).toBe('tv');
  });

  it('rounds rating to 1 decimal place', () => {
    const result = normalizeTmdbResult({ vote_average: 7.333 }, 'F');
    expect(result.rating).toBe(7.3);
  });

  it('returns null rating for non-number vote_average', () => {
    const result = normalizeTmdbResult({ vote_average: 'N/A' }, 'F');
    expect(result.rating).toBeNull();
  });
});

describe('coerceCachedMeta', () => {
  it('returns null for null value', () => {
    expect(coerceCachedMeta(null, 'Fallback')).toBeNull();
  });

  it('returns null for undefined value', () => {
    expect(coerceCachedMeta(undefined, 'Fallback')).toBeNull();
  });

  it('returns null for empty string', () => {
    expect(coerceCachedMeta('', 'Fallback')).toBeNull();
  });

  it('coerces a URL string into a metadata object with poster', () => {
    const result = coerceCachedMeta('https://image.tmdb.org/t/p/w500/poster.jpg', 'My Movie');
    expect(result).toEqual({
      tmdbId: null,
      tmdbType: null,
      tmdbTitle: 'My Movie',
      overview: '',
      releaseDate: null,
      rating: null,
      poster: 'https://image.tmdb.org/t/p/w500/poster.jpg',
      backdrop: null,
    });
  });

  it('passes through object values unchanged', () => {
    const meta = {
      tmdbId: 1,
      tmdbType: 'movie',
      tmdbTitle: 'Title',
      overview: 'Desc',
      releaseDate: '2020-01-01',
      rating: 8.0,
      poster: 'url',
      backdrop: 'url2',
    };
    expect(coerceCachedMeta(meta, 'Fallback')).toBe(meta);
  });
});
