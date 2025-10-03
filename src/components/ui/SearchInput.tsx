'use client';

import { useState, useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';
import { Search, X, Clock } from 'lucide-react';

interface SearchSuggestion {
  id: string;
  label: string;
  category?: string;
  icon?: React.ReactNode;
  action?: () => void;
}

interface SearchFilter {
  id: string;
  label: string;
  active: boolean;
  count?: number;
}

interface SearchInputProps {
  placeholder?: string;
  value?: string;
  onChange: (value: string) => void;
  onSearch?: (query: string) => void;
  suggestions?: SearchSuggestion[];
  recentSearches?: string[];
  filters?: SearchFilter[];
  loading?: boolean;
  debounceMs?: number;
  className?: string;
}

export default function SearchInput({
  placeholder = "Search...",
  value = '',
  onChange,
  onSearch,
  suggestions = [],
  recentSearches = [],
  filters = [],
  loading = false,
  debounceMs = 300,
  className
}: SearchInputProps) {
  const [inputValue, setInputValue] = useState(value);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      onChange(inputValue);
      if (inputValue && onSearch) {
        onSearch(inputValue);
      }
    }, debounceMs);

    return () => clearTimeout(timer);
  }, [inputValue, onChange, onSearch, debounceMs]);

  // Handle outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setSelectedIndex(-1);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setInputValue(newValue);
    setIsOpen(true);
    setSelectedIndex(-1);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!isOpen) return;

    const totalItems = suggestions.length + recentSearches.length + filters.length;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedIndex(prev => (prev + 1) % totalItems);
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelectedIndex(prev => prev <= 0 ? totalItems - 1 : prev - 1);
        break;
      case 'Enter':
        e.preventDefault();
        if (selectedIndex >= 0) {
          handleSelect(selectedIndex);
        } else if (inputValue && onSearch) {
          onSearch(inputValue);
          setIsOpen(false);
        }
        break;
      case 'Escape':
        setIsOpen(false);
        setSelectedIndex(-1);
        inputRef.current?.blur();
        break;
    }
  };

  const handleSelect = (index: number) => {
    let currentIndex = 0;

    // Check suggestions
    if (index < suggestions.length) {
      const suggestion = suggestions[index];
      if (suggestion.action) {
        suggestion.action();
      } else {
        setInputValue(suggestion.label);
        onChange(suggestion.label);
      }
      setIsOpen(false);
      return;
    }
    currentIndex += suggestions.length;

    // Check recent searches
    if (index < currentIndex + recentSearches.length) {
      const recentSearch = recentSearches[index - currentIndex];
      setInputValue(recentSearch);
      onChange(recentSearch);
      if (onSearch) onSearch(recentSearch);
      setIsOpen(false);
      return;
    }
    currentIndex += recentSearches.length;

    // Check filters
    if (index < currentIndex + filters.length) {
      // Handle filter selection
      setIsOpen(false);
      return;
    }
  };

  const clearSearch = () => {
    setInputValue('');
    onChange('');
    inputRef.current?.focus();
  };

  const showDropdown = isOpen && (suggestions.length > 0 || recentSearches.length > 0 || filters.length > 0);

  return (
    <div ref={containerRef} className={cn("relative", className)}>
      {/* Search Input */}
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-4 w-4 text-gray-400" />
        </div>

        <input
          ref={inputRef}
          type="text"
          value={inputValue}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          onFocus={() => setIsOpen(true)}
          placeholder={placeholder}
          className="nexus-input pl-10 pr-10"
        />

        {/* Clear button */}
        {inputValue && (
          <button
            onClick={clearSearch}
            className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
          >
            <X className="h-4 w-4" />
          </button>
        )}

        {/* Loading indicator */}
        {loading && (
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
            <div className="animate-spin h-4 w-4 border-2 border-blue-500 border-t-transparent rounded-full" />
          </div>
        )}
      </div>

      {/* Dropdown */}
      {showDropdown && (
        <div className="absolute z-50 mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg max-h-80 overflow-y-auto">
          {/* Suggestions */}
          {suggestions.length > 0 && (
            <div className="p-2">
              <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">
                Suggestions
              </div>
              {suggestions.map((suggestion, index) => (
                <button
                  key={suggestion.id}
                  onClick={() => handleSelect(index)}
                  className={cn(
                    "w-full text-left px-3 py-2 rounded-md flex items-center space-x-3 hover:bg-gray-50 transition-colors duration-200",
                    selectedIndex === index && "bg-blue-50"
                  )}
                >
                  {suggestion.icon && (
                    <span className="flex-shrink-0">{suggestion.icon}</span>
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="text-sm text-gray-900 truncate">{suggestion.label}</div>
                    {suggestion.category && (
                      <div className="text-xs text-gray-500">{suggestion.category}</div>
                    )}
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* Recent Searches */}
          {recentSearches.length > 0 && (
            <div className="p-2 border-t border-gray-100">
              <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">
                Recent Searches
              </div>
              {recentSearches.map((search, index) => (
                <button
                  key={`recent-${index}`}
                  onClick={() => handleSelect(suggestions.length + index)}
                  className={cn(
                    "w-full text-left px-3 py-2 rounded-md flex items-center space-x-3 hover:bg-gray-50 transition-colors duration-200",
                    selectedIndex === suggestions.length + index && "bg-blue-50"
                  )}
                >
                  <Clock className="h-4 w-4 text-gray-400 flex-shrink-0" />
                  <span className="text-sm text-gray-700 truncate">{search}</span>
                </button>
              ))}
            </div>
          )}

          {/* Filters */}
          {filters.length > 0 && (
            <div className="p-2 border-t border-gray-100">
              <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">
                Filters
              </div>
              <div className="flex flex-wrap gap-1">
                {filters.map((filter, index) => (
                  <button
                    key={filter.id}
                    onClick={() => handleSelect(suggestions.length + recentSearches.length + index)}
                    className={cn(
                      "px-3 py-1 text-xs rounded-full border transition-colors duration-200",
                      filter.active
                        ? "bg-blue-100 border-blue-300 text-blue-700"
                        : "bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100"
                    )}
                  >
                    {filter.label}
                    {filter.count !== undefined && (
                      <span className="ml-1 text-xs">({filter.count})</span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// Popular searches hook
export function usePopularSearches() {
  // Mock data - in real app, this would come from analytics API
  return [
    { id: '1', label: 'Marketing Consultant', category: 'Services', count: 45 },
    { id: '2', label: 'Tel Aviv', category: 'Location', count: 32 },
    { id: '3', label: 'Real Estate', category: 'Industry', count: 28 },
    { id: '4', label: 'Lawyer', category: 'Profession', count: 21 },
  ];
}
