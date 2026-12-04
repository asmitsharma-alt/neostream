import React from 'react';
import { Search } from 'lucide-react';

interface SearchInputProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  mobile?: boolean;
}

export function SearchInput({ value, onChange, placeholder = 'Search...', mobile }: SearchInputProps) {
  if (mobile) {
    return (
      <div className="relative w-full md:hidden mb-4">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#121212]" />
        <input
          type="text"
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="w-full h-[50px] pl-12 pr-4 bg-white border-[3px] border-[#121212] rounded-full shadow-[4px_4px_0px_#121212] font-bold text-[15px] focus:outline-none focus:shadow-[6px_6px_0px_#121212] transition-all"
        />
      </div>
    );
  }

  return (
    <div className="relative flex-1 max-w-[500px] mx-4 hidden md:block">
      <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#121212]" />
      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full h-[50px] pl-12 pr-4 bg-white border-[3px] border-[#121212] rounded-full shadow-[4px_4px_0px_#121212] font-bold text-[15px] focus:outline-none focus:shadow-[6px_6px_0px_#121212] transition-all"
      />
    </div>
  );
}
