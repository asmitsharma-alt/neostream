import React from 'react';

interface SeasonSelectorProps {
  seasons: string[];
  selected: string;
  onSelect: (season: string) => void;
  compact?: boolean;
}

export function SeasonSelector({ seasons, selected, onSelect, compact }: SeasonSelectorProps) {
  if (seasons.length <= 1) return null;

  if (compact) {
    return (
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {seasons.map(season => (
          <button
            key={season}
            onClick={() => onSelect(season)}
            className={`px-3 py-1.5 rounded-[12px] font-bold uppercase tracking-tight border-[2px] border-[#121212] whitespace-nowrap text-[12px] shadow-[2px_2px_0px_#121212] transition-all ${selected === season ? 'bg-[#ffde00]' : 'bg-white'}`}
          >
            {season}
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
      {seasons.map(season => (
        <button
          key={season}
          onClick={() => onSelect(season)}
          className={`px-5 py-2.5 rounded-[20px] font-black uppercase tracking-tight border-[3px] border-[#121212] whitespace-nowrap shadow-[4px_4px_0px_#121212] hover:-translate-y-[2px] hover:-translate-x-[2px] hover:shadow-[6px_6px_0px_#121212] transition-all ${selected === season ? 'bg-[#ffde00]' : 'bg-white'}`}
        >
          {season}
        </button>
      ))}
    </div>
  );
}
