import React from 'react';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChange,
  placeholder = 'Search stories by title or author...',
}) => {
  return (
    <div className="flex items-center bg-white border border-gray-200 rounded-lg shadow-sm focus-within:border-orange-400 focus-within:ring-2 focus-within:ring-orange-100 transition-all">
      <span className="pl-4 pr-2 text-gray-400 text-base pointer-events-none">🔍</span>
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label="Search stories"
        className="flex-1 border-none outline-none py-2.5 pr-2 text-sm text-gray-700 placeholder-gray-400 bg-transparent [&::-webkit-search-cancel-button]:hidden"
      />
      {value && (
        <button
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="px-3 text-gray-400 hover:text-gray-600 transition-colors text-sm"
        >
          ✕
        </button>
      )}
    </div>
  );
};

export default SearchBar;
