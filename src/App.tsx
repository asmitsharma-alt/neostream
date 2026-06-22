import React, { useState, useEffect, useMemo } from 'react';
import { Play, Video, Share2, Home as HomeIcon, Download, Search, ArrowLeft, FolderOpen, Clock, Star, Sparkles } from 'lucide-react';
import { FLAT_VIDEOS, ALL_SERIES, VideoEntry, SeriesEntry } from './data/videos';
import {
  formatVideoTitle,
  getDownloadUrl,
  getPreviewUrl,
  getSeasonFromTitle,
  getEpisodeFromTitle,
  getReleaseYear,
  sortSeasons,
  loadJSON,
  loadString,
  saveJSON,
} from './utils';
import { VideoCard, DownloadLink, PosterImage, SeasonSelector, EmptyState, SearchInput } from './components';

function getDisplayTitle(entry: VideoEntry | SeriesEntry | CurrentVideoState): string {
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

function getVideoMeta(video: VideoEntry | CurrentVideoState, series?: SeriesEntry | null): string {
  const parts = [
    series && series.episodes.length > 2 ? getSeasonFromTitle(video.title) : video.genre || series?.genre,
    getEpisodeFromTitle(video.title),
    getReleaseYear(video.releaseDate || series?.releaseDate),
    video.rating || series?.rating ? `TMDB ${video.rating || series?.rating}` : null
  ].filter(Boolean);
  return parts.join(' | ');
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

interface CurrentVideoState {
  id: string;
  type: string;
  title: string;
  description: string;
  author: string;
  views: string;
  likes: number;
  displayTitle?: string;
  poster?: string | null;
  backdrop?: string | null;
  overview?: string;
  releaseDate?: string | null;
  rating?: number | null;
  genre?: string;
}

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [currentView, setCurrentView] = useState<'home' | 'series' | 'player'>(() => {
    const saved = loadString(['smocOtt_view', 'neoStream_view'], 'home');
    if (saved === 'home' || saved === 'series' || saved === 'player') return saved;
    return 'home';
  });

  const [selectedSeries, setSelectedSeries] = useState<SeriesEntry | null>(() =>
    loadJSON<SeriesEntry | null>(['smocOtt_series', 'neoStream_series'], null)
  );

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState<string>('All');
  const [selectedSeason, setSelectedSeason] = useState<string>('Season 1');
  const [resumeVersion, setResumeVersion] = useState(0);

  const [currentVideo, setCurrentVideo] = useState<CurrentVideoState>(() =>
    loadJSON<CurrentVideoState>(['smocOtt_video', 'neoStream_video'], {
      id: '',
      type: 'file',
      title: '',
      description: '',
      author: '',
      views: '',
      likes: 0,
    })
  );

  useEffect(() => {
    localStorage.setItem('smocOtt_view', currentView);
  }, [currentView]);

  useEffect(() => {
    saveJSON('smocOtt_video', currentVideo);
  }, [currentVideo]);

  useEffect(() => {
    if (selectedSeries) {
      saveJSON('smocOtt_series', selectedSeries);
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
      const seasons = sortSeasons(Array.from<string>(new Set(series.episodes.map(e => getSeasonFromTitle(e.title)))));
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
        const seconds = parseFloat(localStorage.getItem(`resume_time_${video.id}`) || '0');
        const duration = parseFloat(localStorage.getItem(`duration_${video.id}`) || '0');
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
    return sortSeasons(Array.from<string>(new Set(selectedSeries.episodes.map(e => getSeasonFromTitle(e.title)))));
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
            const progress = parseFloat(localStorage.getItem(`resume_time_${video.id}`) || '0') / Math.max(parseFloat(localStorage.getItem(`duration_${video.id}`) || '0'), 1);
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

        <SearchInput value={searchQuery} onChange={handleSearch} placeholder="Search series & episodes..." />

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
          <SearchInput value={searchQuery} onChange={handleSearch} mobile />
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
                  <VideoCard key={i} video={video} onPlay={() => playVideo(video)} />
                ))}
              </div>
            </div>
          )}
          {filteredSeries.length === 0 && filteredFlatVideos.length === 0 && (
            <EmptyState />
          )}
        </main>
      ) : currentView === 'series' && selectedSeries ? (
        <main className="flex flex-col gap-[40px] flex-grow mt-4">
          <SearchInput value={searchQuery} onChange={handleSearch} mobile />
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

          <SeasonSelector seasons={availableSeasons} selected={selectedSeason} onSelect={setSelectedSeason} />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-[25px]">
            {filteredEpisodes.map((video, i) => (
              <VideoCard key={i} video={video} series={selectedSeries} onPlay={() => playVideo(video)} />
            ))}
          </div>
          {filteredEpisodes.length === 0 && (
            <EmptyState heading="No episodes found" />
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
                src={getDownloadUrl(currentVideo.id)}
                onTimeUpdate={(e) => {
                  localStorage.setItem(`resume_time_${currentVideo.id}`, e.currentTarget.currentTime.toString());
                  if (e.currentTarget.duration && Number.isFinite(e.currentTarget.duration)) {
                    localStorage.setItem(`duration_${currentVideo.id}`, e.currentTarget.duration.toString());
                  }
                  if (Math.floor(e.currentTarget.currentTime) % 15 === 0) {
                    setResumeVersion(v => v + 1);
                  }
                }}
                onLoadedMetadata={(e) => {
                  if (e.currentTarget.duration && Number.isFinite(e.currentTarget.duration)) {
                    localStorage.setItem(`duration_${currentVideo.id}`, e.currentTarget.duration.toString());
                  }
                  const savedTime = localStorage.getItem(`resume_time_${currentVideo.id}`);
                  if (savedTime && parseFloat(savedTime) > 0) {
                    e.currentTarget.currentTime = parseFloat(savedTime);
                  }
                }}
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  const iframe = document.createElement('iframe');
                  iframe.src = getPreviewUrl(currentVideo.id);
                  iframe.className = "w-full h-full absolute top-0 left-0";
                  iframe.allowFullscreen = true;
                  e.currentTarget.parentElement?.appendChild(iframe);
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
                        }).catch(console.error);
                      } else {
                        navigator.clipboard.writeText(window.location.href);
                        alert('Link copied to clipboard!');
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
                   <SeasonSelector
                     seasons={availableSeasons}
                     selected={selectedSeason}
                     onSelect={(season) => {
                       setSelectedSeason(season);
                       const firstOfSeason = selectedSeries.episodes.find(e => getSeasonFromTitle(e.title) === season);
                       if (firstOfSeason) playVideo(firstOfSeason, selectedSeries, season);
                     }}
                     compact
                   />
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
                      <DownloadLink fileId={video.id} compact />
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
                      <DownloadLink fileId={video.id} compact />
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
