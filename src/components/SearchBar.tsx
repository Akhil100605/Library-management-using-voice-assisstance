import React, { useState } from 'react';
import { Mic, Search } from 'lucide-react';

interface SearchBarProps {
  onSearch: (query: string) => void;
  placeholder?: string;
  onVoiceSearch?: () => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ 
  onSearch, 
  placeholder = "Click the microphone or type to search...",
  onVoiceSearch 
}) => {
  const [query, setQuery] = useState('');
  const [isHovered, setIsHovered] = useState(false);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query);
    }
  };
  
  return (
    <div className="w-full max-w-3xl mx-auto text-center">
      <div 
        className="mb-8 cursor-pointer"
        onClick={onVoiceSearch}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className={`inline-block p-6 rounded-full bg-[#2C2C2C] transition-all duration-300 ${
          isHovered ? 'bg-[#BB86FC] scale-110' : ''
        }`}>
          <Mic className={`w-12 h-12 transition-colors duration-300 ${
            isHovered ? 'text-white' : 'text-[#BB86FC]'
          }`} />
        </div>
        <p className="mt-3 text-gray-400 text-sm">
          Click to search with voice
        </p>
      </div>

      <form onSubmit={handleSubmit} className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          className="w-full bg-[#2C2C2C] text-white border border-[#333333] rounded-lg pl-12 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#BB86FC] transition-all"
        />
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-gray-400" />
        </div>
      </form>
    </div>
  );
};

export default SearchBar;