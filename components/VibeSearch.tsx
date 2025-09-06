import React from 'react';
import { SearchIcon } from './Icon';

interface VibeSearchProps {
  query: string;
  setQuery: (query: string) => void;
}

const VibeSearch: React.FC<VibeSearchProps> = ({ query, setQuery }) => {
  return (
    <div className="text-center">
      <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4 tracking-tight">
        2. Filter by Vibe or Keyword
      </h2>
      <div className="relative max-w-lg mx-auto">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <SearchIcon className="w-5 h-5 text-gray-400" />
        </div>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder='e.g., "vintage band t-shirt" or "futuristic chrome"'
          className="w-full bg-gray-800 border-2 border-gray-700 text-white rounded-full py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors"
          aria-label="Describe a vibe to filter products"
        />
      </div>
    </div>
  );
};

export default VibeSearch;
