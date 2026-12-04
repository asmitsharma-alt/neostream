import React, { useState } from 'react';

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
        <div className="text-center text-[10px] font-black tracking-[0.18em] uppercase text-[#121212]/55">
          Now Streaming
        </div>
      </div>
    </div>
  );
}

export function PosterImage({ src, title }: { src?: string | null; title: string }) {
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
