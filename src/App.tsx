import React, { useState, useEffect, useMemo } from 'react';
import { Play, Video, Share2, Home as HomeIcon, Download, Search, ArrowLeft, FolderOpen, Clock, Star, Sparkles } from 'lucide-react';
import { FLAT_VIDEOS, ALL_SERIES, VideoEntry, SeriesEntry } from './data/videos';

function safeGetItem(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeSetItem(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch (e) {
    console.warn(`localStorage.setItem failed for "${key}":`, e);
  }
}

function safeRemoveItem(key: string): void {
  try {
    localStorage.removeItem(key);
  } catch {
    // best-effort
  }
}

function formatVideoTitle(raw: string): string {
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

function getSeasonFromTitle(title: string): string {
  const sMatch = title.match(/S(\d+)/i);
  if (sMatch) return `Season ${parseInt(sMatch[1], 10)}`;
  const seasonMatch = title.match(/Season\s*(\d+)/i);
  if (seasonMatch) return `Season ${parseInt(seasonMatch[1], 10)}`;
  return 'Season 1';
}

function getEpisodeFromTitle(title: string): string | null {
  const match = title.match(/S\d+\.?E(\d+)|S\d+\s*E(\d+)|\bE(\d+)\b|EP\s*(\d+)|Episode\s*(\d+)/i);
  const episode = match?.[1] || match?.[2] || match?.[3] || match?.[4] || match?.[5];
  return episode ? `Episode ${parseInt(episode, 10)}` : null;
}

function getReleaseYear(date?: string | null): string | null {
  if (!date) return null;
  const year = date.match(/^\d{4}/)?.[0];
  return year || null;
}

function getDisplayTitle(entry: VideoEntry | SeriesEntry): string {
  return entry.displayTitle || ('episodes' in entry ? entry.title : formatVideoTitle(entry.title));
}

function getSeriesMeta(series: SeriesEntry): string {
  const parts = [
    series.genre,
    getReleaseYear(series.releaseDate),
    `${series.episodes.length} ${series.episodes.length === 1 ? 'episode' : 'episodes'}`
  ].filter(Boolean);
  return parts.join(' | ');
}

function isMovieSectionItem(series: SeriesEntry): boolean {
  return series.genre !== 'Anime' && series.episodes.length <= 2;
}

function isAnimeItem(series: SeriesEntry): boolean {
  return series.genre === 'Anime';
}

function isTvSeriesItem(series: SeriesEntry): boolean {
  return series.genre !== 'Anime' && series.episodes.length > 2;
}

function isStandaloneMovie(video: VideoEntry): boolean {
  return video.genre === 'Movies';
}

function getVideoMeta(video: VideoEntry, series?: SeriesEntry | null): string {
  const parts = [
    series && series.episodes.length > 2 ? getSeasonFromTitle(video.title) : video.genre || series?.genre,
    getEpisodeFromTitle(video.title),
    getReleaseYear(video.releaseDate || series?.releaseDate),
    video.rating || series?.rating ? `TMDB ${video.rating || series?.rating}` : null
  ].filter(Boolean);
  return parts.join(' | ');
}

function getDownloadUrl(id: string): string {
  return `https://drive.google.com/uc?export=download&id=${id}`;
}

function normalizeSearchText(value: string): string {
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

function getSearchText(entry: VideoEntry | SeriesEntry): string {
  const title = getDisplayTitle(entry);
  const rawTitle = 'episodes' in entry ? entry.title : entry.title;
  const year = getReleaseYear(entry.releaseDate);
  const rating = entry.rating ? `tmdb ${entry.rating}` : '';
  const aliases = title.toLowerCase().includes('se7en') || title.toLowerCase().includes('seven') ? ' seven se7en ' : '';
  return normalizeSearchText(`${title} ${rawTitle} ${entry.genre || ''} ${year || ''} ${rating} ${aliases}`);
}

function PosterFallback({ title }: { title: string }) {
  return (
    <div className="absolute inset-0 bg-[#f4f0e8] overflow-hidden p-5 text-[#121212]">
      <div className="absolute inset-x-0 top-0 h-2 bg-[#121212]" />
      <div className="relative z-10 h-full flex flex-col justify-between border-[2px] border-[#121212] bg-[#fffaf0] p-5">
        <div className="text-center text-[10px] font-black tracking-[0.18em] uppercase text-[#121212]/55">
          SMOC Play
        </div>
        <div className="flex flex-col gap-4 text-center items-center">
          <div className="h-[2px] w-14 bg-[#121212]" />
          <span className="font-black uppercase text-[24px] leading-[1.06] tracking-normal line-clamp-6 break-words">
            {title}
          </span>
          <div className="h-[2px] w-14 bg-[#121212]" />
        </div>
        <div className="text-center text-[10px] font-black tracking-[0.14em] uppercase text-[#121212]/55">
          Now Streaming
        </div>
      </div>
    </div>
  );
}

function PosterImage({ src, title }: { src?: string | null; title: string }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return <PosterFallback title={title} />;
  }

  return (
    <img
      src={src}
      alt={title}
      className="absolute inset-0 w-full h-full object-cover"
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [currentView, setCurrentView] = useState<'home' | 'series' | 'player'>(() => {
    const savedView = safeGetItem('smocOtt_view') || safeGetItem('neoStream_view');
    if (savedView === 'home' || savedView === 'series' || savedView === 'player') {
      return savedView;
    }
    return 'home';
  });

  const [selectedSeries, setSelectedSeries] = useState<SeriesEntry | null>(() => {
    const saved = safeGetItem('smocOtt_series') || safeGetItem('neoStream_series');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.warn('Corrupt selectedSeries in localStorage, resetting:', e);
        safeRemoveItem('smocOtt_series');
        safeRemoveItem('neoStream_series');
      }
    }
    return null;
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState<string>('All');
  const [selectedSeason, setSelectedSeason] = useState<string>('Season 1');
  const [resumeVersion, setResumeVersion] = useState(0);

  const [currentVideo, setCurrentVideo] = useState(() => {
    const savedVideo = safeGetItem('smocOtt_video') || safeGetItem('neoStream_video');
    if (savedVideo) {
      try {
        return JSON.parse(savedVideo);
      } catch (e) {
        console.warn('Corrupt currentVideo in localStorage, resetting:', e);
        safeRemoveItem('smocOtt_video');
        safeRemoveItem('neoStream_video');
      }
    }
    return {
      id: '',
      type: 'file',
      title: '',
      description: '',
      author: '',
      views: '',
      likes: 0,
    };
  });

  useEffect(() => {
    safeSetItem('smocOtt_view', currentView);
  }, [currentView]);

  useEffect(() => {
    safeSetItem('smocOtt_video', JSON.stringify(currentVideo));
  }, [currentVideo]);

  useEffect(() => {
    if (selectedSeries) {
      safeSetItem('smocOtt_series', JSON.stringify(selectedSeries));
    }
  }, [selectedSeries]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  const playVideo = (video: VideoEntry, seriesCtx: SeriesEntry | null = null, seasonCtx: string | null = null) => {
    setIsLoading(true);
    if (seriesCtx !== null) setSelectedSeries(seriesCtx);
    else if (currentView !== 'player') setSelectedSeries(null);

    if (seasonCtx !== null) setSelectedSeason(seasonCtx);

    setCurrentVideo({
      ...currentVideo,
      id: video.id,
      type: video.type,
      title: video.title,
      displayTitle: video.displayTitle,
      poster: video.poster,
      backdrop: video.backdrop,
      overview: video.overview,
      releaseDate: video.releaseDate,
      rating: video.rating,
      genre: video.genre,
      author: '',
      views: '',
      description: seriesCtx ? `Streaming from ${seriesCtx.title}` : 'Streaming video from Google Drive.'
    });
    setCurrentView('player');
    setTimeout(() => setIsLoading(false), 800);
  };

  const openSeries = (series: SeriesEntry) => {
    if (isMovieSectionItem(series) && series.episodes[0]) {
      playVideo(series.episodes[0], null);
      setSearchQuery('');
      return;
    }

    if (series.episodes && series.episodes.length > 0) {
      const seasons = Array.from<string>(new Set(series.episodes.map(e => getSeasonFromTitle(e.title)))).sort((a, b) => {
        const numA = parseInt(a.replace(/\D/g, '')) || 0;
        const numB = parseInt(b.replace(/\D/g, '')) || 0;
        return numA - numB;
      });
      const targetSeason = seasons.length > 0 ? seasons[0] : 'Season 1';
      const firstVideo = series.episodes.find(e => getSeasonFromTitle(e.title) === targetSeason) || series.episodes[0];
      playVideo(firstVideo, series, targetSeason);
    } else {
      setIsLoading(true);
      setSelectedSeries(series);
      setCurrentView('series');
      setTimeout(() => setIsLoading(false), 800);
    }
    setSearchQuery('');
  };

  const playRailVideo = (video: VideoEntry) => {
    const series = ALL_SERIES.find(item => item.episodes.some(episode => episode.id === video.id));
    if (series && series.episodes.length > 2) {
      playVideo(video, series, getSeasonFromTitle(video.title));
      return;
    }
    playVideo(video);
  };

  const goHome = () => {
    if (currentView === 'home') return;
    setIsLoading(true);
    setCurrentView('home');
    setSelectedSeries(null);
    setSearchQuery('');
    setTimeout(() => setIsLoading(false), 800);
  };

  const movieVideos = useMemo(() => {
    const movieIds = new Set<string>();
    return [
      ...FLAT_VIDEOS.filter(isStandaloneMovie),
      ...ALL_SERIES.filter(isMovieSectionItem).flatMap(series =>
        series.episodes.map(video => ({
          ...video,
          genre: 'Movies' as const,
          poster: video.poster || series.poster,
          backdrop: video.backdrop || series.backdrop,
          displayTitle: video.displayTitle || series.displayTitle || series.title,
          overview: video.overview || series.overview,
          releaseDate: video.releaseDate || series.releaseDate,
          rating: video.rating || series.rating
        }))
      )
    ].filter(video => {
      if (movieIds.has(video.id)) return false;
      movieIds.add(video.id);
      return true;
    });
  }, []);

  const animeSeries = useMemo(() => ALL_SERIES.filter(isAnimeItem), []);
  const tvSeries = useMemo(() => ALL_SERIES.filter(isTvSeriesItem), []);
  const searchableSeries = useMemo(() => [...animeSeries, ...tvSeries], [animeSeries, tvSeries]);
  const allPlayableVideos = useMemo(() => {
    const byId = new Map<string, VideoEntry>();
    for (const video of [...FLAT_VIDEOS, ...ALL_SERIES.flatMap(series => series.episodes)]) {
      byId.set(video.id, video);
    }
    return Array.from(byId.values());
  }, []);

  const searchNeedle = useMemo(() => normalizeSearchText(searchQuery), [searchQuery]);

  const filteredSeries = useMemo(() => {
    let result = selectedGenre === 'Anime' ? animeSeries : selectedGenre === 'TV Series' ? tvSeries : selectedGenre === 'Movies' ? [] : searchableSeries;
    if (!searchNeedle) return result;
    return result.filter(s =>
      getSearchText(s).includes(searchNeedle) ||
      s.episodes.some(e => getSearchText(e).includes(searchNeedle))
    );
  }, [animeSeries, searchableSeries, searchNeedle, selectedGenre, tvSeries]);

  const filteredFlatVideos = useMemo(() => {
    if (selectedGenre !== 'All' && selectedGenre !== 'Movies') return [];
    if (!searchNeedle) return movieVideos;
    return movieVideos.filter(v => getSearchText(v).includes(searchNeedle));
  }, [movieVideos, searchNeedle, selectedGenre]);

  const continueWatchingVideos = useMemo(() => {
    void resumeVersion;
    return allPlayableVideos
      .map(video => {
        const seconds = parseFloat(safeGetItem(`resume_time_${video.id}`) || '0');
        const duration = parseFloat(safeGetItem(`duration_${video.id}`) || '0');
        const progress = duration > 0 ? Math.min(seconds / duration, 1) : 0;
        return { video, seconds, progress };
      })
      .filter(item => item.seconds >= 30 && item.progress < 0.92)
      .sort((a, b) => b.seconds - a.seconds)
      .slice(0, 8);
  }, [allPlayableVideos, resumeVersion]);

  const newlyAddedVideos = useMemo(() => {
    const projectHailMary: VideoEntry = {
      id: '1Zo63eYHGLPxz7AYLvw30YuHtG8dmxhKp',
      type: 'file',
      title: 'Project Hail Mary',
      url: 'https://drive.google.com/file/d/1Zo63eYHGLPxz7AYLvw30YuHtG8dmxhKp/view?usp=sharing',
      color: 'bg-[#90f1ef]',
      poster: 'https://image.tmdb.org/t/p/original/yihdXomYb5kTeSivtFndMy5iDmf.jpg',
      backdrop: null,
      displayTitle: 'Project Hail Mary',
      overview: '',
      releaseDate: null,
      rating: null,
      genre: 'Movies'
    };
    const titles = ['The Boys', 'From', 'Daredevil Born Again', 'Invincible', 'Euphoria'];
    const videos: VideoEntry[] = [];
    for (const title of titles) {
      const series = ALL_SERIES.find(item => item.title === title || item.displayTitle === title);
      const firstEpisode = series?.episodes[0];
      if (!series || !firstEpisode) continue;
      videos.push({
        ...firstEpisode,
        poster: firstEpisode.poster || series.poster,
        backdrop: firstEpisode.backdrop || series.backdrop,
        displayTitle: series.displayTitle || series.title,
        overview: firstEpisode.overview || series.overview,
        releaseDate: firstEpisode.releaseDate || series.releaseDate,
        rating: firstEpisode.rating || series.rating,
        genre: series.genre
      });
    }
    return [projectHailMary, ...videos];
  }, []);


  const topPickVideos = useMemo(() => (
    [...movieVideos]
      .sort((a, b) => (b.rating || 0) - (a.rating || 0))
      .slice(0, 8)
  ), [movieVideos]);

  const filteredEpisodes = useMemo(() => {
    if (!selectedSeries) return [];
    let eps = selectedSeries.episodes.filter(e => getSeasonFromTitle(e.title) === selectedSeason);
    if (!searchQuery.trim()) return eps;
    return eps.filter(e => getSearchText(e).includes(searchNeedle));
  }, [searchNeedle, selectedSeries, searchQuery, selectedSeason]);

  const availableSeasons = useMemo(() => {
    if (!selectedSeries) return [];
    return Array.from<string>(new Set(selectedSeries.episodes.map(e => getSeasonFromTitle(e.title)))).sort((a, b) => {
       const numA = parseInt(a.replace(/\D/g, '')) || 0;
       const numB = parseInt(b.replace(/\D/g, '')) || 0;
       return numA - numB;
    });
  }, [selectedSeries]);

  const upNextVideos = useMemo(() => {
    let pool = FLAT_VIDEOS.filter(v => v.genre === 'Movies');
    if (selectedSeries && selectedSeries.episodes.length > 0) {
       pool = selectedSeries.episodes.filter(e => getSeasonFromTitle(e.title) === selectedSeason);
    }
    const currentIndex = pool.findIndex(v => v.id === currentVideo.id);
    if (currentIndex !== -1) {
       return pool.slice(currentIndex + 1, currentIndex + 6);
    }
    return pool.filter(v => v.id !== currentVideo.id).slice(0, 5);
  }, [currentVideo.id, selectedSeries, selectedSeason]);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const SearchBar = (
    <div className="relative flex-1 max-w-[500px] mx-4 hidden md:block">
      <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#121212]" />
      <input
        type="text"
        value={searchQuery}
        onChange={handleSearch}
        placeholder="Search series & episodes..."
        className="w-full h-[50px] pl-12 pr-4 bg-white border-[3px] border-[#121212] rounded-full shadow-[4px_4px_0px_#121212] font-bold text-[15px] focus:outline-none focus:shadow-[6px_6px_0px_#121212] transition-all"
      />
    </div>
  );

  const MobileSearchBar = (
    <div className="relative w-full md:hidden mb-4">
      <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#121212]" />
      <input
        type="text"
        value={searchQuery}
        onChange={handleSearch}
        placeholder="Search..."
        className="w-full h-[50px] pl-12 pr-4 bg-white border-[3px] border-[#121212] rounded-full shadow-[4px_4px_0px_#121212] font-bold text-[15px] focus:outline-none focus:shadow-[6px_6px_0px_#121212] transition-all"
      />
    </div>
  );

  const MediaRail = ({
    title,
    icon,
    videos,
    showProgress = false,
  }: {
    title: string;
    icon: React.ReactNode;
    videos: VideoEntry[];
    showProgress?: boolean;
  }) => {
    if (videos.length === 0) return null;
    return (
      <section className="flex flex-col gap-[18px]">
        <div className="flex items-center justify-between">
          <h2 className="text-[24px] font-[900] uppercase flex items-center gap-3">
            {icon} {title}
          </h2>
          <span className="font-bold text-[14px] text-[#121212]/60">{videos.length} videos</span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-6 gap-[18px]">
          {videos.map((video, i) => {
            const progress = parseFloat(safeGetItem(`resume_time_${video.id}`) || '0') / Math.max(parseFloat(safeGetItem(`duration_${video.id}`) || '0'), 1);
            return (
              <div
                key={`${video.id}-${i}`}
                onClick={() => playRailVideo(video)}
                className="bg-white border-[3px] border-[#121212] rounded-[18px] p-[10px] shadow-[5px_5px_0px_#121212] flex flex-col gap-[10px] cursor-pointer hover:-translate-y-[3px] hover:-translate-x-[3px] hover:shadow-[8px_8px_0px_#121212] transition-all group"
              >
                <div className={`w-full aspect-[2/3] ${video.color} border-[3px] border-[#121212] rounded-[12px] relative overflow-hidden flex items-center justify-center`}>
                  <PosterImage src={video.poster} title={getDisplayTitle(video)} />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                    <Play className="w-9 h-9 opacity-0 group-hover:opacity-100 transition-opacity fill-white text-white" />
                  </div>
                  {showProgress && (
                    <div className="absolute left-2 right-2 bottom-2 h-2 bg-white border-[2px] border-[#121212] rounded-full overflow-hidden">
                      <div className="h-full bg-[#ffde00]" style={{ width: `${Math.min(Math.max(progress, 0), 1) * 100}%` }} />
                    </div>
                  )}
                </div>
                <h4 className="font-black text-[13px] leading-tight line-clamp-2">{getDisplayTitle(video)}</h4>
              </div>
            );
          })}
        </div>
      </section>
    );
  };

  return (
    <div className="min-h-screen bg-[#fafafa] text-[#121212] font-sans selection:bg-[#ffde00] selection:text-[#121212] p-4 md:p-[30px] flex flex-col gap-[25px]">
      {/* Header */}
      <header className="flex items-center justify-between h-[60px]">
        <button
          onClick={goHome}
          className="bg-[#ffde00] border-[3px] border-[#121212] px-5 py-2.5 font-black text-xl md:text-[24px] rounded-[40px] shadow-[6px_6px_0px_#121212] uppercase tracking-tighter flex items-center gap-2 hover:-translate-y-[2px] hover:-translate-x-[2px] hover:shadow-[8px_8px_0px_#121212] active:translate-y-[2px] active:translate-x-[2px] active:shadow-[2px_2px_0px_#121212] transition-all cursor-pointer shrink-0"
        >
          <Play className="w-5 h-5 md:w-6 md:h-6 fill-[#121212]" />
          <h1 className="hidden sm:block">SMOC Play</h1>
        </button>

        {SearchBar}

        <div className="flex gap-4 shrink-0">
          <button onClick={goHome} className="bg-[#ff70a6] border-[3px] border-[#121212] w-[50px] h-[50px] rounded-full shadow-[4px_4px_0px_#121212] flex items-center justify-center font-bold hover:-translate-y-[2px] hover:-translate-x-[2px] hover:shadow-[6px_6px_0px_#121212] transition-all cursor-pointer">
            <HomeIcon className="w-6 h-6" />
          </button>
        </div>
      </header>

      {isLoading ? (
        currentView === 'player' ? (
          <main className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-[30px] flex-grow">
            <div className="flex flex-col gap-[20px]">
              <div className="w-full aspect-video bg-gray-200 border-[3px] border-[#121212] rounded-[30px] shadow-[6px_6px_0px_#121212] animate-pulse"></div>
              <div className="p-[10px_5px] flex flex-col gap-4 mt-4">
                <div className="h-10 bg-gray-200 border-[2px] border-transparent rounded w-2/3 animate-pulse"></div>
                <div className="h-16 bg-gray-200 border-[2px] border-transparent rounded w-full animate-pulse mt-4 border-y-[3px]"></div>
              </div>
            </div>
            <div className="flex flex-col gap-[15px]">
              <h3 className="text-[18px] font-[900] uppercase mb-[5px] flex items-center gap-2">
                <Video className="w-5 h-5 text-gray-300" /> Up Next
              </h3>
              <div className="flex flex-col gap-[15px]">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="bg-white border-[3px] border-[#121212] rounded-[20px] p-[15px] shadow-[4px_4px_0px_#121212] flex gap-[12px]">
                    <div className="w-[100px] h-[60px] bg-gray-200 border-[2px] border-[#121212] rounded-[12px] shrink-0 animate-pulse"></div>
                    <div className="flex flex-col justify-center gap-2 flex-grow">
                      <div className="h-4 bg-gray-200 rounded w-full animate-pulse"></div>
                      <div className="h-4 bg-gray-200 rounded w-1/2 animate-pulse"></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </main>
        ) : (
          <main className="flex flex-col gap-[40px] flex-grow mt-4">
            <div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-[25px]">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className="bg-white border-[3px] border-[#121212] rounded-[24px] p-[15px] shadow-[6px_6px_0px_#121212] flex flex-col gap-[15px]">
                    <div className="w-full aspect-[2/3] sm:aspect-video bg-gray-200 border-[3px] border-[#121212] rounded-[16px] animate-pulse"></div>
                    <div className="flex flex-col gap-2">
                      <div className="h-5 bg-gray-200 rounded w-3/4 animate-pulse"></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </main>
        )
      ) : currentView === 'home' ? (
        <main className="flex flex-col gap-[40px] flex-grow mt-4">
          {MobileSearchBar}
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {(['All', 'Movies', 'Anime', 'TV Series'] as const).map(genre => (
              <button
                key={genre}
                onClick={() => setSelectedGenre(genre)}
                className={`px-5 py-2.5 rounded-[20px] font-black uppercase tracking-tight border-[3px] border-[#121212] whitespace-nowrap shadow-[4px_4px_0px_#121212] hover:-translate-y-[2px] hover:-translate-x-[2px] hover:shadow-[6px_6px_0px_#121212] transition-all ${selectedGenre === genre ? 'bg-[#ffde00]' : 'bg-white'}`}
              >
                {genre}
              </button>
            ))}
          </div>

          {!searchQuery.trim() && selectedGenre === 'All' && (
            <>
              <MediaRail
                title="Continue Watching"
                icon={<Clock className="w-7 h-7 fill-[#ffde00] text-[#121212]" />}
                videos={continueWatchingVideos.map(item => item.video)}
                showProgress
              />
              <MediaRail
                title="Newly Added"
                icon={<Sparkles className="w-7 h-7 fill-[#ff70a6] text-[#121212]" />}
                videos={newlyAddedVideos}
              />
              <MediaRail
                title="Top Picks"
                icon={<Star className="w-7 h-7 fill-[#ffde00] text-[#121212]" />}
                videos={topPickVideos}
              />
            </>
          )}
          
          {filteredSeries.length > 0 && (
            <div className="order-2 flex flex-col gap-[25px]">
              <div className="flex items-center justify-between">
                <h2 className="text-[28px] font-[900] uppercase flex items-center gap-3">
                  <FolderOpen className="w-8 h-8 fill-[#ff70a6] text-[#121212]" /> Series & Anime
                </h2>
                <span className="font-bold text-[16px] text-[#121212]/60">{filteredSeries.length} series</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-[25px]">
                {filteredSeries.map((series, i) => (
                  <div
                    key={i}
                    onClick={() => openSeries(series)}
                    className="bg-white border-[3px] border-[#121212] rounded-[24px] p-[15px] shadow-[6px_6px_0px_#121212] flex flex-col gap-[15px] cursor-pointer hover:-translate-y-[4px] hover:-translate-x-[4px] hover:shadow-[10px_10px_0px_#121212] transition-all group"
                  >
                    <div className={`w-full aspect-[2/3] ${series.color} border-[3px] border-[#121212] rounded-[16px] relative overflow-hidden flex items-center justify-center`}>
                      <PosterImage src={series.poster || series.episodes[0]?.poster} title={getDisplayTitle(series)} />
                      <div className="absolute inset-0 bg-black/10 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                        <Play className="w-12 h-12 opacity-0 group-hover:opacity-100 transition-opacity fill-white text-white scale-50 group-hover:scale-100 duration-300" />
                      </div>
                    </div>
                    <div className="flex flex-col">
                      <h4 className="font-black text-[18px] mb-[4px] leading-tight line-clamp-2">{getDisplayTitle(series)}</h4>
                      <p className="font-bold text-[13px] text-[#121212]/60 line-clamp-1">{getSeriesMeta(series)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {filteredFlatVideos.length > 0 && (
            <div className="order-1 flex flex-col gap-[25px]">
              <div className="flex items-center justify-between">
                <h2 className="text-[28px] font-[900] uppercase flex items-center gap-3">
                  <Video className="w-8 h-8 fill-[#90f1ef] text-[#121212]" /> Movies
                </h2>
                <span className="font-bold text-[16px] text-[#121212]/60">{filteredFlatVideos.length} videos</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-[25px]">
                {filteredFlatVideos.map((video, i) => (
                  <div
                    key={i}
                    onClick={() => playVideo(video)}
                    className="bg-white border-[3px] border-[#121212] rounded-[24px] p-[15px] shadow-[6px_6px_0px_#121212] flex flex-col gap-[15px] cursor-pointer hover:-translate-y-[4px] hover:-translate-x-[4px] hover:shadow-[10px_10px_0px_#121212] transition-all group"
                  >
                    <div className={`w-full aspect-[2/3] ${video.color} border-[3px] border-[#121212] rounded-[16px] relative overflow-hidden flex items-center justify-center`}>
                  <PosterImage src={video.poster} title={getDisplayTitle(video)} />
                      <div className="absolute inset-0 bg-black/10 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                        <Play className="w-12 h-12 opacity-0 group-hover:opacity-100 transition-opacity fill-white text-white scale-50 group-hover:scale-100 duration-300" />
                      </div>
                    </div>
                    <div className="flex flex-col">
                      <h4 className="font-black text-[18px] mb-[4px] leading-tight line-clamp-2">{getDisplayTitle(video)}</h4>
                      <p className="font-bold text-[13px] text-[#121212]/60 line-clamp-1">{getVideoMeta(video)}</p>
                      <a
                        href={getDownloadUrl(video.id)}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="mt-3 flex items-center justify-center gap-2 px-4 py-2 bg-[#90f1ef] border-[3px] border-[#121212] rounded-[16px] font-black uppercase text-[12px] shadow-[3px_3px_0px_#121212] hover:-translate-y-[1px] hover:-translate-x-[1px] hover:shadow-[4px_4px_0px_#121212] transition-all cursor-pointer"
                      >
                        <Download className="w-4 h-4" /> Download
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          {filteredSeries.length === 0 && filteredFlatVideos.length === 0 && (
            <div className="text-center py-20">
              <Search className="w-16 h-16 mx-auto mb-4 text-[#121212]/30" />
              <h3 className="text-[24px] font-black uppercase">No results found</h3>
              <p className="text-[#121212]/60 font-bold mt-2">Try a different search term</p>
            </div>
          )}
        </main>
      ) : currentView === 'series' && selectedSeries ? (
        <main className="flex flex-col gap-[40px] flex-grow mt-4">
          {MobileSearchBar}
          <div className="flex items-center gap-4">
            <button
              onClick={goHome}
              className="bg-white border-[3px] border-[#121212] w-[50px] h-[50px] rounded-full shadow-[4px_4px_0px_#121212] flex items-center justify-center font-bold hover:-translate-y-[2px] hover:-translate-x-[2px] hover:shadow-[6px_6px_0px_#121212] transition-all cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div>
              <h2 className="text-[28px] font-[900] uppercase leading-tight">{getDisplayTitle(selectedSeries)}</h2>
              <p className="font-bold text-[#121212]/60 text-[14px]">{getSeriesMeta(selectedSeries)}</p>
            </div>
          </div>

          {availableSeasons.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
              {availableSeasons.map(season => (
                <button
                  key={season}
                  onClick={() => setSelectedSeason(season)}
                  className={`px-5 py-2.5 rounded-[20px] font-black uppercase tracking-tight border-[3px] border-[#121212] whitespace-nowrap shadow-[4px_4px_0px_#121212] hover:-translate-y-[2px] hover:-translate-x-[2px] hover:shadow-[6px_6px_0px_#121212] transition-all ${selectedSeason === season ? 'bg-[#ffde00]' : 'bg-white'}`}
                >
                  {season}
                </button>
              ))}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-[25px]">
            {filteredEpisodes.map((video, i) => (
              <div
                key={i}
                onClick={() => playVideo(video)}
                className="bg-white border-[3px] border-[#121212] rounded-[24px] p-[15px] shadow-[6px_6px_0px_#121212] flex flex-col gap-[15px] cursor-pointer hover:-translate-y-[4px] hover:-translate-x-[4px] hover:shadow-[10px_10px_0px_#121212] transition-all group"
              >
                <div className={`w-full aspect-[2/3] ${video.color} border-[3px] border-[#121212] rounded-[16px] relative overflow-hidden flex items-center justify-center`}>
                  <PosterImage src={video.poster} title={getDisplayTitle(video)} />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                    <Play className="w-12 h-12 opacity-0 group-hover:opacity-100 transition-opacity fill-white text-white scale-50 group-hover:scale-100 duration-300" />
                  </div>
                </div>
                <div className="flex flex-col">
                  <h4 className="font-black text-[18px] mb-[4px] leading-tight line-clamp-2">{getDisplayTitle(video)}</h4>
                  <p className="font-bold text-[13px] text-[#121212]/60 line-clamp-1">{getVideoMeta(video, selectedSeries)}</p>
                  <a
                    href={getDownloadUrl(video.id)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="mt-3 flex items-center justify-center gap-2 px-4 py-2 bg-[#90f1ef] border-[3px] border-[#121212] rounded-[16px] font-black uppercase text-[12px] shadow-[3px_3px_0px_#121212] hover:-translate-y-[1px] hover:-translate-x-[1px] hover:shadow-[4px_4px_0px_#121212] transition-all cursor-pointer"
                  >
                    <Download className="w-4 h-4" /> Download
                  </a>
                </div>
              </div>
            ))}
          </div>
          {filteredEpisodes.length === 0 && (
            <div className="text-center py-20">
              <Search className="w-16 h-16 mx-auto mb-4 text-[#121212]/30" />
              <h3 className="text-[24px] font-black uppercase">No episodes found</h3>
              <p className="text-[#121212]/60 font-bold mt-2">Try a different search term</p>
            </div>
          )}
        </main>
      ) : (
        <main className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-[30px] flex-grow">
          {/* Main Video Section */}
          <div className="flex flex-col gap-[20px]">
            {/* Video Player Container */}
            <div className="w-full aspect-video bg-[#121212] border-[3px] border-[#121212] rounded-[30px] overflow-hidden shadow-[6px_6px_0px_#121212] relative group">
              <video
                className="w-full h-full absolute top-0 left-0 bg-black outline-none"
                controls
                autoPlay
                src={`https://drive.google.com/uc?export=download&id=${currentVideo.id}`}
                onTimeUpdate={(e) => {
                  safeSetItem(`resume_time_${currentVideo.id}`, e.currentTarget.currentTime.toString());
                  if (e.currentTarget.duration && Number.isFinite(e.currentTarget.duration)) {
                    safeSetItem(`duration_${currentVideo.id}`, e.currentTarget.duration.toString());
                  }
                  if (Math.floor(e.currentTarget.currentTime) % 15 === 0) {
                    setResumeVersion(v => v + 1);
                  }
                }}
                onLoadedMetadata={(e) => {
                  if (e.currentTarget.duration && Number.isFinite(e.currentTarget.duration)) {
                    safeSetItem(`duration_${currentVideo.id}`, e.currentTarget.duration.toString());
                  }
                  const savedTime = safeGetItem(`resume_time_${currentVideo.id}`);
                  if (savedTime && parseFloat(savedTime) > 0) {
                    e.currentTarget.currentTime = parseFloat(savedTime);
                  }
                }}
                onError={(e) => {
                  console.warn(`Direct video playback failed for ${currentVideo.id}, falling back to iframe embed.`);
                  e.currentTarget.style.display = 'none';
                  const parent = e.currentTarget.parentElement;
                  if (!parent) {
                    console.error('Video player parent element not found, cannot mount iframe fallback.');
                    return;
                  }
                  const iframe = document.createElement('iframe');
                  iframe.src = `https://drive.google.com/file/d/${currentVideo.id}/preview`;
                  iframe.className = "w-full h-full absolute top-0 left-0";
                  iframe.allowFullscreen = true;
                  iframe.onerror = () => {
                    console.error(`Iframe fallback also failed for ${currentVideo.id}.`);
                  };
                  parent.appendChild(iframe);
                }}
              />
            </div>

            {/* Video Info */}
            <div className="p-[10px_5px]">
              <h2 className="text-[32px] font-[800] mb-[8px] tracking-tight leading-tight">{getDisplayTitle(currentVideo)}</h2>
              <p className="font-bold text-[#121212]/60 text-[15px]">{getVideoMeta(currentVideo, selectedSeries)}</p>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 py-4 border-y-[3px] border-[#121212] my-4">
                <div className="flex items-center gap-4">
                  {/* Views removed */}
                </div>

                <div className="flex items-center gap-3">
                  <a
                    href={getDownloadUrl(currentVideo.id)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 px-5 py-2.5 bg-[#90f1ef] border-[3px] border-[#121212] rounded-[20px] font-black uppercase shadow-[4px_4px_0px_#121212] hover:-translate-y-[2px] hover:-translate-x-[2px] hover:shadow-[6px_6px_0px_#121212] transition-all cursor-pointer"
                  >
                    <Download className="w-5 h-5" /> Download
                  </a>
                  <button
                    onClick={() => {
                      if (navigator.share) {
                        navigator.share({
                          title: currentVideo.title,
                          url: window.location.href,
                        }).catch((err: unknown) => {
                          if (err instanceof DOMException && err.name === 'AbortError') return;
                          console.warn('Share failed, falling back to clipboard:', err);
                          navigator.clipboard.writeText(window.location.href)
                            .then(() => alert('Link copied to clipboard!'))
                            .catch(() => alert('Could not share or copy link.'));
                        });
                      } else {
                        navigator.clipboard.writeText(window.location.href)
                          .then(() => alert('Link copied to clipboard!'))
                          .catch(() => alert('Could not copy link to clipboard.'));
                      }
                    }}
                    className="flex items-center justify-center gap-2 px-5 py-2.5 bg-white border-[3px] border-[#121212] rounded-[20px] font-bold shadow-[4px_4px_0px_#121212] hover:-translate-y-[2px] hover:-translate-x-[2px] hover:shadow-[6px_6px_0px_#121212] transition-all cursor-pointer"
                  >
                    <Share2 className="w-5 h-5" /> Share
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar / Up Next */}
          <div className="flex flex-col gap-[15px]">
            {selectedSeries ? (
              <>
                <div className="flex flex-col gap-2">
                   <h3 className="text-[18px] font-[900] uppercase flex items-center gap-2">
                     <FolderOpen className="w-5 h-5" /> {getDisplayTitle(selectedSeries)}
                   </h3>
                   {availableSeasons.length > 1 && (
                     <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                       {availableSeasons.map(season => (
                         <button
                           key={season}
                           onClick={() => {
                              setSelectedSeason(season);
                              const firstOfSeason = selectedSeries.episodes.find(e => getSeasonFromTitle(e.title) === season);
                              if (firstOfSeason) playVideo(firstOfSeason, selectedSeries, season);
                           }}
                           className={`px-3 py-1.5 rounded-[12px] font-bold uppercase tracking-tight border-[2px] border-[#121212] whitespace-nowrap text-[12px] shadow-[2px_2px_0px_#121212] transition-all ${selectedSeason === season ? 'bg-[#ffde00]' : 'bg-white'}`}
                         >
                           {season}
                         </button>
                       ))}
                     </div>
                   )}
                </div>
                <div className="flex flex-col gap-[10px] max-h-[600px] overflow-y-auto pr-2">
                  {selectedSeries.episodes.filter(e => getSeasonFromTitle(e.title) === selectedSeason).map((video, i) => (
                    <div
                      key={i}
                      onClick={() => playVideo(video, selectedSeries, selectedSeason)}
                      className={`border-[3px] border-[#121212] rounded-[12px] p-[10px] shadow-[4px_4px_0px_#121212] flex items-center cursor-pointer hover:-translate-y-[2px] hover:-translate-x-[2px] hover:shadow-[6px_6px_0px_#121212] transition-all group ${currentVideo.id === video.id ? 'bg-[#ffde00]' : 'bg-white'}`}
                    >
                      <div className="flex flex-col justify-center w-full">
                        <h4 className="font-bold text-[13px] leading-tight line-clamp-2 flex items-center gap-2">
                           <Play className="w-4 h-4 shrink-0 opacity-50 group-hover:opacity-100" />
                           {getEpisodeFromTitle(video.title) || formatVideoTitle(video.title)}
                        </h4>
                        <p className="font-bold text-[11px] text-[#121212]/60 ml-6 mt-1 line-clamp-1">{getVideoMeta(video, selectedSeries)}</p>
                      </div>
                      <a
                        href={getDownloadUrl(video.id)}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="ml-2 w-9 h-9 bg-[#90f1ef] border-[2px] border-[#121212] rounded-[10px] shadow-[2px_2px_0px_#121212] flex items-center justify-center shrink-0 hover:-translate-y-[1px] hover:-translate-x-[1px] transition-all"
                        aria-label={`Download ${getDisplayTitle(video)}`}
                        title="Download"
                      >
                        <Download className="w-4 h-4" />
                      </a>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <>
                <h3 className="text-[18px] font-[900] uppercase mb-[5px] flex items-center gap-2">
                  <Video className="w-5 h-5" /> Up Next
                </h3>
                <div className="flex flex-col gap-[15px]">
                  {upNextVideos.map((video, i) => (
                    <div
                      key={i}
                      onClick={() => playVideo(video)}
                      className="bg-white border-[3px] border-[#121212] rounded-[12px] p-[10px] shadow-[4px_4px_0px_#121212] flex items-center cursor-pointer hover:bg-[#fafafa] hover:-translate-y-[2px] hover:-translate-x-[2px] hover:shadow-[6px_6px_0px_#121212] transition-all group"
                    >
                      <div className="flex flex-col justify-center w-full">
                        <h4 className="font-bold text-[14px] leading-tight line-clamp-2 flex items-center gap-2">
                           <Play className="w-4 h-4 shrink-0 opacity-50 group-hover:opacity-100" />
                           {getDisplayTitle(video)}
                        </h4>
                        <p className="font-bold text-[11px] text-[#121212]/60 ml-6 mt-1 line-clamp-1">{getVideoMeta(video)}</p>
                      </div>
                      <a
                        href={getDownloadUrl(video.id)}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="ml-2 w-9 h-9 bg-[#90f1ef] border-[2px] border-[#121212] rounded-[10px] shadow-[2px_2px_0px_#121212] flex items-center justify-center shrink-0 hover:-translate-y-[1px] hover:-translate-x-[1px] transition-all"
                        aria-label={`Download ${getDisplayTitle(video)}`}
                        title="Download"
                      >
                        <Download className="w-4 h-4" />
                      </a>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </main>
      )}
    </div>
  );
}
