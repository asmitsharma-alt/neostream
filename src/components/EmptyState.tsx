import React from 'react';
import { Search } from 'lucide-react';

interface EmptyStateProps {
  heading?: string;
  message?: string;
}

export function EmptyState({
  heading = 'No results found',
  message = 'Try a different search term',
}: EmptyStateProps) {
  return (
    <div className="text-center py-20">
      <Search className="w-16 h-16 mx-auto mb-4 text-[#121212]/30" />
      <h3 className="text-[24px] font-black uppercase">{heading}</h3>
      <p className="text-[#121212]/60 font-bold mt-2">{message}</p>
    </div>
  );
}
