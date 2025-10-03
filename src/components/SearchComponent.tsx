'use client';

import { useState, useMemo, useCallback } from 'react';
import { Member } from '@/lib/types';
import { getAllMembers } from '@/lib/data';
import { Search, X, Sparkles } from 'lucide-react';

interface SearchComponentProps {
  onResultsChange?: (results: Member[]) => void;
  onSuggestionsChange?: (suggestions: string[]) => void;
  placeholder?: string;
  className?: string;
}

export default function SearchComponent({
  onResultsChange,
  onSuggestionsChange,
  placeholder = "חפש חברים...",
  className = ""
}: SearchComponentProps) {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  const allMembers = useMemo(() => getAllMembers(), []);

  // Context7-like enhanced suggestions
  const getContextualSuggestions = useCallback((queryLower: string, basicSuggestions: string[]): string[] => {
    const enhanced = [...basicSuggestions];

    // Add contextual business suggestions (simulating Context7)
    if (queryLower.includes('עורך') || queryLower.includes('משפט')) {
      enhanced.unshift('משפטי', 'ייעוץ משפטי');
    }
    if (queryLower.includes('פיננסי') || queryLower.includes('בנק')) {
      enhanced.unshift('שירותים פיננסיים', 'ייעוץ פיננסי');
    }
    if (queryLower.includes('ביטוח')) {
      enhanced.unshift('סוכן ביטוח', 'ייעוץ ביטוחי');
    }

    return enhanced.slice(0, 10);
  }, []);

  // Generate search suggestions based on query
  const suggestions = useMemo(() => {
    if (!query.trim()) return [];

    const queryLower = query.toLowerCase();
    const suggestionSet = new Set<string>();

    allMembers.forEach(member => {
      const fields = [
        member.name,
        member.company,
        member.profession,
        member.address,
        member.business_description,
        member.city,
        member.area,
        member.chapter
      ].filter(Boolean);

      fields.forEach(field => {
        if (field && field.toLowerCase().includes(queryLower)) {
          const words = field.toLowerCase().split(/\s+/);
          words.forEach(word => {
            if (word.includes(queryLower) && word.length > 2) {
              suggestionSet.add(word);
            }
          });
        }
      });
    });

    const basicSuggestions = Array.from(suggestionSet);
    return getContextualSuggestions(queryLower, basicSuggestions);
  }, [query, allMembers, getContextualSuggestions]);

  // Filter members based on query
  const searchResults = useMemo(() => {
    if (!query.trim()) return allMembers;

    const queryLower = query.toLowerCase();
    return allMembers.filter(member => {
      const searchableText = [
        member.name,
        member.company,
        member.profession,
        member.address,
        member.business_description,
        member.city,
        member.area,
        member.chapter
      ].filter(Boolean).join(' ').toLowerCase();

      return searchableText.includes(queryLower);
    });
  }, [query, allMembers]);

  // Notify parent components of changes
  useMemo(() => {
    onResultsChange?.(searchResults);
  }, [searchResults, onResultsChange]);

  useMemo(() => {
    onSuggestionsChange?.(suggestions);
  }, [suggestions, onSuggestionsChange]);

  const handleSuggestionClick = useCallback((suggestion: string) => {
    setQuery(suggestion);
    setIsOpen(false);
  }, []);

  const clearSearch = useCallback(() => {
    setQuery('');
    setIsOpen(false);
  }, []);

  return (
    <div className={`relative ${className}`}>
      {/* Search Input */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsOpen(true)}
          onBlur={() => setTimeout(() => setIsOpen(false), 200)} // Delay to allow suggestion clicks
          placeholder={placeholder}
          className="w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
        />
        {query && (
          <button
            onClick={clearSearch}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Suggestions Dropdown */}
      {isOpen && suggestions.length > 0 && (
        <div className="absolute z-50 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto">
          {suggestions.map((suggestion, index) => {
            // Check if this is an enhanced suggestion (would come from Context7)
            const isEnhanced = ['משפטי', 'ייעוץ משפטי', 'שירותים פיננסיים', 'ייעוץ פיננסי', 'סוכן ביטוח', 'ייעוץ ביטוחי', 'חברה בע"מ', 'עסק'].includes(suggestion);

            return (
              <button
                key={index}
                onClick={() => handleSuggestionClick(suggestion)}
                className="w-full px-4 py-2 text-left hover:bg-gray-100 focus:bg-gray-100 focus:outline-none"
              >
                <div className="flex items-center">
                  {isEnhanced ? (
                    <Sparkles className="h-4 w-4 text-purple-500 mr-2" />
                  ) : (
                    <Search className="h-4 w-4 text-gray-400 mr-2" />
                  )}
                  <span className={isEnhanced ? 'text-purple-700 font-medium' : ''}>{suggestion}</span>
                  {isEnhanced && (
                    <span className="text-xs text-purple-500 mr-2">(מוצע)</span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Search Results Summary */}
      {query && (
        <div className="mt-2 text-sm text-gray-600">
          נמצאו {searchResults.length} תוצאות עבור &quot;{query}&quot;
        </div>
      )}
    </div>
  );
}
