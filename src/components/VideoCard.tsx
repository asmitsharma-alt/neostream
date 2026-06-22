import React from 'react';
import { Play, Download } from 'lucide-react';
import { VideoEntry, SeriesEntry } from '../data/videos';
import { getDownloadUrl } from '../utils/driveUrls';
import { formatVideoTitle } from '../utils/titleCleaner';
import { getReleaseYear, getSeasonFromTitle, getEpisodeFromTitle } from '../utils/episodeParsing';
import { PosterImage } from './PosterImage';

function getDisplayTitle(entry: VideoEntry | SeriesEntry): string {
  return entry.displayTitle || ('episodes' in entry ? entry.title : formatVideoTitle(entry.title));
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

interface VideoCardProps {
  video: VideoEntry;
  series?: SeriesEntry | null;
  onPlay: () => void;
}

export function VideoCard({ video, series, onPlay }: VideoCardProps) {
  return (
    <div
      onClick={onPlay}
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
        <p className="font-bold text-[13px] text-[#121212]/60 line-clamp-1">{getVideoMeta(video, series)}</p>
        <DownloadLink fileId={video.id} label="Download" />
      </div>
    </div>
  );
}

interface DownloadLinkProps {
  fileId: string;
  label?: string;
  compact?: boolean;
}

export function DownloadLink({ fileId, label, compact }: DownloadLinkProps) {
  if (compact) {
    return (
      <a
        href={getDownloadUrl(fileId)}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(e) => e.stopPropagation()}
        className="ml-2 w-9 h-9 bg-[#90f1ef] border-[2px] border-[#121212] rounded-[10px] shadow-[2px_2px_0px_#121212] flex items-center justify-center shrink-0 hover:-translate-y-[1px] hover:-translate-x-[1px] transition-all"
        aria-label="Download"
        title="Download"
      >
        <Download className="w-4 h-4" />
      </a>
    );
  }

  return (
    <a
      href={getDownloadUrl(fileId)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => e.stopPropagation()}
      className="mt-3 flex items-center justify-center gap-2 px-4 py-2 bg-[#90f1ef] border-[3px] border-[#121212] rounded-[16px] font-black uppercase text-[12px] shadow-[3px_3px_0px_#121212] hover:-translate-y-[1px] hover:-translate-x-[1px] hover:shadow-[4px_4px_0px_#121212] transition-all cursor-pointer"
    >
      <Download className="w-4 h-4" /> {label || 'Download'}
    </a>
  );
}
